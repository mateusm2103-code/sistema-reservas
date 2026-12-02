import { useState } from "react";
import { Link } from "react-router-dom";
import { cadastrarUsuario } from "../services/api";

function Cadastro() {
    const [nome, setNome] = useState("");
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [confirmarSenha, setConfirmarSenha] = useState("");
    const [erro, setErro] = useState("");
    const [sucesso, setSucesso] = useState("");
    const [carregando, setCarregando] = useState(false);

    async function cadastrar(evento) {
        evento.preventDefault();

        setErro("");
        setSucesso("");

        if (senha !== confirmarSenha) {
            setErro("As senhas não coincidem.");
            return;
        }

        setCarregando(true);

        try {
            const dados = await cadastrarUsuario({
                nome, email, senha
            });

            setSucesso(dados.mensagem);
            setNome("");
            setEmail("");
            setSenha("");
            setConfirmarSenha("");

        } catch (erro) {
            setErro(erro.message);
        } finally {
            setCarregando(false);
        }
    }

    return (
        <form className="formulario" onSubmit={cadastrar}>
            <h2>Criar conta</h2>

            {erro && <p className="mensagem-erro">{erro}</p>}
            {sucesso && <p className="mensagem-sucesso">{sucesso}</p>}

            <div className="campo">
                <label htmlFor="nome">Nome</label>
                <input id="nome" value={nome}
                    onChange={e => setNome(e.target.value)}
                    maxLength={100} required />
            </div>

            <div className="campo">
                <label htmlFor="email">E-mail</label>
                <input id="email" type="email" value={email}
                    onChange={e => setEmail(e.target.value)}
                    required />
            </div>

            <div className="campo">
                <label htmlFor="senha">Senha</label>
                <input id="senha" type="password" value={senha}
                    onChange={e => setSenha(e.target.value)}
                    minLength={8} required />
            </div>

            <div className="campo">
                <label htmlFor="confirmar">Confirmar senha</label>
                <input id="confirmar" type="password"
                    value={confirmarSenha}
                    onChange={e => setConfirmarSenha(e.target.value)}
                    required />
            </div>

            <button className="btn" type="submit"
                disabled={carregando}>
                {carregando ? "Cadastrando..." : "Cadastrar"}
            </button>

            <p className="link-formulario">
                Já possui conta? <Link to="/login">Entrar</Link>
            </p>
        </form>
    );
}

export default Cadastro;