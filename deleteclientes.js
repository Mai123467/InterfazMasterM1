const pool = require('./conexionMM');

async function eliminarCliente() {
    try {

        const resultado = await pool.query(
            `DELETE FROM clientes
             WHERE id_cedula = $1
             RETURNING *`,
            [87654321]
        );

        console.log('✅ Cliente eliminado');
        console.table(resultado.rows);

    } catch (error) {

        console.error(error.message);

    } finally {

        await pool.end();

    }
}

eliminarCliente();