/**
 * Controlador de Fichas
 * Maneja las peticiones relacionadas con las fichas del sistema.
 */

import { obtenerTodasLasFichas, crearFicha } from "../services/fichaServices.js";

/**
 * Obtiene todas las fichas registradas
 * @param {Object} req - Objeto de solicitud (request)
 * @param {Object} res - Objeto de respuesta (response)
 * @returns {Object} Lista de fichas en formato JSON
 */
export const obtenerTodasLasFichasController = async (req, res) => {
    try {
        const fichas = await obtenerTodasLasFichas();
        res.json(fichas);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            mensaje: "Error al obtener las fichas"
        });
    }
};

/**
 * Crea una nueva ficha
 * @param {Object} req - Objeto de solicitud (request)
 * @param {Object} req.body.nombre - Nombre de la ficha (obligatorio)
 * @param {Object} res - Objeto de respuesta (response)
 * @returns {Object} La ficha creada en formato JSON
 */
export const crearFichaController = async (req, res) => {
    try {
        const { nombre } = req.body;

        // Validación: el nombre es obligatorio
        if (!nombre) {
            return res.status(400).json({
                mensaje: "El nombre es obligatorio"
            });
        }

        const nuevaFicha = await crearFicha(nombre);

        res.status(201).json(nuevaFicha);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            mensaje: "Error al crear la ficha"
        });
    }
};