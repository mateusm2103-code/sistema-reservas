import { useState, useEffect, useCallback } from "react";
import { useAuth } from "../contexts/AuthContext";
import AvaliacaoForm from "./AvaliacaoForm";

import {
    buscarReservas,
    alterarStatusReserva
} from "../services/api";

function ListaReservas({ atualizacao = 0 }) {
    const { usuario, token } = useAuth();

    const administrador =
        usuario.perfil === "administrador";

    const [reservas, setReservas] = useState([]);
    const [erro, setErro] = useState("");
    const [sucesso, setSucesso] = useState("");
    const [carregando, setCarregando] = useState(true);
    const [salvando, setSalvando] = useState(false);

    const carregar = useCallback(async () => {
        setCarregando(true);

        try {
            setReservas(await buscarReservas(token));
        } catch (erro) {
            setErro(erro.message);
        } finally {
            setCarregando(false);
        }
    }, [token]);

    useEffect(() => {
        carregar();
    }, [carregar, atualizacao]);

    async function alterarStatus(id, status) {
        if (
            status === "cancelada" &&
            !window.confirm("Deseja cancelar esta reserva?")
        ) {
            return;
        }

        setErro("");
        setSucesso("");
        setSalvando(true);

        try {
            const resposta = await alterarStatusReserva(
                id, status, token
            );

            setSucesso(resposta.mensagem);
            await carregar();

        } catch (erro) {
            setErro(erro.message);
        } finally {
            setSalvando(false);
        }
    }

    return (
        <section className="secao">
            <h2>
                {administrador
                    ? "Todas as reservas"
                    : "Minhas reservas"}
            </h2>

            {erro && <p className="mensagem-erro">{erro}</p>}
            {sucesso && <p className="mensagem-sucesso">{sucesso}</p>}

            {carregando ? (
                <p>Carregando reservas...</p>
            ) : reservas.length === 0 ? (
                <p>Nenhuma reserva encontrada.</p>
            ) : (
                <div className="cards-grid">
                    {reservas.map(reserva => (
                        <div className="card" key={reserva.id}>
                            <h2>Reserva #{reserva.id}</h2>

                            {administrador && (
                                <p>Cliente: {reserva.cliente}</p>
                            )}

                            <p>Mesa: {reserva.mesa}</p>
                            <p>Ambiente: {reserva.ambiente}</p>

                            <p>
                                Data: {reserva.data.split("-")
                                    .reverse().join("/")}
                            </p>

                            <p>Horário: {reserva.horario.slice(0, 5)}</p>
                            <p>Pessoas: {reserva.quantidade}</p>

                            <span className={`status ${reserva.status}`}>
                                {reserva.status}
                            </span>

                            <div className="acoes">
                                {administrador &&
                                    reserva.status === "pendente" && (
                                    <button
                                        className="btn"
                                        disabled={salvando}
                                        onClick={() => alterarStatus(
                                            reserva.id, "confirmada"
                                        )}
                                    >
                                        Confirmar
                                    </button>
                                )}

                                {administrador &&
                                    reserva.status === "confirmada" && (
                                    <button
                                        className="btn"
                                        disabled={salvando}
                                        onClick={() => alterarStatus(
                                            reserva.id, "concluida"
                                        )}
                                    >
                                        Concluir
                                    </button>
                                )}

                                {["pendente", "confirmada"]
                                    .includes(reserva.status) && (
                                    <button
                                        className="btn-excluir"
                                        disabled={salvando}
                                        onClick={() => alterarStatus(
                                            reserva.id, "cancelada"
                                        )}
                                    >
                                        Cancelar
                                    </button>
                                )}
                            </div>

                            {reserva.nota !== null && (
                                <div className="avaliacao">
                                    <p className="estrelas">
                                        {"★".repeat(reserva.nota)}
                                        {"☆".repeat(5 - reserva.nota)}
                                    </p>

                                    <p>{reserva.comentario}</p>
                                </div>
                            )}

                            {reserva.usuario_id === usuario.id &&
                                reserva.status === "concluida" &&
                                reserva.nota === null && (
                                <AvaliacaoForm
                                    reservaId={reserva.id}
                                    aoAvaliar={mensagem => {
                                        setSucesso(mensagem);
                                        carregar();
                                    }}
                                />
                            )}
                        </div>
                    ))}
                </div>
            )}
        </section>
    );
}

export default ListaReservas;