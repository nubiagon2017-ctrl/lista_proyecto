import express from "express";
import {
    obtenerTodasLasFichasController,
    crearFichaController
} from "../controllers/fichaControllers.js";

const router = express.Router();

router.get("/", obtenerTodasLasFichasController);

router.post("/", crearFichaController);

export default router;