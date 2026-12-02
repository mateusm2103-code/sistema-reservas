import { Router } from "express";

import {
    listarMesas,
    cadastrarMesa,
    atualizarMesa,
    excluirMesa
} from "../controllers/mesaController.js";

import {
    autenticar,
    somenteAdmin
} from "../middlewares/authMiddleware.js";

const router = Router();

router.get("/", listarMesas);

router.post("/", autenticar, somenteAdmin, cadastrarMesa);

router.put("/:id", autenticar, somenteAdmin, atualizarMesa);

router.delete("/:id", autenticar, somenteAdmin, excluirMesa);

export default router;