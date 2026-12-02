const mesas = [
    { id: 1, numero: 1, capacidade: 4, disponivel: true },
    { id: 2, numero: 2, capacidade: 2, disponivel: false },
    { id: 3, numero: 3, capacidade: 6, disponivel: true },
    { id: 4, numero: 4, capacidade: 8, disponivel: true },
    { id: 5, numero: 5, capacidade: 4, disponivel: false }
];

export function listarMesas(req, res) {
    res.status(200).json(mesas);
}