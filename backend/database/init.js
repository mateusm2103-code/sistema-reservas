import fs from "node:fs";
import pool from "../src/config/database.js";

async function inicializarBanco() {
    try {
        const schema = fs.readFileSync(
            new URL("./schema.sql", import.meta.url),
            "utf8"
        );

        const comandos = schema
            .split(";")
            .map(comando => comando.trim())
            .filter(comando =>
                comando &&
                !/^CREATE DATABASE/i.test(comando) &&
                !/^USE\s/i.test(comando)
            );

        for (const comando of comandos) {
            await pool.query(comando);
        }

        const [colunas] = await pool.query(
            "SHOW COLUMNS FROM reservas LIKE 'reserva_ativa'"
        );

        if (colunas.length === 0) {
            const reservas = fs.readFileSync(
                new URL("./reservas.sql", import.meta.url),
                "utf8"
            );

            await pool.query(reservas);
        }

        console.log("Banco inicializado com sucesso!");
    } finally {
        await pool.end();
    }
}

inicializarBanco().catch(erro => {
    console.error(erro.message);
    process.exitCode = 1;
});