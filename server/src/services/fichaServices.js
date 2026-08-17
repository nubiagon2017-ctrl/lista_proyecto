import pool from "../config/database.js";

export const obtenerTodasLasFichas = async () => {
    const [filas] = await pool.query(
        "SELECT * FROM fichas"
    );

    return filas;
};
export const crearFicha = async (nombre) => {
    const [resultado] = await pool.query(
        "INSERT INTO fichas (nombre) VALUES (?)",
        [nombre]
    );

    return {
        id: resultado.insertId,
        nombre: nombre
    };
};
