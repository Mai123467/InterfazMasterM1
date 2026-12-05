const pool = require('./conexionMM');

async function eliminarMoto() {
    try {

        const resultado = await pool.query(
            `DELETE FROM motos
             WHERE id_moto = $1
             RETURNING *`,
            [2]
        );

        if (resultado.rows.length === 0) {

            console.log('❌ No se encontró la moto');

        } else {

            console.log('✅ Moto eliminada');
            console.table(resultado.rows);

        }

    } catch (error) {

        console.error('❌ Error:', error.message);

    } finally {

        await pool.end();

    }
}

eliminarMoto();