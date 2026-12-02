import pool from "../config/database.js";

export async function listarAmbientes(req, res) {
    try {
        const [ambientes] = await pool.query(
            "SELECT * FROM ambientes ORDER BY id"
        );

        res.json(ambientes);

    } catch (erro) {
        console.error(erro.message);

        res.status(500).json({
            mensagem: "Erro ao buscar ambientes."
        });
    }
}