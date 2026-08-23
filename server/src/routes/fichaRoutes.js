import express from "express";
import {
    obtenerTodasLasFichasController,
    crearFichaController
} from "../controllers/fichaControllers.js";
import { verificarToken } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/", verificarToken, obtenerTodasLasFichasController);

router.post("/", crearFichaController);

export default router;