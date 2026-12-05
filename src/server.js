const express = require('express');
const path = require('path');
const pool = require('../conexionMM');

const app = express();

app.use(express.json());
app.use(express.static('public'));

// Página principal
app.get('/', (req, res) => {

    res.sendFile(
        path.join(__dirname, '../public/index.html')
    );

});

// Obtener todos los clientes
app.get('/clientes', async (req, res) => {

    try {

        const resultado = await pool.query(
            'SELECT * FROM clientes ORDER BY id_cedula'
        );

        res.json(resultado.rows);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            mensaje: 'Error al obtener clientes'
        });

    }

});

// Registrar cliente
app.post('/clientes', async (req, res) => {

    try {

        const {
            id_cedula,
            nombre,
            telefono,
            correo
        } = req.body;

        await pool.query(

            `INSERT INTO clientes
            (
                id_cedula,
                nombre,
                telefono,
                correo
            )
            VALUES
            (
                $1, $2, $3, $4
            )`,

            [
                id_cedula,
                nombre,
                telefono,
                correo
            ]

        );

        res.json({
            mensaje: 'Cliente registrado correctamente'
        });

    } catch(error) {

        console.error(error);

        res.status(500).json({
            mensaje: 'Error al registrar cliente'
        });

    }

});

// Eliminar cliente
app.delete('/clientes/:id', async (req, res) => {

    try {

        const id = req.params.id;

        await pool.query(
            'DELETE FROM clientes WHERE id_cedula = $1',
            [id]
        );

        res.json({
            mensaje: 'Cliente eliminado correctamente'
        });

    } catch(error) {

        console.error(error);

        res.status(500).json({
            mensaje: 'Error al eliminar cliente'
        });

    }

});

// Actualizar cliente
app.put('/clientes/:id', async (req, res) => {

    try {

        const id = req.params.id;

        const {
            nombre,
            telefono,
            correo
        } = req.body;

        await pool.query(

            `UPDATE clientes
             SET nombre = $1,
                 telefono = $2,
                 correo = $3
             WHERE id_cedula = $4`,

            [
                nombre,
                telefono,
                correo,
                id
            ]

        );

        res.json({
            mensaje: 'Cliente actualizado correctamente'
        });

    } catch(error) {

        console.error(error);

        res.status(500).json({
            mensaje: 'Error al actualizar cliente'
        });

    }

});

app.listen(3000, () => {

    console.log(
        'Servidor ejecutándose en http://localhost:3000'
    );

});
// LISTAR MOTOS

app.get('/motos', async (req, res) => {

    try {

        const resultado = await pool.query(
            'SELECT * FROM motos ORDER BY id_moto'
        );

        res.json(resultado.rows);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            mensaje: 'Error al obtener motos'
        });

    }

});

// REGISTRAR MOTO

app.post('/motos', async (req, res) => {

    try {

        const {
            marca,
            modelo,
            anio,
            placa,
            id_cedula
        } = req.body;
const placaExistente = await pool.query(
    'SELECT * FROM motos WHERE placa = $1',
    [placa]
);

if (placaExistente.rows.length > 0) {

    return res.status(400).json({
        mensaje: 'La placa ya está registrada'
    });

}
        await pool.query(

            `INSERT INTO motos
            (
                marca,
                modelo,
                anio,
                placa,
                id_cedula
            )
            VALUES
            (
                $1,$2,$3,$4,$5
            )`,

            [
                marca,
                modelo,
                anio,
                placa,
                id_cedula
            ]

        );

        res.json({
            mensaje: 'Moto registrada correctamente'
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            mensaje: 'Error al registrar moto'
        });

    }

});

// ACTUALIZAR MOTO

app.put('/motos/:id', async (req, res) => {

    try {

        const id = req.params.id;

        const {
            marca,
            modelo,
            anio,
            placa,
            id_cedula
        } = req.body;

        await pool.query(

            `UPDATE motos
             SET marca = $1,
                 modelo = $2,
                 anio = $3,
                 placa = $4,
                 id_cedula = $5
             WHERE id_moto = $6`,

            [
                marca,
                modelo,
                anio,
                placa,
                id_cedula,
                id
            ]

        );

        res.json({
            mensaje: 'Moto actualizada correctamente'
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            mensaje: 'Error al actualizar moto'
        });

    }

});

// ELIMINAR MOTO

app.delete('/motos/:id', async (req, res) => {

    try {

        const id = req.params.id;

        await pool.query(
            'DELETE FROM motos WHERE id_moto = $1',
            [id]
        );

        res.json({
            mensaje: 'Moto eliminada correctamente'
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            mensaje: 'Error al eliminar moto'
        });

    }

});

/* =====================================
   SERVIDOR
===================================== */

app.listen(3000, () => {

    console.log(
        'Servidor ejecutándose en http://localhost:3000'
    );

});