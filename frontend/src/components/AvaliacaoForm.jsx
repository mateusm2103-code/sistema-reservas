import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { cadastrarAvaliacao } from "../services/api";

function AvaliacaoForm({ reservaId, aoAvaliar }) {
    const { token } = useAuth();

    const [nota, setNota] = useState(5);
    const [comentario, setComentario] = useState("");
    const [erro, setErro] = useState("");
    const [salvando, setSalvando] = useState(false);

    async function avaliar(evento) {
        evento.preventDefault();

        setErro("");
        setSalvando(true);

        try {
            const resposta = await cadastrarAvaliacao({
                reserva_id: reservaId,
                nota: Number(nota),
                comentario
            }, token);

            aoAvaliar(resposta.mensagem);

        } catch (erro) {
            setErro(erro.message);
        } finally {
            setSalvando(false);
        }
    }

    return (
        <form className="avaliacao-form" onSubmit={avaliar}>
            <h3>Avalie sua experiência</h3>

            {erro && <p className="mensagem-erro">{erro}</p>}

            <div className="campo">
                <label>Nota</label>

                <select
                    value={nota}
                    onChange={e => setNota(e.target.value)}
                >
                    <option value="5">★★★★★ - Excelente</option>
                    <option value="4">★★★★ - Muito bom</option>
                    <option value="3">★★★ - Bom</option>
                    <option value="2">★★ - Regular</option>
                    <option value="1">★ - Ruim</option>
                </select>
            </div>

            <div className="campo">
                <label>Comentário</label>

                <textarea
                    value={comentario}
                    onChange={e => setComentario(e.target.value)}
                    maxLength={1000}
                    placeholder="Conte como foi sua experiência..."
                />
            </div>

            <button
                className="btn"
                type="submit"
                disabled={salvando}
            >
                {salvando ? "Enviando..." : "Enviar avaliação"}
            </button>
        </form>
    );
}

export default AvaliacaoForm;