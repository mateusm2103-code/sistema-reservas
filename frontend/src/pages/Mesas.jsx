import { useState } from "react";
import MesaCard from "../components/MesaCard";

function Mesas() {
    const [filtro, setFiltro] = useState("todas");

    const mesas = [
        { id: 1, numero: 1, capacidade: 4, disponivel: true },
        { id: 2, numero: 2, capacidade: 2, disponivel: false },
        { id: 3, numero: 3, capacidade: 6, disponivel: true },
        { id: 4, numero: 4, capacidade: 8, disponivel: true },
        { id: 5, numero: 5, capacidade: 4, disponivel: false }
    ];

    const mesasFiltradas = mesas.filter(mesa => {
        if (filtro === "disponiveis") return mesa.disponivel;
        if (filtro === "indisponiveis") return !mesa.disponivel;

        return true;
    });

    return (
        <div>
            <h1>Nossas mesas</h1>

            <div className="filtros">
                <button className="btn" onClick={() => setFiltro("todas")}>
                    Todas
                </button>

                <button className="btn" onClick={() => setFiltro("disponiveis")}>
                    Disponíveis
                </button>

                <button className="btn" onClick={() => setFiltro("indisponiveis")}>
                    Indisponíveis
                </button>
            </div>

            <p>Mesas encontradas: {mesasFiltradas.length}</p>

            <div className="cards-grid">
                {mesasFiltradas.map(mesa => (
                    <MesaCard
                        key={mesa.id}
                        numero={mesa.numero}
                        capacidade={mesa.capacidade}
                        disponivel={mesa.disponivel}
                    />
                ))}
            </div>
        </div>
    );
}

export default Mesas;