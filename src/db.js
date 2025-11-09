const { Pool } = require('pg');

// Configuración de la conexión con PostgreSQL
const pool = new Pool({
    user: 'postgres',          // Tu usuario de PostgreSQL
    host: 'localhost',
    database: 'usuarios_db',     // Nombre de la base de datos
    password: 'postgres',   // Tu contraseña de PostgreSQL
    port: 5432,
});

module.exports = pool;
