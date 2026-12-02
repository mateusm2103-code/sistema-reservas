import { useState } from "react";
import { useQuery } from "@tanstack/react-query";

import MesaCard from "../components/MesaCard";
import { buscarMesas } from "../services/api";

function Mesas() {
    const [filtro, setFiltro] = useState("todas");

    const {
        data: mesas = [],
        isPending,
        isError,
        error
    } = useQuery({
        queryKey: ["mesas"],
        queryFn: buscarMesas
    });

    const mesasFiltradas = mesas.filter(mesa => {
        if (filtro === "disponiveis") {
            return mesa.disponivel;
        }

        if (filtro === "indisponiveis") {
            return !mesa.disponivel;
        }

        return true;
    });

    if (isPending) {
        return <p>Carregando mesas...</p>;
    }

    if (isError) {
        return (
            <p className="mensagem-erro">
                {error.message}
            </p>
        );
    }

    return (
        <div>
            <h1>Nossas mesas</h1>

            <div className="filtros">
                <button
                    className="btn"
                    onClick={() => setFiltro("todas")}
                >
                    Todas
                </button>

                <button
                    className="btn"
                    onClick={() => setFiltro("disponiveis")}
                >
                    Disponíveis
                </button>

                <button
                    className="btn"
                    onClick={() => setFiltro("indisponiveis")}
                >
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