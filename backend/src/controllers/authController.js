import pool from "../config/database.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export async function cadastrarUsuario(req, res) {
    try {
        const { nome, email, senha } = req.body;

        if (
            typeof nome !== "string" ||
            typeof email !== "string" ||
            typeof senha !== "string" ||
            !nome.trim() ||
            nome.trim().length > 100 ||
            email.length > 150 ||
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
            senha.length < 8 ||
            Buffer.byteLength(senha) > 72
        ) {
            return res.status(400).json({
                mensagem: "Preencha os dados corretamente."
            });
        }

        const emailNormalizado = email.trim().toLowerCase();

        const [usuarios] = await pool.execute(
            "SELECT id FROM usuarios WHERE email = ?",
            [emailNormalizado]
        );

        if (usuarios.length > 0) {
            return res.status(409).json({
                mensagem: "E-mail já cadastrado."
            });
        }

        const [perfis] = await pool.execute(
            "SELECT id FROM perfis WHERE nome = ?",
            ["usuario"]
        );

        const senhaHash = await bcrypt.hash(senha, 10);

        await pool.execute(
            `INSERT INTO usuarios
            (nome, email, senha_hash, perfil_id)
            VALUES (?, ?, ?, ?)`,
            [nome.trim(), emailNormalizado, senhaHash, perfis[0].id]
        );

        res.status(201).json({
            mensagem: "Usuário cadastrado com sucesso!"
        });

    } catch (erro) {
        if (erro.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
                mensagem: "E-mail já cadastrado."
            });
        }

        res.status(500).json({
            mensagem: "Erro ao cadastrar usuário."
        });
    }
}

export async function login(req, res) {
    try {
        const { email, senha } = req.body;

        if (
            typeof email !== "string" ||
            typeof senha !== "string" ||
            Buffer.byteLength(senha) > 72
        ) {
            return res.status(400).json({
                mensagem: "Dados inválidos."
            });
        }

        const [usuarios] = await pool.execute(`
            SELECT usuarios.*, perfis.nome AS perfil
            FROM usuarios
            INNER JOIN perfis
                ON usuarios.perfil_id = perfis.id
            WHERE usuarios.email = ?
        `, [email.trim().toLowerCase()]);

        const usuario = usuarios[0];

        if (!usuario || !(await bcrypt.compare(senha, usuario.senha_hash))) {
            return res.status(401).json({
                mensagem: "E-mail ou senha incorretos."
            });
        }

        const token = jwt.sign(
            { id: usuario.id },
            process.env.JWT_SECRET,
            { expiresIn: "2h", algorithm: "HS256" }
        );

        res.json({
            token,
            usuario: {
                id: usuario.id,
                nome: usuario.nome,
                email: usuario.email,
                perfil: usuario.perfil
            }
        });

    } catch (erro) {
        res.status(500).json({
            mensagem: "Erro ao realizar login."
        });
    }
}

export function consultarPerfil(req, res) {
    res.json(req.usuario);
}