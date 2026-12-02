const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

async function requisicao(caminho, opcoes = {}) {
    const resposta = await fetch(`${API_URL}${caminho}`, opcoes);

    const dados = await resposta.json();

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