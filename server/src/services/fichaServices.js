export const obtenerTodasLasFichas = () => {
    return [
        {
            id: 1,
            nombre: "Ficha 1"
        },
        {
            id: 2,
            nombre: "Ficha 2"
        }
    ];
};
export const crearFicha = (nombre) => {
    return {
        id: 3,
        nombre: nombre
    };
};