const pool = require('./conexionMM');

async function obtenerClientes() {
    try {

        const resultado = await pool.query(
            'SELECT * FROM clientes'
        );

        console.table(resultado.rows);

    } catch (error) {

        console.error(error.message);

    } finally {

        await pool.end();

    }
}

obtenerClientes();