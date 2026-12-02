import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

function Navbar() {
    const { usuario, sair } = useAuth();
    const navigate = useNavigate();

    function fazerLogout() {
        sair();
        navigate("/");
    }

    return (
        <nav className="navbar">
            <h1 className="logo">Restaurante Trem Bão</h1>

            <ul className="menu">
                <li><NavLink to="/" end>Início</NavLink></li>
                <li><NavLink to="/ambientes">Ambientes</NavLink></li>
                <li><NavLink to="/mesas">Mesas</NavLink></li>
                <li><NavLink to="/reservas">Reservas</NavLink></li>

                {usuario ? (
                    <>
                        {usuario.perfil === "administrador" && (
                            <li>
                                <NavLink to="/admin">Administração</NavLink>
                            </li>
                        )}

                        <li className="usuario-menu">
                            Olá, {usuario.nome}
                        </li>

                        <li>
                            <button className="btn-sair"
                                onClick={fazerLogout}>
                                Sair
                            </button>
                        </li>
                    </>
                ) : (
                    <>
                        <li><NavLink to="/login">Login</NavLink></li>
                        <li><NavLink to="/cadastro">Cadastro</NavLink></li>
                    </>
                )}
            </ul>
        </nav>
    );
}

export default Navbar;