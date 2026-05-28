// Arreglo de empleados con los cuales podremos realizar las validaciones
let empleados = [
    { idEmpleado: 123 },
    { idEmpleado: 456 },
    { idEmpleado: 789 },
    { idEmpleado: 111 }
]

// Arreglo de afiliados los cuales van a obtener descuentos
let clienteAfiliado = [
    { nombreCliente: "Ariel", idCliente: 222 },
    { nombreCliente: "Alfredo", idCliente: 333 }
] 

// Arreglo de los servicios ofrecidos incluido su tarifa
let servicios = [
    { nombre: "tramitesAduana", costo: 55 },
    { nombre: "corteDeGuia", costo: 80 },
    { nombre: "reembolsoGastos", costo: 25 }
]

// arreglo donde almacenaremos los datos de cada objeto cliente
let datosCliente = []

// Funcion la cual permite validar las credenciales del empleado
// Si la validacion es verdadera, tendra acceso al facturador
function validarEmpleado() {
    let cedula = recuperarInt("idEmpleado") // Obtenemos el valor ingresado en caja
    let elementoEmpleado // Variable donde almacenaremos momentaneamente cada objeto que este dentro de un arreglo
    for (let i = 0; i < empleados.length; i++) { // Recorremos el arreglo empleados
        elementoEmpleado = empleados[i] // le asignamos un objeto momentaneo de los objetos del arreglo empleados
        if (elementoEmpleado.idEmpleado === cedula) { // Validamos si la credencias obtenida en caja es igual a las credenciales designadas
            window.location.href = "../facturacion.html" // Si se cumple la condición el empleado tendra acceso al facturador
        } else {
            mostrarTexto("mensajeError", "ID de usuario inválido") // Caso contrario mostrara un error
        }
    }
}

// Funcion la cual nos permite obtener y guardar los datos de nuestro cliente
function guardarDatosCliente() {
    let cedula = recuperaraTexto("cedula") // Obtenenos el dato ingresado en caja
    if (cedula.length < 10 || cedula.length > 10 || cedula.length == null) { // Realizamos validaciones sobre los datos ingresados
        mostrarTexto("mensajeCedula", "La cedula debe tener 10 digitos")
        return // Cortamos el flujo de la función
    }
    let nombre = recuperaraTexto("nombre") // Obtenenos el dato ingresado en caja
    if (nombre === null || nombre.trim() === "" || !isNaN(nombre)) { // Realizamos validaciones sobre los datos ingresados, .trim es para quitar los espacios tanto al inicio como al final
        mostrarTexto("mensajeNombre", "Ingrese un nombre correcto")
        return // Cortamos el flujo de la función
    }
    let telefono = recuperaraTexto("telefono") // Obtenenos el dato ingresado en caja
    if (telefono.length < 10 || telefono.length > 10 || telefono === null) { // Realizamos validaciones sobre los datos ingresados
        mostrarTexto("mensajeTelefono", "El numero debe tener 10 digitos")
        return // Cortamos el flujo de la función
    }
    let fecha = recuperaraTexto("fecha") // Obtenenos el dato ingresado en caja
    if (fecha === null) { // Realizamos validaciones sobre los datos ingresados
        mostrarTexto("mensajeFecha", "Campo obligatorio")
        return // Cortamos el flujo de la función
    }
    // Creamos el objeto cliente donde guardaremos los datos obtenidos como parte de sus atributos
    let nuevoCliente = {}
        nuevoCliente.cedula = cedula // Le asignamos los valores obtenidos a los atributos de nuestro objeto
        nuevoCliente.nombre = nombre // Le asignamos los valores obtenidos a los atributos de nuestro objeto
        nuevoCliente.telefono = telefono // Le asignamos los valores obtenidos a los atributos de nuestro objeto
        nuevoCliente.fecha = fecha // Le asignamos los valores obtenidos a los atributos de nuestro objeto
    datosCliente.push(nuevoCliente) // // Agregamos el objeto nuevoCliente al arreglo al arreglo datosCliente
    mostrarTexto("estadoCliente", "Cliente Guardado") // Le asignamos los valores obtenidos a los atributos de nuestro objeto
}

// Funcion la cual me permite guardar los servicios solicitados
function agregarServicio() { 
    let nomServicio = recuperaraTexto("servicio"); //Obtenemos el dato ingresado en caja
    if (nomServicio === null) { // Realizamos una validacion sobre el dato obtenido
        mostrarTexto("mensajeServicio", "Campo obligatorio");
        return; 
    }
    let nomCantidad = recuperarInt("cantidad"); //Obtenemos el dato ingresado en caja
    if (nomCantidad === null || isNaN(nomCantidad)) { // Realizamos una validacion sobre el dato obtenido
        mostrarTexto("mensajeCantidad", "Debe ingresar una cantidad.");
        return;
    }
    let elementoServicio;
    let elementoTabla = document.getElementById("tablaServicios");
    let contenidoTabla = `<tbody id="tablaServicios">`;
    for (let i = 0; i < servicios.length; i++) {
        elementoServicio = servicios[i];
        let total = elementoServicio.costo * nomCantidad; // calculamos el total de cada producto
        // Verificamos si el servicio coinciden con los servicios que se ofrece
        // Si es asi mostramos todos los datos necesarios en la tabla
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

