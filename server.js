const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

// ==========================================
// 1. CONCEPTOS: Middleware y CORS en Express
// ==========================================

// Configurar CORS: Permite que un cliente (frontend) desde otro origen
// acceda a los recursos de nuestra API. Esto previene el error común del navegador.
app.use(cors());

// Middleware nativo de Express para parsear (leer) el Body de la solicitud en formato JSON
app.use(express.json());

// Nuestro propio Middleware personalizado: Logger
// Se ejecutará en cada solicitud antes de llegar a las rutas definidas.
app.use((req, res, next) => {
    console.log(`[MIDDLEWARE LOG] Recibida petición: ${req.method} a la ruta ${req.url}`);
    // Es CRÍTICO llamar a next() para que la solicitud continúe su camino
    next(); 
});

// ==========================================
// SERVIR ARCHIVOS ESTÁTICOS (Frontend)
// ==========================================
// Esto expone nuestra carpeta 'public' para el frontend en HTML/CSS
app.use(express.static(path.join(__dirname, 'public')));


// ==========================================
// 2. CONCEPTOS: API RESTful, Request y Response
// ==========================================

// Simulamos una base de datos en memoria para el ejercicio práctico
let tasks = [
    { id: 1, title: "Aprender qué es Express", createdAt: new Date().toISOString() },
    { id: 2, title: "Entender el Middleware", createdAt: new Date().toISOString() }
];
let currentId = 3;

// ENDPOINT: Obtener todas las tareas (Método GET)
app.get('/api/tasks', (req, res) => {
    // La 'res' (Response) devuelve un Status Code 200 y un Body en JSON
    res.status(200).json({
        message: "Tareas obtenidas con éxito",
        data: tasks
    });
});

// ENDPOINT: Crear una nueva tarea (Método POST)
app.post('/api/tasks', (req, res) => {
    // La 'req' (Request) contiene los datos enviados por el cliente en el 'Body'
    const { title } = req.body;

    if (!title) {
        // Respuesta de Error del cliente (Status Code 400 Bad Request)
        return res.status(400).json({
            error: "El campo 'title' es obligatorio."
        });
    }

    const newTask = {
        id: currentId++,
        title: title,
        createdAt: new Date().toISOString()
    };

    tasks.push(newTask);

    // Respuesta de Éxito al crear (Status Code 201 Created)
    res.status(201).json({
        message: "Tarea creada con éxito",
        data: newTask
    });
});

// Iniciar el servidor
app.listen(PORT, () => {
    console.log(`🚀 Servidor backend levantado en http://localhost:${PORT}`);
    console.log(`🌐 Interfaz gráfica disponible en http://localhost:${PORT}`);
});
