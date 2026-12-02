import jwt from "jsonwebtoken";
import pool from "../config/database.js";

export async function autenticar(req, res, next) {
    const authorization = req.headers.authorization;

    if (!authorization?.startsWith("Bearer ")) {
        return res.status(401).json({
            mensagem: "Acesso não autorizado."
        });
    }

    const token = authorization.split(" ")[1];

    let dados;

    try {
        dados = jwt.verify(token, process.env.JWT_SECRET, {
            algorithms: ["HS256"]
        });
    } catch {
        return res.status(401).json({
            mensagem: "Token inválido ou expirado."
        });
    }

    try {
        const [usuarios] = await pool.execute(`
            SELECT usuarios.id, usuarios.nome,
                   usuarios.email, perfis.nome AS perfil
            FROM usuarios
            INNER JOIN perfis
                ON usuarios.perfil_id = perfis.id
            WHERE usuarios.id = ?
        `, [dados.id]);

        if (usuarios.length === 0) {
            return res.status(401).json({
                mensagem: "Usuário não encontrado."
            });
        }

        req.usuario = usuarios[0];

        next();

    } catch {
        res.status(500).json({
            mensagem: "Erro na autenticação."
        });
    }
}

export function somenteAdmin(req, res, next) {
    if (req.usuario?.perfil !== "administrador") {
        return res.status(403).json({
            mensagem: "Acesso restrito ao administrador."
        });
    }

    next();
}