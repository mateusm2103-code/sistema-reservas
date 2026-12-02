import pool from "../config/database.js";

function dadosValidos(nome, capacidade) {
    return (
        typeof nome === "string" &&
        nome.trim().length > 0 &&
        nome.trim().length <= 100 &&
        Number.isInteger(capacidade) &&
        capacidade > 0
    );
}

function tratarErro(erro, res) {
    if (erro.code === "ER_DUP_ENTRY") {
        return res.status(409).json({
            mensagem: "Já existe um ambiente com esse nome."
        });
    }

    if (erro.code === "ER_ROW_IS_REFERENCED_2") {
        return res.status(409).json({
            mensagem: "Este ambiente possui mesas vinculadas."
        });
    }

    console.error(erro.message);

    res.status(500).json({
        mensagem: "Erro ao gerenciar ambiente."
    });
}

export async function listarAmbientes(req, res) {
    try {
        const [ambientes] = await pool.query(
            "SELECT * FROM ambientes ORDER BY id"
        );

        res.json(ambientes);
    } catch (erro) {
        tratarErro(erro, res);
    }
}

export async function cadastrarAmbiente(req, res) {
    try {
        const { nome, descricao, capacidade } = req.body;

        if (!dadosValidos(nome, capacidade)) {
            return res.status(400).json({
                mensagem: "Informe um nome e uma capacidade válida."
            });
        }

        await pool.execute(
            `INSERT INTO ambientes
            (nome, descricao, capacidade)
            VALUES (?, ?, ?)`,
            [nome.trim(), descricao || "", capacidade]
        );

        res.status(201).json({
            mensagem: "Ambiente cadastrado com sucesso!"
        });

    } catch (erro) {
        tratarErro(erro, res);
    }
}

export async function atualizarAmbiente(req, res) {
    try {
        const { id } = req.params;
        const { nome, descricao, capacidade } = req.body;

        if (!dadosValidos(nome, capacidade)) {
            return res.status(400).json({
                mensagem: "Dados inválidos."
            });
        }

        const [resultado] = await pool.execute(
            `UPDATE ambientes
            SET nome = ?, descricao = ?, capacidade = ?
            WHERE id = ?`,
            [nome.trim(), descricao || "", capacidade, id]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensagem: "Ambiente não encontrado."
            });
        }

        res.json({
            mensagem: "Ambiente atualizado com sucesso!"
        });

    } catch (erro) {
        tratarErro(erro, res);
    }
}

export async function excluirAmbiente(req, res) {
    try {
        const { id } = req.params;

        const [resultado] = await pool.execute(
            "DELETE FROM ambientes WHERE id = ?",
            [id]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensagem: "Ambiente não encontrado."
            });
        }

        res.json({
            mensagem: "Ambiente excluído com sucesso!"
        });

    } catch (erro) {
        tratarErro(erro, res);
    }
}