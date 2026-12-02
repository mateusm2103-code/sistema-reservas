import { useState, useEffect, useCallback } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useAuth } from "../contexts/AuthContext";

import {
    buscarMesas,
    buscarAmbientes,
    salvarRegistro,
    excluirRegistro
} from "../services/api";

function Gerenciamento({ tipo }) {
    const { token } = useAuth();
    const queryClient = useQueryClient();

    const ehMesa = tipo === "mesas";
    const caminho = `/${tipo}`;

    const formularioInicial = {
        nome: "",
        descricao: "",
        numero: "",
        capacidade: "",
        ambiente_id: "",
        disponivel: true
    };

    const [registros, setRegistros] = useState([]);
    const [ambientes, setAmbientes] = useState([]);
    const [formulario, setFormulario] = useState(formularioInicial);
    const [editando, setEditando] = useState(null);
    const [erro, setErro] = useState("");
    const [sucesso, setSucesso] = useState("");
    const [carregando, setCarregando] = useState(true);
    const [salvando, setSalvando] = useState(false);

    const carregarDados = useCallback(async () => {
        setCarregando(true);

        try {
            if (ehMesa) {
                const [mesas, listaAmbientes] = await Promise.all([
                    buscarMesas(),
                    buscarAmbientes()
                ]);

                setRegistros(mesas);
                setAmbientes(listaAmbientes);
            } else {
                setRegistros(await buscarAmbientes());
            }

        } catch (erro) {
            setErro(erro.message);
        } finally {
            setCarregando(false);
        }
    }, [ehMesa]);

    useEffect(() => {
        carregarDados();
    }, [carregarDados]);

    function alterarCampo(evento) {
        const { name, value, type, checked } = evento.target;

        setFormulario(anterior => ({
            ...anterior,
            [name]: type === "checkbox" ? checked : value
        }));
    }

    function limparFormulario() {
        setFormulario(formularioInicial);
        setEditando(null);
    }

    async function salvar(evento) {
        evento.preventDefault();

        setErro("");
        setSucesso("");
        setSalvando(true);

        const dados = ehMesa ? {
            numero: Number(formulario.numero),
            capacidade: Number(formulario.capacidade),
            ambiente_id: Number(formulario.ambiente_id),
            disponivel: formulario.disponivel
        } : {
            nome: formulario.nome,
            descricao: formulario.descricao,
            capacidade: Number(formulario.capacidade)
        };

        try {
            const resposta = await salvarRegistro(
                caminho, dados, token, editando
            );

            setSucesso(resposta.mensagem);
            limparFormulario();

            await queryClient.invalidateQueries({
                queryKey: ["mesas"]
            });

            await queryClient.invalidateQueries({
                queryKey: ["ambientes"]
            });

            await carregarDados();

        } catch (erro) {
            setErro(erro.message);
        } finally {
            setSalvando(false);
        }
    }

    function editar(registro) {
        setEditando(registro.id);
        setErro("");
        setSucesso("");

        setFormulario({
            ...formularioInicial,
            ...registro,
            descricao: registro.descricao ?? ""
        });

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }

    async function excluir(id) {
        if (!window.confirm("Deseja realmente excluir este registro?")) {
            return;
        }

        setErro("");
        setSucesso("");
        setSalvando(true);

        try {
            const resposta = await excluirRegistro(
                caminho, id, token
            );

            setSucesso(resposta.mensagem);

            if (editando === id) {
                limparFormulario();
            }

            await queryClient.invalidateQueries({
                queryKey: ["mesas"]
            });

            await queryClient.invalidateQueries({
                queryKey: ["ambientes"]
            });

            await carregarDados();

        } catch (erro) {
            setErro(erro.message);
        } finally {
            setSalvando(false);
        }
    }

    return (
        <section className="secao">
            <form className="formulario" onSubmit={salvar}>
                <h2>
                    {editando ? "Editar" : "Cadastrar"}{" "}
                    {ehMesa ? "mesa" : "ambiente"}
                </h2>

                {ehMesa ? (
                    <>
                        <div className="campo">
                            <label>Número da mesa</label>

                            <input
                                name="numero"
                                type="number"
                                min="1"
                                value={formulario.numero}
                                onChange={alterarCampo}
                                required
                            />
                        </div>

                        <div className="campo">
                            <label>Ambiente</label>

                            <select
                                name="ambiente_id"
                                value={formulario.ambiente_id}
                                onChange={alterarCampo}
                                required
                            >
                                <option value="">
                                    Selecione um ambiente
                                </option>

                                {ambientes.map(ambiente => (
                                    <option
                                        key={ambiente.id}
                                        value={ambiente.id}
                                    >
                                        {ambiente.nome}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <label className="campo-checkbox">
                            <input
                                type="checkbox"
                                name="disponivel"
                                checked={formulario.disponivel}
                                onChange={alterarCampo}
                            />

                            Mesa disponível
                        </label>
                    </>
                ) : (
                    <>
                        <div className="campo">
                            <label>Nome do ambiente</label>

                            <input
                                name="nome"
                                value={formulario.nome}
                                onChange={alterarCampo}
                                maxLength={100}
                                required
                            />
                        </div>

                        <div className="campo">
                            <label>Descrição</label>

                            <textarea
                                name="descricao"
                                value={formulario.descricao}
                                onChange={alterarCampo}
                                maxLength={255}
                            />
                        </div>
                    </>
                )}

                <div className="campo">
                    <label>Capacidade</label>

                    <input
                        type="number"
                        name="capacidade"
                        min="1"
                        value={formulario.capacidade}
                        onChange={alterarCampo}
                        required
                    />
                </div>

                <button
                    type="submit"
                    className="btn"
                    disabled={salvando || carregando}
                >
                    {salvando
                        ? "Salvando..."
                        : editando
                            ? "Salvar alterações"
                            : "Cadastrar"}
                </button>

                {editando && (
                    <button
                        type="button"
                        className="btn"
                        onClick={limparFormulario}
                        disabled={salvando}
                    >
                        Cancelar edição
                    </button>
                )}
            </form>

            {erro && (
                <p className="mensagem-erro">{erro}</p>
            )}

            {sucesso && (
                <p className="mensagem-sucesso">{sucesso}</p>
            )}

            <section className="secao">
                <h2>Registros cadastrados</h2>

                {carregando ? (
                    <p>Carregando registros...</p>
                ) : registros.length === 0 ? (
                    <p>Nenhum registro encontrado.</p>
                ) : (
                    <div className="cards-grid">
                        {registros.map(registro => (
                            <div className="card" key={registro.id}>
                                <h2>
                                    {ehMesa
                                        ? `Mesa ${registro.numero}`
                                        : registro.nome}
                                </h2>

                                <p>
                                    Capacidade: {registro.capacidade} pessoas
                                </p>

                                {ehMesa ? (
                                    <>
                                        <p>
                                            Ambiente: {registro.ambiente}
                                        </p>

                                        <p className={
                                            registro.disponivel
                                                ? "disponivel"
                                                : "ocupada"
                                        }>
                                            {registro.disponivel
                                                ? "Disponível"
                                                : "Indisponível"}
                                        </p>
                                    </>
                                ) : (
                                    <p>{registro.descricao}</p>
                                )}

                                <div className="acoes">
                                    <button
                                        className="btn"
                                        onClick={() => editar(registro)}
                                        disabled={salvando}
                                    >
                                        Editar
                                    </button>

                                    <button
                                        className="btn-excluir"
                                        onClick={() => excluir(registro.id)}
                                        disabled={salvando}
                                    >
                                        Excluir
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </section>
        </section>
    );
}

export default Gerenciamento;