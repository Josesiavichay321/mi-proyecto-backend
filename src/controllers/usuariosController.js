const pool = require('../db/db'); // Importar la conexión a la base de datos

// Obtener todos los usuarios
const getUsuarios = async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM usuarios');
        res.json(result.rows);
    } catch (error) {
        console.error(error);
        res.status(500).send('Error al obtener los usuarios');
    }
};

// Crear un nuevo usuario
const createUsuario = async (req, res) => {
    const { nombre, correo, contraseña } = req.body;
    try {
        const result = await pool.query(
            'INSERT INTO usuarios (nombre, correo, contraseña) VALUES ($1, $2, $3) RETURNING *',
            [nombre, correo, contraseña]
        );
        res.status(201).json(result.rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).send('Error al crear el usuario');
    }
};

module.exports = { getUsuarios, createUsuario };
