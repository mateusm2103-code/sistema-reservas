import { useState } from "react";

import {
    useQuery,
    useMutation,
    useQueryClient
} from "@tanstack/react-query";

import { useAuth } from "../contexts/AuthContext";
import AvaliacaoForm from "./AvaliacaoForm";

import {
    buscarReservas,
    alterarStatusReserva
} from "../services/api";

function ListaReservas() {
    const { usuario, token } = useAuth();
    const queryClient = useQueryClient();

    const [sucesso, setSucesso] = useState("");

    const administrador =
        usuario.perfil === "administrador";

    const {
        data: reservas = [],
        isPending,
        isError,
        error
    } = useQuery({
        queryKey: ["reservas", usuario.id, usuario.perfil],
        queryFn: () => buscarReservas(token)
    });

    const mutation = useMutation({
        mutationFn: ({ id, status }) =>
            alterarStatusReserva(id, status, token),

        onSuccess: async resposta => {
            setSucesso(resposta.mensagem);

            await queryClient.invalidateQueries({
                queryKey: ["reservas"]
            });
        }
    });

    function alterarStatus(id, status) {
        if (
            status === "cancelada" &&
            !window.confirm("Deseja cancelar esta reserva?")
        ) {
            return;
        }

        setSucesso("");
        mutation.mutate({ id, status });
    }

    return (
        <section className="secao">
            <h2>
                {administrador
                    ? "Todas as reservas"
                    : "Minhas reservas"}
            </h2>

            {isError && (
                <p className="mensagem-erro">{error.message}</p>
            )}

            {mutation.isError && (
                <p className="mensagem-erro">
                    {mutation.error.message}
                </p>
            )}

            {sucesso && (
                <p className="mensagem-sucesso">{sucesso}</p>
            )}

            {isPending ? (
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

                            <p>
                                Horário: {reserva.horario.slice(0, 5)}
                            </p>

                            <p>Pessoas: {reserva.quantidade}</p>

                            <span className={`status ${reserva.status}`}>
                                {reserva.status}
                            </span>

                            <div className="acoes">
                                {administrador &&
                                    reserva.status === "pendente" && (
                                    <button
                                        className="btn"
                                        disabled={mutation.isPending}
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
                                        disabled={mutation.isPending}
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
                                        disabled={mutation.isPending}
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

                                        queryClient.invalidateQueries({
                                            queryKey: ["reservas"]
                                        });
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