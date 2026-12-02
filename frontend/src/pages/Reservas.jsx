import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import ReservaForm from "../components/ReservaForm";
import ListaReservas from "../components/ListaReservas";

function Reservas() {
    const [atualizacao, setAtualizacao] = useState(0);
    const { usuario } = useAuth();

    return (
        <div>
            <h1>Reservas</h1>

            {usuario.perfil !== "administrador" && (
                <ReservaForm
                    aoReservar={() => {
                        setAtualizacao(valor => valor + 1);
                    }}
                />
            )}

            <ListaReservas atualizacao={atualizacao} />
        </div>
    );
}

export default Reservas;