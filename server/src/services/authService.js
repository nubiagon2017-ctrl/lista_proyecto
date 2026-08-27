/**
 * Servicio de Autenticación
 * Maneja la lógica de login, validación de credenciales y generación de tokens JWT.
 */

import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import pool from "../config/database.js";

/**
 * Autentica un usuario y genera un token JWT
 * @param {string} email - Correo electrónico del usuario
 * @param {string} password - Contraseña del usuario
 * @returns {Promise<string>} Token JWT si las credenciales son correctas
 * @throws {Error} Si el usuario no existe o la contraseña es incorrecta
 */
export const autenticarUsuario = async (email, password) => {
    // Buscar el usuario por email
    const [usuarios] = await pool.query(
        "SELECT * FROM usuarios WHERE email = ?",
        [email]
    );

    if (usuarios.length === 0) {
        throw new Error("Usuario no encontrado");
    }

    const usuario = usuarios[0];

    // Comparar la contraseña enviada con la almacenada (hasheada)
    const passwordValida = await bcrypt.compare(
        password,
        usuario.password
    );

    if (!passwordValida) {
        throw new Error("Contraseña incorrecta");
    }

    // Generar token JWT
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