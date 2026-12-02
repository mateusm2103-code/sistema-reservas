import { Router } from "express";
import { listarMesas } from "../controllers/mesaController.js";

const router = Router();

router.get("/", listarMesas);

export default router;