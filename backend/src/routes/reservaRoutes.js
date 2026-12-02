import { Router } from "express";

import {
    listarReservas,
    cadastrarReserva,
    atualizarStatus
} from "../controllers/reservaController.js";

import {
    autenticar
} from "../middlewares/authMiddleware.js";

const router = Router();

router.get("/", autenticar, listarReservas);
router.post("/", autenticar, cadastrarReserva);
router.put("/:id", autenticar, atualizarStatus);

export default router;