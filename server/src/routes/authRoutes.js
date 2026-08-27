import express from "express";
import { autenticarUsuario } from "../services/authService.js";

const router = express.Router();

router.post("/login", async (req, res) => {
    console.log("SE RECIBIO POST /api/auth/login");

    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                mensaje: "Email y contraseña son obligatorios"
            });
        }

        const token = await autenticarUsuario(email, password);

        res.json({
            mensaje: "Login exitoso",
            token
        });

    } catch (error) {
        console.error("ERROR LOGIN:", error);

        res.status(401).json({
            mensaje: error.message
        });
    }
});

export default router;