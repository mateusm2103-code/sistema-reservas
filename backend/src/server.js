import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import mesaRoutes from "./routes/mesaRoutes.js";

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

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});