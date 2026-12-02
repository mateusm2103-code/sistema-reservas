import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

function Login() {
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [erro, setErro] = useState("");
    const [carregando, setCarregando] = useState(false);

    const { entrar } = useAuth();
    const navigate = useNavigate();

    async function fazerLogin(evento) {
        evento.preventDefault();

        setErro("");
        setCarregando(true);

        try {
            const usuario = await entrar(email, senha);

            if (usuario.perfil === "administrador") {
                navigate("/admin");
            } else {
                navigate("/reservas");
            }

        } catch (erro) {
            setErro(erro.message);
        } finally {
            setCarregando(false);
        }
    }

    return (
        <form className="formulario" onSubmit={fazerLogin}>
            <h2>Entrar</h2>

            {erro && <p className="mensagem-erro">{erro}</p>}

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
                    required />
            </div>

            <button className="btn" type="submit"
                disabled={carregando}>
                {carregando ? "Entrando..." : "Entrar"}
            </button>

            <p className="link-formulario">
                Não possui conta? <Link to="/cadastro">Cadastre-se</Link>
            </p>
        </form>
    );
}

export default Login;