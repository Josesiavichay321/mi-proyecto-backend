const express = require('express');
const cors = require('cors');
const usuariosRoutes = require('./src/routes/usuariosRoutes'); // Importar las rutas de usuarios
const pool = require('./src/db');  // Correcto si db.js está en la carpeta src
  // Conexión a la base de datos
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Rutas
app.use('/api/usuarios', usuariosRoutes);

// Endpoint GET para obtener todos los usuarios
app.get('/api/usuarios', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM usuarios');
        res.json(result.rows);  // Devolver los usuarios en formato JSON
    } catch (err) {
        console.error('Error al obtener los usuarios', err);
        res.status(500).send('Error al obtener los usuarios');
    }
});

// Puerto
const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
});

