import pool from "../config/database.js";

export async function listarMesas(req, res) {
    try {
        const [mesas] = await pool.query(`
            SELECT mesas.*, ambientes.nome AS ambiente
            FROM mesas
            INNER JOIN ambientes
                ON mesas.ambiente_id = ambientes.id
            ORDER BY mesas.numero
        `);

        const mesasFormatadas = mesas.map(mesa => ({
            ...mesa,
            disponivel: Boolean(mesa.disponivel)
        }));

        res.status(200).json(mesasFormatadas);

    } catch (erro) {
        console.error(erro.message);

        res.status(500).json({
            mensagem: "Erro ao buscar mesas."
        });
    }
}