import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

// ===============================
// LISTA DE TAREAS
// ===============================

let tareas = [
    {
        id: 1,
        titulo: "Mi Primera tarea desde Express",
        completada: true
    },
    {
        id: 2,
        titulo: "Aprender Node.js",
        completada: false
    },
    {
        id: 3,
        titulo: "Consumir API con Vite",
        completada: true
    }
];

// ===============================
// GET - OBTENER TODAS LAS TAREAS
// ===============================

app.get("/api/tareas", (req, res) => {

    console.log("SE RECIBIO GET /api/tareas");

    res.json(tareas);
});

// ===============================
// POST - AGREGAR UNA TAREA
// ===============================

app.post("/api/tarea", (req, res) => {

    console.log("SE RECIBIO POST:", req.body);

    const nuevaTarea = {
        id: Date.now(),
        titulo: req.body.titulo,
        completada: false
    };

    tareas.push(nuevaTarea);

    console.log("TAREA AGREGADA:", nuevaTarea);

    res.status(201).json(nuevaTarea);
});

// ===============================
// PUT - COMPLETAR UNA TAREA
// ===============================

app.put("/api/tarea/:id", (req, res) => {

    const id = Number(req.params.id);

    console.log("SE RECIBIO PUT PARA ID:", id);

    const tarea = tareas.find(tarea => tarea.id === id);

    if (!tarea) {

        return res.status(404).json({
            mensaje: "Tarea no encontrada"
        });

    }

    tarea.completada = req.body.completada;

    console.log("TAREA ACTUALIZADA:", tarea);

    res.json(tarea);
});

// ===============================
// DELETE - ELIMINAR UNA TAREA
// ===============================

app.delete("/api/tarea/:id", (req, res) => {

    const id = Number(req.params.id);

    console.log("SE RECIBIO DELETE PARA ID:", id);

    const indice = tareas.findIndex(tarea => tarea.id === id);

    if (indice === -1) {

        return res.status(404).json({
            mensaje: "Tarea no encontrada"
        });

    }

    const tareaEliminada = tareas.splice(indice, 1);

    console.log("TAREA ELIMINADA:", tareaEliminada[0]);

    res.json({
        mensaje: "Tarea eliminada correctamente",
        tarea: tareaEliminada[0]
    });
});

// ===============================
// SERVIDOR
// ===============================

const PORT = 3000;

app.listen(PORT, () => {

    console.log(`Servidor levantado en el puerto ${PORT}`);

});