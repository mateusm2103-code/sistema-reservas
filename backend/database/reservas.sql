ALTER TABLE reservas
ADD COLUMN reserva_ativa INT
GENERATED ALWAYS AS (
    CASE
        WHEN status IN ('pendente', 'confirmada', 'concluida')
        THEN 1
        ELSE NULL
    END
) STORED,
ADD UNIQUE KEY reserva_unica (
    mesa_id, data, horario, reserva_ativa
);