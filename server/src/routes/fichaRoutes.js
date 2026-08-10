import express from "express";
import { obtenerTodasLasFichas } from "../controllers/fichaControllers.js";

const router = express.Router();

router.get("/", (req, res) => {
    const fichas = obtenerTodasLasFichas();
    res.json(fichas);
});

export default router;