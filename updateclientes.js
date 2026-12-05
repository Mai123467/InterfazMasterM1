const pool = require('./conexionMM');

async function actualizarCliente() {
    try {

        const resultado = await pool.query(
            `UPDATE clientes
             SET telefono = $1
             WHERE id_cedula = $2
             RETURNING *`,
            [
                '04145555555',
                87654321
            ]
        );

        console.log('✅ Cliente actualizado');
        console.table(resultado.rows);

    } catch (error) {

        console.error(error.message);

    } finally {

        await pool.end();

    }
}

actualizarCliente();