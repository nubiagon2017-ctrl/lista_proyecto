import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import pool from "../config/database.js";

export const autenticarUsuario = async (email, password) => {
    const [usuarios] = await pool.query(
        "SELECT * FROM usuarios WHERE email = ?",
        [email]
    );

    if (usuarios.length === 0) {
        throw new Error("Usuario no encontrado");
    }

    const usuario = usuarios[0];

    const passwordValida = await bcrypt.compare(
        password,
        usuario.password
    );

    if (!passwordValida) {
        throw new Error("Contraseña incorrecta");
    }

    const token = jwt.sign(
        {
            id: usuario.id,
            email: usuario.email
        },
        process.env.JWT_SECRET,
        {
            expiresIn: "1h"
        }
    );

    return token;
};