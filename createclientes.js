const pool = require('./conexionMM');

async function crearCliente() {
    try {

        const resultado = await pool.query(
            `INSERT INTO clientes
            (id_cedula, nombre, telefono, correo)
            VALUES ($1, $2, $3, $4)
            RETURNING *`,
            [
                87654321,
                'Carlos Pérez',
                '04241234567',
                'carlos@gmail.com'
            ]
        );

        console.log('✅ Cliente registrado');
        console.table(resultado.rows);

    } catch (error) {

        console.error(error);

    } finally {

        await pool.end();

    }
}

crearCliente();