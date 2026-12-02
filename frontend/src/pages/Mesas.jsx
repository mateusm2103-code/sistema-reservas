import { useState, useEffect } from "react";
import MesaCard from "../components/MesaCard";
import { buscarMesas } from "../services/api";

function Mesas() {
    const [mesas, setMesas] = useState([]);
    const [filtro, setFiltro] = useState("todas");
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState("");

    useEffect(() => {
        async function carregarMesas() {
            try {
                const dados = await buscarMesas();
                setMesas(dados);
            } catch (erro) {
                setErro(erro.message);
            } finally {
                setCarregando(false);
            }
        }

        carregarMesas();
    }, []);

    const mesasFiltradas = mesas.filter(mesa => {
        if (filtro === "disponiveis") return mesa.disponivel;
        if (filtro === "indisponiveis") return !mesa.disponivel;

        return true;
    });

    if (carregando) return <p>Carregando mesas...</p>;

    if (erro) return <p className="mensagem-erro">{erro}</p>;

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