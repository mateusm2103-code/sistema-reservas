import { Link } from "react-router-dom";

function Home() {
    return (
        <section className="hero">
            <span className="subtitulo">
                Uma experiência especial
            </span>

            <h1>Bem-vindo ao Restaurante Trem Bão!</h1>

            <p>Conheça nossos ambientes e faça sua reserva.</p>

            <Link to="/reservas" className="btn">
                Fazer reserva
            </Link>
        </section>
    );
}

export default Home;