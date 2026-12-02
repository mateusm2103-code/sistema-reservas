import { Router } from "express";
import { listarAmbientes } from "../controllers/ambienteController.js";

const router = Router();

router.get("/", listarAmbientes);

export default router;