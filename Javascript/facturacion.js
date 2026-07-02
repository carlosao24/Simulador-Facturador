let empleados = [
    { idEmpleado: 123 },
    { idEmpleado: 456 },
    { idEmpleado: 789 },
    { idEmpleado: 111 }
]
let clienteAfiliado = [
    { nombreCliente: "Ariel", idCliente: 222 },
    { nombreCliente: "Alfredo", idCliente: 333 }
]
let servicios = [
    { nombre: "tramitesAduana", costo: 55 },
    { nombre: "corteDeGuia", costo: 80 },
    { nombre: "reembolsoGastos", costo: 25 }
]

let datosCliente = []

function validarEmpleado() {
    let cedula = recuperarInt("idEmpleado")
    let elementoEmpleado
    for (let i = 0; i < empleados.length; i++) {
        elementoEmpleado = empleados[i]
        if (elementoEmpleado.idEmpleado === cedula) {
            window.location.href = "../facturacion.html"
        } else {
            mostrarTexto("mensajeError", "ID de usuario inválido")
        }
    }
}

function guardarDatosCliente() {
    let cedula = recuperaraTexto("cedula")
    if (cedula.length < 10 || cedula.length > 10 || cedula.length == null) {
        mostrarTexto("mensajeCedula", "La cedula debe tener 10 digitos")
        return
    }
    let nombre = recuperaraTexto("nombre")
    if (nombre === null || nombre.trim() === "" || !isNaN(nombre)) {
        mostrarTexto("mensajeNombre", "Ingrese un nombre correcto") // Corregir validacion de nombre
        return
    }
    let telefono = recuperaraTexto("telefono")
    if (telefono.length < 10 || telefono.length > 10 || telefono === null) {
        mostrarTexto("mensajeTelefono", "El numero debe tener 10 digitos")
        return
    }
    let fecha = recuperaraTexto("fecha")
    if (fecha === null) {
        mostrarTexto("mensajeFecha", "Campo obligatorio")
        return
    }
    let nuevoCliente = {}
    nuevoCliente.cedula = cedula,
        nuevoCliente.nombre = nombre,
        nuevoCliente.telefono = telefono,
        nuevoCliente.fecha = fecha
    datosCliente.push(nuevoCliente)
    mostrarTexto("estadoCliente", "Cliente Guardado")
}

function agregarServicio() {
    let nomServicio = recuperaraTexto("servicio");
    if (nomServicio === null) {
        mostrarTexto("mensajeServicio", "Campo obligatorio");
        return;
    }
    let nomCantidad = recuperarInt("cantidad");
    if (nomCantidad === null || isNaN(nomCantidad)) {
        mostrarTexto("mensajeCantidad", "Debe ingresar una cantidad.");
        return;
    }
    let elementoServicio;
    let elementoTabla = document.getElementById("tablaServicios");
    let contenidoTabla = `<tbody id="tablaServicios">`;
    for (let i = 0; i < servicios.length; i++) {
        elementoServicio = servicios[i];
        let total = elementoServicio.costo * nomCantidad;
        if (elementoServicio.nombre === nomServicio) {
            contenidoTabla += `<tr> 
            <td>${nomCantidad}</td>
            <td>${elementoServicio.nombre}</td>
            <td>${elementoServicio.costo}</td>
            <td>${total}</td>
            </tr>`
        }
        contenidoTabla += `</tbody>`
        elementoTabla.innerHTML = contenidoTabla
    }
}

