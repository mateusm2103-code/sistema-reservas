const API_URL = "http://localhost:3000";

export async function buscarMesas() {
    const resposta = await fetch(`${API_URL}/mesas`);

    if (!resposta.ok) {
        throw new Error("Erro ao buscar mesas.");
    }

    return resposta.json();
}
