const listaProductos = document.getElementById("lista-productos");
const tablaProductos = document.getElementById("tablaProductos");
let productos = [];
fetch("data/productos.json")
.then(respuesta => respuesta.json())
.then(datos => {
    
    productos = datos;

    mostrarProductos();
    mostrarTabla();

});

function mostrarProductos(){

    listaProductos.innerHTML = "";

    productos.forEach(producto => {

        listaProductos.innerHTML += `
            <div class="caja">
                <h3>${producto.nombre}</h3>
                <p>${producto.descripcion}</p>
                <p><strong>Precio:</strong> ${producto.precio} XAF</p>
                <p><strong>Stock:</strong> ${producto.stock}</p>
            </div>
        `;
    });
}

function mostrarTabla(){

    tablaProductos.innerHTML = "";

    productos.forEach((producto, indice) => {

        tablaProductos.innerHTML += `
            <tr>
                <td>${producto.nombre}</td>
                <td>${producto.precio}</td>
                <td>${producto.stock}</td>

                <td>
                    <button onclick="eliminarProducto(${indice})">
                        Eliminar
                    </button>
                </td>
            </tr>
        `;
    });
}

document
.getElementById("btnAgregar")
.addEventListener("click", ()=>{

    const nombre =
    document.getElementById("nuevoNombre").value;

    const precio =
    document.getElementById("nuevoPrecio").value;

    const stock =
    document.getElementById("nuevoStock").value;

    if(nombre === "") return;

    productos.push({
        nombre,
        precio,
        stock,
        descripcion:"Producto agregado por el administrador."
    });

    mostrarProductos();
    mostrarTabla();

});

function eliminarProducto(indice){

    productos.splice(indice,1);

    mostrarProductos();
    mostrarTabla();

}

document
.getElementById("formPaciente")
.addEventListener("submit", function(e){

    e.preventDefault();

    const paciente = {
        nombre:
        document.getElementById("nombre").value,

        edad:
        document.getElementById("edad").value,

        sexo:
        document.getElementById("sexo").value,

        telefono:
        document.getElementById("telefono").value,

        correo:
        document.getElementById("correo").value,

        motivo:
        document.getElementById("motivo").value
    };

    console.log(paciente);

    document.getElementById("mensaje").innerHTML =
    "Consulta registrada correctamente.";

    this.reset();

});