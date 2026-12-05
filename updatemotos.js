const pool = require('./conexionMM');

async function actualizarMoto() {
    try {

        const resultado = await pool.query(
            `UPDATE motos
             SET marca = $1,
                 modelo = $2,
                 año = $3,
                 placa = $4
             WHERE id_moto = $5
             RETURNING *`,
            [
                'Empire',
                'Horse II',
                2025,
                'AC456EF',
                1
            ]
        );

        if (resultado.rows.length === 0) {
            console.log('❌ No se encontró la moto');
        } else {
            console.log('✅ Moto actualizada');
            console.table(resultado.rows);
        }

    } catch (error) {

        console.error('❌ Error:', error.message);

    } finally {

        await pool.end();

    }
}

actualizarMoto();