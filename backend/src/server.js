import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pool from "./config/database.js";

import mesaRoutes from "./routes/mesaRoutes.js";
import ambienteRoutes from "./routes/ambienteRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import reservaRoutes from "./routes/reservaRoutes.js";
import avaliacaoRoutes from "./routes/avaliacaoRoutes.js";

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
app.use("/auth", authRoutes);
app.use("/reservas", reservaRoutes);
app.use("/avaliacoes", avaliacaoRoutes);

const PORT = process.env.PORT || 3000;

async function iniciarServidor() {
    try {
        if (!process.env.JWT_SECRET) {
            throw new Error("JWT_SECRET não configurado.");
        }

        await pool.query("SELECT 1");

        console.log("Conectado ao MySQL com sucesso!");

        app.listen(PORT, "0.0.0.0", () => {
            console.log(`Servidor rodando na porta ${PORT}`);
        });

    } catch (erro) {
        console.error("Erro ao iniciar servidor:", {
            codigo: erro.code,
            mensagem: erro.message,
            causas: erro.errors?.map(e => ({
                codigo: e.code,
                mensagem: e.message
            }))
        });

        process.exit(1);
    }
}

iniciarServidor();