const { Pool } = require('pg');

const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'Mastermotos',
    password: '2109',
    port: 5432,
});

module.exports = pool;