import pool from "../config/database.js";

function dadosValidos(numero, capacidade, ambiente_id, disponivel) {
    return (
        Number.isInteger(numero) &&
        numero > 0 &&
        Number.isInteger(capacidade) &&
        capacidade > 0 &&
        Number.isInteger(ambiente_id) &&
        ambiente_id > 0 &&
        typeof disponivel === "boolean"
    );
}

function tratarErro(erro, res) {
    if (erro.code === "ER_DUP_ENTRY") {
        return res.status(409).json({
            mensagem: "Já existe uma mesa com esse número."
        });
    }

    if (erro.code === "ER_NO_REFERENCED_ROW_2") {
        return res.status(400).json({
            mensagem: "Ambiente inválido."
        });
    }

    if (erro.code === "ER_ROW_IS_REFERENCED_2") {
        return res.status(409).json({
            mensagem: "Esta mesa possui reservas vinculadas."
        });
    }

    console.error(erro.message);

    res.status(500).json({
        mensagem: "Erro ao gerenciar mesa."
    });
}

export async function listarMesas(req, res) {
    try {
        const [mesas] = await pool.query(`
            SELECT mesas.*, ambientes.nome AS ambiente
            FROM mesas
            INNER JOIN ambientes
                ON mesas.ambiente_id = ambientes.id
            ORDER BY mesas.numero
        `);

        res.json(mesas.map(mesa => ({
            ...mesa,
            disponivel: Boolean(mesa.disponivel)
        })));

    } catch (erro) {
        tratarErro(erro, res);
    }
}

export async function cadastrarMesa(req, res) {
    try {
        const {
            numero, capacidade, ambiente_id, disponivel
        } = req.body;

        if (!dadosValidos(
            numero, capacidade, ambiente_id, disponivel
        )) {
            return res.status(400).json({
                mensagem: "Preencha os dados corretamente."
            });
        }

        await pool.execute(
            `INSERT INTO mesas
            (numero, capacidade, ambiente_id, disponivel)
            VALUES (?, ?, ?, ?)`,
            [numero, capacidade, ambiente_id, disponivel]
        );

        res.status(201).json({
            mensagem: "Mesa cadastrada com sucesso!"
        });

    } catch (erro) {
        tratarErro(erro, res);
    }
}

export async function atualizarMesa(req, res) {
    try {
        const { id } = req.params;

        const {
            numero, capacidade, ambiente_id, disponivel
        } = req.body;

        if (!dadosValidos(
            numero, capacidade, ambiente_id, disponivel
        )) {
            return res.status(400).json({
                mensagem: "Dados inválidos."
            });
        }

        const [resultado] = await pool.execute(
            `UPDATE mesas
            SET numero = ?, capacidade = ?,
                ambiente_id = ?, disponivel = ?
            WHERE id = ?`,
            [numero, capacidade, ambiente_id, disponivel, id]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensagem: "Mesa não encontrada."
            });
        }

        res.json({
            mensagem: "Mesa atualizada com sucesso!"
        });

    } catch (erro) {
        tratarErro(erro, res);
    }
}

export async function excluirMesa(req, res) {
    try {
        const { id } = req.params;

        const [resultado] = await pool.execute(
            "DELETE FROM mesas WHERE id = ?",
            [id]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensagem: "Mesa não encontrada."
            });
        }

        res.json({
            mensagem: "Mesa excluída com sucesso!"
        });

    } catch (erro) {
        tratarErro(erro, res);
    }
}