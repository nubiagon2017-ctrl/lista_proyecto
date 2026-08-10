import express from 'express';
import cors from 'cors';
import mysql from 'mysql2/promise';
import fichaRoutes from "./src/routes/fichaRoutes.js";

const app = express();

app.use(cors());
app.use("/api/fichas", fichaRoutes);
app.use(express.json());
const conexion = await mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'lista_tareas'
});

console.log('Conectado a MySQL');

let tareas = [
    { id: 1, titulo: "Mi Primera tarea desde express", completada: true },
    { id: 2, titulo: "Aprender Node.js", completada: false },
    { id: 3, titulo: "Consumir API con Vite", completada: true }
];

// Obtener todas las tareas
app.get('/api/tareas', async (req, res) => {
    try {
        const [filas] = await conexion.query(
            'SELECT * FROM tareas'
        );

        res.json(filas);
    } catch (error) {
        console.error(error);

        res.status(500).json({
            mensaje: 'Error al obtener tareas'
        });
    }
});

// Obtener una tarea por ID
app.get('/api/tarea/:id', (req, res) => {
    const id = Number(req.params.id);

    const tarea = tareas.find(t => t.id === id);

    if (!tarea) {
        return res.status(404).json({
            mensaje: "Tarea no encontrada"
        });
    }

    res.json(tarea);
});

// Crear una tarea
app.post('/api/tarea', async (req, res) => {
    try {
        const { titulo } = req.body;

        const [resultado] = await conexion.query(
            'INSERT INTO tareas (titulo, completada) VALUES (?, ?)',
            [titulo, false]
        );

        res.status(201).json({
            id: resultado.insertId,
            titulo,
            completada: false
        });
    } catch (error) {
        console.error(error);

        res.status(500).json({
            mensaje: 'Error al crear tarea'
        });
    }
});

// Actualizar una tarea
app.put('/api/tarea/:id', (req, res) => {
    const id = Number(req.params.id);

    const tarea = tareas.find(t => t.id === id);

    if (!tarea) {
        return res.status(404).json({
            mensaje: "Tarea no encontrada"
        });
    }

    tarea.completada = req.body.completada;

    res.json(tarea);
});

// Eliminar una tarea
app.delete('/api/tarea/:id', (req, res) => {
    const id = Number(req.params.id);

    tareas = tareas.filter(t => t.id !== id);

    res.json({
        mensaje: "Tarea eliminada"
    });
});


app.listen(3000, () => {
    console.log("Servidor levantado en el puerto 3000");
});