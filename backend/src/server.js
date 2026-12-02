import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import pool from "./config/database.js";
import mesaRoutes from "./routes/mesaRoutes.js";
import ambienteRoutes from "./routes/ambienteRoutes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        mensagem: "API do Restaurante Trem Bão funcionando!"
    });
});

app.use("/mesas", mesaRoutes);
app.use("/ambientes", ambienteRoutes);

const PORT = process.env.PORT || 3000;

async function iniciarServidor() {
    try {
        await pool.query("SELECT 1");

        console.log("Conectado ao MySQL com sucesso!");

        app.listen(PORT, () => {
            console.log(`Servidor rodando na porta ${PORT}`);
        });

    } catch (erro) {
        console.error("Erro ao iniciar servidor:", erro.message);
        process.exit(1);
    }
}

iniciarServidor();