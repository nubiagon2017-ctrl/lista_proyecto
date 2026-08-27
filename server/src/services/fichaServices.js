/**
 * Servicio de Fichas
 * Contiene la lógica de acceso a la base de datos para las fichas.
 */

import pool from "../config/database.js";

/**
 * Obtiene todas las fichas de la base de datos
 * @returns {Promise<Array>} Lista de todas las fichas
 */
export const obtenerTodasLasFichas = async () => {
    const [filas] = await pool.query(
        "SELECT * FROM fichas"
    );

    return filas;
};

/**
 * Crea una nueva ficha en la base de datos
 * @param {string} nombre - Nombre de la ficha a crear
 * @returns {Promise<Object>} La ficha creada con su id y nombre
 */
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