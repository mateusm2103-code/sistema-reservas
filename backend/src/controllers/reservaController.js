import pool from "../config/database.js";

export async function listarReservas(req, res) {
    try {
        let sql = `
            SELECT reservas.id,
                   reservas.usuario_id,
                   reservas.mesa_id,
                   DATE_FORMAT(reservas.data, '%Y-%m-%d') AS data,
                   reservas.horario,
                   reservas.quantidade,
                   reservas.status,
                   usuarios.nome AS cliente,
                   mesas.numero AS mesa,
                   ambientes.nome AS ambiente,
                   avaliacoes.nota,
                   avaliacoes.comentario
            FROM reservas
            INNER JOIN usuarios
                ON reservas.usuario_id = usuarios.id
            INNER JOIN mesas
                ON reservas.mesa_id = mesas.id
            INNER JOIN ambientes
                ON mesas.ambiente_id = ambientes.id
            LEFT JOIN avaliacoes
                ON avaliacoes.reserva_id = reservas.id
        `;

        const parametros = [];

        if (req.usuario.perfil !== "administrador") {
            sql += " WHERE reservas.usuario_id = ?";
            parametros.push(req.usuario.id);
        }

        sql += " ORDER BY reservas.data DESC, reservas.horario DESC";

        const [reservas] = await pool.execute(sql, parametros);

        res.json(reservas);

    } catch (erro) {
        console.error(erro.message);

        res.status(500).json({
            mensagem: "Erro ao buscar reservas."
        });
    }
}

export async function cadastrarReserva(req, res) {
    let conexao;

    try {
        const { mesa_id, data, horario, quantidade } = req.body;

        const horarios = [
            "18:00", "19:00", "20:00", "21:00", "22:00"
        ];

        if (
            !Number.isInteger(mesa_id) ||
            mesa_id <= 0 ||
            !Number.isInteger(quantidade) ||
            quantidade <= 0 ||
            typeof data !== "string" ||
            !/^\d{4}-\d{2}-\d{2}$/.test(data) ||
            !horarios.includes(horario)
        ) {
            return res.status(400).json({
                mensagem: "Preencha os dados corretamente."
            });
        }

        const momento = new Date(`${data}T${horario}:00-03:00`);

        if (
            Number.isNaN(momento.getTime()) ||
            momento <= new Date()
        ) {
            return res.status(400).json({
                mensagem: "Escolha uma data e horário futuros."
            });
        }

        conexao = await pool.getConnection();
        await conexao.beginTransaction();

        const [mesas] = await conexao.execute(
            "SELECT * FROM mesas WHERE id = ? FOR UPDATE",
            [mesa_id]
        );

        const mesa = mesas[0];

        if (!mesa || !mesa.disponivel) {
            await conexao.rollback();

            return res.status(400).json({
                mensagem: "Mesa indisponível."
            });
        }

        if (quantidade > mesa.capacidade) {
            await conexao.rollback();

            return res.status(400).json({
                mensagem: "A quantidade excede a capacidade da mesa."
            });
        }

        await conexao.execute(`
            INSERT INTO reservas
            (usuario_id, mesa_id, data, horario, quantidade)
            VALUES (?, ?, ?, ?, ?)
        `, [
            req.usuario.id,
            mesa_id,
            data,
            horario,
            quantidade
        ]);

        await conexao.commit();

        res.status(201).json({
            mensagem: "Reserva realizada com sucesso!"
        });

    } catch (erro) {
        if (conexao) await conexao.rollback();

        if (erro.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
                mensagem: "Esta mesa já está reservada nesse horário."
            });
        }

        console.error(erro.message);

        res.status(500).json({
            mensagem: "Erro ao realizar reserva."
        });

    } finally {
        if (conexao) conexao.release();
    }
}

export async function atualizarStatus(req, res) {
    try {
        const { id } = req.params;
        const { status } = req.body;

        const administrador =
            req.usuario.perfil === "administrador";

        if (
            !["confirmada", "cancelada", "concluida"].includes(status)
        ) {
            return res.status(400).json({
                mensagem: "Status inválido."
            });
        }

        if (!administrador && status !== "cancelada") {
            return res.status(403).json({
                mensagem: "Operação não permitida."
            });
        }

        let sql = "UPDATE reservas SET status = ? WHERE id = ?";
        const parametros = [status, id];

        if (status === "confirmada") {
            sql += " AND status = 'pendente'";
        } else if (status === "concluida") {
            sql += " AND status = 'confirmada'";
        } else {
            sql += " AND status IN ('pendente', 'confirmada')";
        }

        if (!administrador) {
            sql += " AND usuario_id = ?";
            parametros.push(req.usuario.id);
        }

        const [resultado] = await pool.execute(sql, parametros);

        if (resultado.affectedRows === 0) {
            return res.status(400).json({
                mensagem: "Não foi possível alterar esta reserva."
            });
        }

        res.json({
            mensagem: "Reserva atualizada com sucesso!"
        });

    } catch (erro) {
        console.error(erro.message);

        res.status(500).json({
            mensagem: "Erro ao atualizar reserva."
        });
    }
}