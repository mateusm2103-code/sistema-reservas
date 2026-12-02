import { Router } from "express";

import {
    cadastrarUsuario,
    login,
    consultarPerfil
} from "../controllers/authController.js";

import {
    autenticar
} from "../middlewares/authMiddleware.js";

const router = Router();

router.post("/cadastro", cadastrarUsuario);
router.post("/login", login);
router.get("/perfil", autenticar, consultarPerfil);

export default router;