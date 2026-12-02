import { useState } from "react";
import Gerenciamento from "../components/Gerenciamento";
import ListaReservas from "../components/ListaReservas";

function Admin() {
    const [aba, setAba] = useState("ambientes");

    return (
        <div>
            <h1>Painel administrativo</h1>

            <p>Gerencie os recursos do Restaurante Trem Bão.</p>

            <div className="acoes">
                <button
                    className={`btn ${aba === "ambientes" ? "btn-ativo" : ""}`}
                    onClick={() => setAba("ambientes")}
                >
                    Gerenciar ambientes
                </button>

                <button
                    className={`btn ${aba === "mesas" ? "btn-ativo" : ""}`}
                    onClick={() => setAba("mesas")}
                >
                    Gerenciar mesas
                </button>

                <button
                    className={`btn ${aba === "reservas" ? "btn-ativo" : ""}`}
                    onClick={() => setAba("reservas")}
                >
                    Reservas e avaliações
                </button>
            </div>

            {aba === "reservas" ? (
                <ListaReservas />
            ) : (
                <Gerenciamento key={aba} tipo={aba} />
            )}
        </div>
    );
}

export default Admin;