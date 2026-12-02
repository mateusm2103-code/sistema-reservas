import { NavLink } from "react-router-dom";

function Navbar() {
    return (
        <nav className="navbar">
            <h1 className="logo">Restaurante Trem Bão</h1>

            <ul className="menu">
                <li><NavLink to="/" end>Início</NavLink></li>
                <li><NavLink to="/ambientes">Ambientes</NavLink></li>
                <li><NavLink to="/mesas">Mesas</NavLink></li>
                <li><NavLink to="/reservas">Reservas</NavLink></li>
                <li><NavLink to="/login">Login</NavLink></li>
                <li><NavLink to="/cadastro">Cadastro</NavLink></li>
            </ul>
        </nav>
    );
}

export default Navbar;