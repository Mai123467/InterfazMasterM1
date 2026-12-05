const pool = require('./conexionMM');

async function crearMoto() {
    try {

        const resultado = await pool.query(
            `INSERT INTO motos
            (marca, modelo, año, placa, id_cedula)
            VALUES ($1,$2,$3,$4,$5)
            RETURNING *`,
            [
                'Bera',
                'SBR 150',
                2024,
                'AB123CD',
                12345678
            ]
        );

        console.table(resultado.rows);

    } catch(error) {

        console.error(error.message);

    } finally {

        await pool.end();

    }
}

crearMoto();