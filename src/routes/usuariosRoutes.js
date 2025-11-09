const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs'); // Para encriptar la contraseña
const pool = require('../db');  // Conexión a la base de datos

// Endpoint GET para obtener todos los usuarios
router.get('/', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM usuarios');
        res.json(result.rows);  // Devolver los usuarios en formato JSON
    } catch (err) {
        console.error('Error al obtener los usuarios', err);
        res.status(500).send('Error al obtener los usuarios');
    }
});

// Endpoint POST para registrar un nuevo usuario
router.post('/', async (req, res) => {
    const { nombre, correo, contraseña } = req.body;
    
    // Validar que todos los campos estén presentes
    if (!nombre || !correo || !contraseña) {
        return res.status(400).send('Faltan datos');
    }

    // Encriptar la contraseña antes de guardarla
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(contraseña, salt);

    try {
        // Insertar el nuevo usuario en la base de datos
        const result = await pool.query(
            'INSERT INTO usuarios (nombre, correo, contraseña) VALUES ($1, $2, $3) RETURNING *',
            [nombre, correo, hashedPassword]
        );
        res.status(201).json(result.rows[0]);  // Devolver el usuario creado en formato JSON
    } catch (err) {
        console.error('Error al registrar el usuario', err);
        res.status(500).send('Error al registrar el usuario');
    }
});

module.exports = router;
