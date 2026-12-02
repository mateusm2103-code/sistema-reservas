import { Router } from "express";

import {
    cadastrarAvaliacao
} from "../controllers/avaliacaoController.js";

import {
    autenticar
} from "../middlewares/authMiddleware.js";

const router = Router();

router.post("/", autenticar, cadastrarAvaliacao);

export default router;