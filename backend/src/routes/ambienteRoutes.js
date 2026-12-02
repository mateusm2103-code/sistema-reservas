import { Router } from "express";

import {
    listarAmbientes,
    cadastrarAmbiente,
    atualizarAmbiente,
    excluirAmbiente
} from "../controllers/ambienteController.js";

import {
    autenticar,
    somenteAdmin
} from "../middlewares/authMiddleware.js";

const router = Router();

router.get("/", listarAmbientes);

router.post("/", autenticar, somenteAdmin, cadastrarAmbiente);

router.put("/:id", autenticar, somenteAdmin, atualizarAmbiente);

router.delete("/:id", autenticar, somenteAdmin, excluirAmbiente);

export default router;