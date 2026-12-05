const pool = require('./conexionMM');

async function leermoto() {
    try {

       const resultado = await pool.query(
    'SELECT * FROM motos'
);

console.table(resultado.rows);

        console.table(resultado.rows);

    } catch(error) {

        console.error(error.message);

    } finally {

        await pool.end();

    }
}

leermoto();