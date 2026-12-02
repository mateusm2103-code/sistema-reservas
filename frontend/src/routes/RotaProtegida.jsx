import { Navigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

function RotaProtegida({ children, perfil }) {
    const { usuario, carregando } = useAuth();

    if (carregando) {
        return <p>Carregando...</p>;
    }

    if (!usuario) {
        return <Navigate to="/login" replace />;
    }

    if (perfil && usuario.perfil !== perfil) {
        return <Navigate to="/" replace />;
    }

    return children;
}

export default RotaProtegida;