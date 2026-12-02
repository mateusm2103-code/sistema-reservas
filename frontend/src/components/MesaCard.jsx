function MesaCard({ numero, capacidade, disponivel }) {
    return (
        <div className="card">
            <h2>Mesa {numero}</h2>

            <p>Capacidade: {capacidade} pessoas</p>

            <p className={disponivel ? "disponivel" : "ocupada"}>
                {disponivel ? "Disponível" : "Indisponível"}
            </p>
        </div>
    );
}

export default MesaCard;