import AmbienteCard from "../components/AmbienteCard";

function Ambientes() {
    return (
        <div>
            <h1>Nossos ambientes</h1>

            <div className="cards-grid">
                <AmbienteCard
                    nome="Salão Principal"
                    descricao="Ambiente climatizado."
                    capacidade={40}
                />

                <AmbienteCard
                    nome="Área Externa"
                    descricao="Ambiente ao ar livre."
                    capacidade={30}
                />

                <AmbienteCard
                    nome="Área VIP"
                    descricao="Ambiente reservado."
                    capacidade={15}
                />
            </div>
        </div>
    );
}

export default Ambientes;