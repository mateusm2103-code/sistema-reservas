const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

async function requisicao(caminho, opcoes = {}) {
    let resposta;

    try {
        resposta = await fetch(`${API_URL}${caminho}`, opcoes);
    } catch {
        throw new Error("Não foi possível conectar ao servidor.");
    }

    const dados = await resposta.json().catch(() => ({}));

    if (!resposta.ok) {
        const erro = new Error(
            dados.mensagem || "Erro na comunicação com a API."
        );

        erro.status = resposta.status;
        throw erro;
    }

    return dados;
}

export function buscarMesas() {
    return requisicao("/mesas");
}

export function buscarAmbientes() {
    return requisicao("/ambientes");
}

export function cadastrarUsuario(dados) {
    return requisicao("/auth/cadastro", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(dados)
    });
}

export function realizarLogin(dados) {
    return requisicao("/auth/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(dados)
    });
}

export function buscarPerfil(token) {
    return requisicao("/auth/perfil", {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
}