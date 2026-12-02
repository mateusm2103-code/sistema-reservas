import { useState, useEffect } from "react";
import AmbienteCard from "../components/AmbienteCard";
import { buscarAmbientes } from "../services/api";

function Ambientes() {
    const [ambientes, setAmbientes] = useState([]);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState("");

    useEffect(() => {
        async function carregarAmbientes() {
            try {
                const dados = await buscarAmbientes();
                setAmbientes(dados);
            } catch (erro) {
                setErro(erro.message);
            } finally {
                setCarregando(false);
            }
        }

        carregarAmbientes();
    }, []);

    if (carregando) return <p>Carregando ambientes...</p>;

    if (erro) return <p className="mensagem-erro">{erro}</p>;

    return (
        <div>
            <h1>Nossos ambientes</h1>

            <div className="cards-grid">
                {ambientes.map(ambiente => (
                    <AmbienteCard
                        key={ambiente.id}
                        nome={ambiente.nome}
                        descricao={ambiente.descricao}
                        capacidade={ambiente.capacidade}
                    />
                ))}
            </div>
        </div>
    );
}

export default Ambientes;