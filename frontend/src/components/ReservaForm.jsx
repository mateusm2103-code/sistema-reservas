import { useState } from "react";

import {
    useQuery,
    useMutation,
    useQueryClient
} from "@tanstack/react-query";

import { useAuth } from "../contexts/AuthContext";

import {
    buscarMesas,
    cadastrarReserva
} from "../services/api";

function ReservaForm({ aoReservar }) {
    const { token } = useAuth();
    const queryClient = useQueryClient();

    const [mesaId, setMesaId] = useState("");
    const [data, setData] = useState("");
    const [horario, setHorario] = useState("");
    const [quantidade, setQuantidade] = useState(1);
    const [sucesso, setSucesso] = useState("");

    const {
        data: mesas = [],
        isPending,
        isError,
        error
    } = useQuery({
        queryKey: ["mesas"],
        queryFn: buscarMesas
    });

    const mutation = useMutation({
        mutationFn: dados => cadastrarReserva(dados, token),

        onSuccess: async resposta => {
            setSucesso(resposta.mensagem);

            setMesaId("");
            setData("");
            setHorario("");
            setQuantidade(1);

            await queryClient.invalidateQueries({
                queryKey: ["reservas"]
            });

            aoReservar?.();
        }
    });

    const mesasDisponiveis = mesas.filter(mesa =>
        mesa.disponivel &&
        mesa.capacidade >= Number(quantidade)
    );

    function reservar(evento) {
        evento.preventDefault();

        setSucesso("");

        mutation.mutate({
            mesa_id: Number(mesaId),
            data,
            horario,
            quantidade: Number(quantidade)
        });
    }

    return (
        <form className="formulario" onSubmit={reservar}>
            <h2>Realizar reserva</h2>

            {isError && (
                <p className="mensagem-erro">
                    {error.message}
                </p>
            )}

            {mutation.isError && (
                <p className="mensagem-erro">
                    {mutation.error.message}
                </p>
            )}

            {sucesso && (
                <p className="mensagem-sucesso">{sucesso}</p>
            )}

            <div className="campo">
                <label>Quantidade de pessoas</label>

                <input
                    type="number"
                    min="1"
                    value={quantidade}
                    onChange={e => {
                        setQuantidade(e.target.value);
                        setMesaId("");
                    }}
                    required
                />
            </div>

            <div className="campo">
                <label>Mesa</label>

                <select
                    value={mesaId}
                    onChange={e => setMesaId(e.target.value)}
                    required
                >
                    <option value="">
                        {isPending
                            ? "Carregando mesas..."
                            : "Selecione uma mesa"}
                    </option>

                    {mesasDisponiveis.map(mesa => (
                        <option key={mesa.id} value={mesa.id}>
                            Mesa {mesa.numero} - {mesa.ambiente}
                            {" "}({mesa.capacidade} pessoas)
                        </option>
                    ))}
                </select>
            </div>

            <div className="campo">
                <label>Data</label>

                <input
                    type="date"
                    value={data}
                    onChange={e => setData(e.target.value)}
                    required
                />
            </div>

            <div className="campo">
                <label>Horário</label>

                <select
                    value={horario}
                    onChange={e => setHorario(e.target.value)}
                    required
                >
                    <option value="">Selecione um horário</option>

                    {["18:00", "19:00", "20:00", "21:00", "22:00"]
                        .map(hora => (
                            <option key={hora} value={hora}>
                                {hora}
                            </option>
                        ))}
                </select>
            </div>

            <button
                className="btn"
                type="submit"
                disabled={
                    mutation.isPending ||
                    isPending ||
                    isError
                }
            >
                {mutation.isPending
                    ? "Reservando..."
                    : "Confirmar reserva"}
            </button>
        </form>
    );
}

export default ReservaForm;