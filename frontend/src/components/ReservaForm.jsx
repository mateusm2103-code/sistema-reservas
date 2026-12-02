import { useState, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";

import {
    buscarMesas,
    cadastrarReserva
} from "../services/api";

function ReservaForm({ aoReservar }) {
    const { token } = useAuth();

    const [mesas, setMesas] = useState([]);
    const [mesaId, setMesaId] = useState("");
    const [data, setData] = useState("");
    const [horario, setHorario] = useState("");
    const [quantidade, setQuantidade] = useState(1);
    const [erro, setErro] = useState("");
    const [sucesso, setSucesso] = useState("");
    const [carregando, setCarregando] = useState(true);
    const [salvando, setSalvando] = useState(false);

    useEffect(() => {
        buscarMesas()
            .then(setMesas)
            .catch(erro => setErro(erro.message))
            .finally(() => setCarregando(false));
    }, []);

    const mesasDisponiveis = mesas.filter(mesa =>
        mesa.disponivel &&
        mesa.capacidade >= Number(quantidade)
    );

    async function reservar(evento) {
        evento.preventDefault();

        setErro("");
        setSucesso("");
        setSalvando(true);

        try {
            const resposta = await cadastrarReserva({
                mesa_id: Number(mesaId),
                data,
                horario,
                quantidade: Number(quantidade)
            }, token);

            setSucesso(resposta.mensagem);

            setMesaId("");
            setData("");
            setHorario("");
            setQuantidade(1);

            aoReservar();

        } catch (erro) {
            setErro(erro.message);
        } finally {
            setSalvando(false);
        }
    }

    return (
        <form className="formulario" onSubmit={reservar}>
            <h2>Realizar reserva</h2>

            {erro && <p className="mensagem-erro">{erro}</p>}
            {sucesso && <p className="mensagem-sucesso">{sucesso}</p>}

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
                    <option value="">Selecione uma mesa</option>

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
                disabled={salvando || carregando}
            >
                {salvando ? "Reservando..." : "Confirmar reserva"}
            </button>
        </form>
    );
}

export default ReservaForm;