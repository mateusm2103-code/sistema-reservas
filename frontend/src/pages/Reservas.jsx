import { useAuth } from "../contexts/AuthContext";
import ReservaForm from "../components/ReservaForm";
import ListaReservas from "../components/ListaReservas";

function Reservas() {
    const { usuario } = useAuth();

    return (
        <div>
            <h1>Reservas</h1>

            {usuario.perfil !== "administrador" && (
                <ReservaForm />
            )}

            <ListaReservas />
        </div>
    );
}

export default Reservas;