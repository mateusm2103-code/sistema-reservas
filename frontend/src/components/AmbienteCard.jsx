function AmbienteCard({ nome, descricao, capacidade }) {
    return (
        <div className="card">
            <h2>{nome}</h2>
            <p>{descricao}</p>
            <p>Capacidade: {capacidade} pessoas</p>
        </div>
    );
}

export default AmbienteCard;
