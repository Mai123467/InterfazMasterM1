let clienteEditando = null;
let motoEditando = null;
document
    .getElementById('btnMoto')
    .addEventListener('click', registrarMoto);
document
    .getElementById('btnCliente')
    .addEventListener('click', registrarCliente);
window.onload = () => {

    cargarClientes();
    cargarMotos();
    mostrarFechaHora();

};

async function registrarCliente() {

    const cliente = {

        id_cedula:
            document.getElementById('cedula').value.trim(),

        nombre:
            document.getElementById('nombre').value.trim(),

        telefono:
            document.getElementById('telefono').value.trim(),

        correo:
            document.getElementById('correo').value.trim()

    };

    // VALIDACIONES

    if (
        !cliente.id_cedula ||
        !cliente.nombre ||
        !cliente.telefono ||
        !cliente.correo
    ) {
        alert('Todos los campos son obligatorios');
        return;
    }

    if (cliente.id_cedula.length < 7) {
        alert('La cédula no es válida');
        return;
    }

    if (!/^\d{11}$/.test(cliente.telefono)) {
        alert(
            'El teléfono debe tener 11 dígitos'
        );
        return;
    }

    if (!cliente.correo.includes('@')) {
        alert(
            'Debe ingresar un correo válido'
        );
        return;
    }

    try {

        let respuesta;

        if (clienteEditando) {

            respuesta = await fetch(
                `/clientes/${clienteEditando}`,
                {
                    method: 'PUT',

                    headers: {
                        'Content-Type':
                        'application/json'
                    },

                    body: JSON.stringify({
                        nombre:
                            cliente.nombre,

                        telefono:
                            cliente.telefono,

                        correo:
                            cliente.correo
                    })
                }
            );

        } else {

            respuesta = await fetch(
                '/clientes',
                {
                    method: 'POST',

                    headers: {
                        'Content-Type':
                        'application/json'
                    },

                    body: JSON.stringify(cliente)
                }
            );

        }

        const datos =
        await respuesta.json();

        alert(datos.mensaje);

        clienteEditando = null;

        document.getElementById('cedula')
        .value = '';

        document.getElementById('nombre')
        .value = '';

        document.getElementById('telefono')
        .value = '';

        document.getElementById('correo')
        .value = '';

        cargarClientes();

    } catch(error) {

        console.error(error);

        alert(
            'Error al procesar la solicitud'
        );

    }

}
async function cargarClientes() {

    try {

        const respuesta =
            await fetch('/clientes');

        const clientes =
            await respuesta.json();

        let filas = '';

        clientes.forEach(cliente => {

            filas += `
            <tr>

                <td>${cliente.id_cedula}</td>

                <td>${cliente.nombre}</td>

                <td>${cliente.telefono}</td>

                <td>${cliente.correo}</td>

                <td>

                    <button
                        class="btn btn-warning btn-sm me-1"
                        onclick="editarCliente(${cliente.id_cedula})">

                        Editar

                    </button>

                    <button
                        class="btn btn-danger btn-sm"
                        onclick="eliminarCliente(${cliente.id_cedula})">

                        Eliminar

                    </button>

                </td>

            </tr>
            `;

        });

        document
            .getElementById('tablaClientes')
            .innerHTML = filas;

    } catch (error) {

        console.error(error);

    }

}

function editarCliente(id) {

    fetch('/clientes')

        .then(res => res.json())

        .then(clientes => {

            const cliente = clientes.find(
                c => c.id_cedula == id
            );

            if (!cliente) return;

            clienteEditando = id;

            document.getElementById('cedula')
                .value = cliente.id_cedula;

            document.getElementById('nombre')
                .value = cliente.nombre;

            document.getElementById('telefono')
                .value = cliente.telefono;

            document.getElementById('correo')
                .value = cliente.correo;

        });

}

async function eliminarCliente(id) {

    const confirmar = confirm(
        '¿Desea eliminar este cliente?'
    );

    if (!confirmar) return;

    try {

        const respuesta = await fetch(
            `/clientes/${id}`,
            {
                method: 'DELETE'
            }
        );

        const datos =
            await respuesta.json();

        alert(datos.mensaje);

        cargarClientes();

    } catch (error) {

        console.error(error);

        alert('Error al eliminar');

    }

}


async function registrarMoto() {

    const moto = {

        marca:
            document.getElementById('marca').value.trim(),

        modelo:
            document.getElementById('modelo').value.trim(),

        anio:
            document.getElementById('anio').value,

        placa:
            document.getElementById('placa').value.trim(),

        id_cedula:
            document.getElementById('id_cedula').value

    };

    if (
        !moto.marca ||
        !moto.modelo ||
        !moto.anio ||
        !moto.placa ||
        !moto.id_cedula
    ) {

        alert(
            'Todos los campos de moto son obligatorios'
        );

        return;

    }

    try {

        let respuesta;

        if (motoEditando) {

            respuesta = await fetch(

                `/motos/${motoEditando}`,

                {
                    method: 'PUT',

                    headers: {
                        'Content-Type':
                        'application/json'
                    },

                    body:
                    JSON.stringify(moto)

                }

            );

        } else {

            respuesta = await fetch(

                '/motos',

                {
                    method: 'POST',

                    headers: {
                        'Content-Type':
                        'application/json'
                    },

                    body:
                    JSON.stringify(moto)

                }

            );

        }

        const datos =
        await respuesta.json();

        alert(datos.mensaje);

        motoEditando = null;

        document.getElementById('marca').value = '';
        document.getElementById('modelo').value = '';
        document.getElementById('anio').value = '';
        document.getElementById('placa').value = '';
        document.getElementById('id_cedula').value = '';

        cargarMotos();

    } catch(error) {

        console.error(error);

        alert(
            'Error al procesar moto'
        );

    }

}

       async function cargarMotos() {

    try {

        const respuesta =
            await fetch('/motos');

        const motos =
            await respuesta.json();

        let filas = '';

        motos.forEach(moto => {

            filas += `
            <tr>

                <td>${moto.id_moto}</td>

                <td>${moto.marca}</td>

                <td>${moto.modelo}</td>

                <td>${moto.anio}</td>

                <td>${moto.placa}</td>

                <td>${moto.id_cedula}</td>

                <td>

                    <button
                        class="btn btn-warning btn-sm me-1"
                        onclick="editarMoto(${moto.id_moto})">

                        Editar

                    </button>

                    <button
                        class="btn btn-danger btn-sm"
                        onclick="eliminarMoto(${moto.id_moto})">

                        Eliminar

                    </button>

                </td>

            </tr>
            `;

        });

        document
            .getElementById('tablaMotos')
            .innerHTML = filas;

    } catch(error) {

        console.error(error);

    }

}

function editarMoto(id) {

    fetch('/motos')

        .then(res => res.json())

        .then(motos => {

            const moto =
                motos.find(
                    m => m.id_moto == id
                );

            if (!moto) return;

            motoEditando = id;

            document.getElementById('marca')
                .value = moto.marca;

            document.getElementById('modelo')
                .value = moto.modelo;

            document.getElementById('anio')
                .value = moto.anio;

            document.getElementById('placa')
                .value = moto.placa;

            document.getElementById('id_cedula')
                .value = moto.id_cedula;

        });

}

async function eliminarMoto(id) {

    const confirmar = confirm(
        '¿Desea eliminar esta moto?'
    );

    if (!confirmar) return;

    try {

        const respuesta =
            await fetch(
                `/motos/${id}`,
                {
                    method: 'DELETE'
                }
            );

        const datos =
            await respuesta.json();

        alert(datos.mensaje);

        cargarMotos();

    } catch(error) {

        console.error(error);

        alert(
            'Error al eliminar moto'
        );

    }
    function mostrarFechaHora() {

    const ahora = new Date();

    document.getElementById('fechaHora')
    .textContent =
        ahora.toLocaleString(
            'es-VE'
        );

}
};
