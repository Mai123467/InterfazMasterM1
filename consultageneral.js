const pool = require('./conexionMM');

async function mostrarClientesYMotos() {
    try {

        const resultado = await pool.query(`
            SELECT
                c.id_cedula,
                c.nombre,
                m.id_moto,
                m.marca,
                m.modelo,
                m.placa
            FROM clientes c
            INNER JOIN motos m
            ON c.id_cedula = m.id_cedula
        `);

        console.table(resultado.rows);

    } catch(error) {

        console.error(error.message);

    } finally {

        await pool.end();

    }
}

mostrarClientesYMotos();