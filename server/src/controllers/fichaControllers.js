import { obtenerTodasLasFichas, crearFicha } from "../services/fichaServices.js";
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
export const crearFichaController = async (req, res) => {
    try {
        const { nombre } = req.body;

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