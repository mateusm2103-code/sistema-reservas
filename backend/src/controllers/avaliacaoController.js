import pool from "../config/database.js";

export async function cadastrarAvaliacao(req, res) {
    try {
        const { reserva_id, nota, comentario } = req.body;

        if (
            !Number.isInteger(reserva_id) ||
            reserva_id <= 0 ||
            !Number.isInteger(nota) ||
            nota < 1 ||
            nota > 5 ||
            typeof comentario !== "string" ||
            comentario.length > 1000
        ) {
            return res.status(400).json({
                mensagem: "Dados da avaliação inválidos."
            });
        }

        const [resultado] = await pool.execute(`
            INSERT INTO avaliacoes
                (reserva_id, nota, comentario)
            SELECT id, ?, ?
            FROM reservas
            WHERE id = ?
                AND usuario_id = ?
                AND status = 'concluida'
        `, [
            nota,
            comentario,
            reserva_id,
            req.usuario.id
        ]);

        if (resultado.affectedRows === 0) {
            return res.status(403).json({
                mensagem: "Você não pode avaliar esta reserva."
            });
        }

        res.status(201).json({
            mensagem: "Avaliação enviada com sucesso!"
        });

    } catch (erro) {
        if (erro.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
                mensagem: "Esta reserva já foi avaliada."
            });
        }

        console.error(erro.message);

        res.status(500).json({
            mensagem: "Erro ao enviar avaliação."
        });
    }
}