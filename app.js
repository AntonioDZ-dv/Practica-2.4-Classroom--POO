class Producto {
constructor(nombre, cantidad, precio, imagen) {
this.nombre = nombre;
this.cantidad = cantidad;
this.precio = precio;
this.imagen = imagen;
}

get subtotal() {
return this.cantidad * this.precio;
}

set cambiarCantidad(nuevaCantidad) {
this.cantidad = nuevaCantidad;
}

set cambiarPrecio(nuevoPrecio) {
this.precio = nuevoPrecio;
}

set cambiarImagen(nuevaImagen) {
this.imagen = nuevaImagen;
}
}

// INVENTARIO
let productos = JSON.parse(localStorage.getItem("productos")) || [];

// CARRITO
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

// GUARDAR INVENTARIO
function guardar() {
localStorage.setItem("productos", JSON.stringify(productos));
}

// GUARDAR CARRITO
function guardarCarrito() {
localStorage.setItem("carrito", JSON.stringify(carrito));
}

// AGREGAR PRODUCTO
function agregarProducto() {
let p = new Producto(
document.getElementById("nombre").value,
parseInt(document.getElementById("cantidad").value),
parseFloat(document.getElementById("precio").value),
document.getElementById("imagen").value
);

productos.push(p);
guardar();
mostrar();
}

// MOSTRAR INVENTARIO
function mostrar() {
let lista = document.getElementById("lista");
lista.innerHTML = "";

productos.forEach((p, i) => {

if (p.cantidad > 0) {

lista.innerHTML += `
<li>
${p.nombre} - Stock: ${p.cantidad} - Precio: $${p.precio}
<br>
<img src="${p.imagen}" width="60">
<br>
<input type="number" id="cant-${i}" placeholder="Cantidad">
<button onclick="agregarAlCarrito(${i})">Agregar al carrito</button>
</li>
`;
}

});
}

// AGREGAR AL CARRITO
function agregarAlCarrito(index) {
let cantidad = parseInt(document.getElementById(`cant-${index}`).value);
let producto = productos[index];

if (!cantidad || cantidad <= 0) {
alert("Cantidad inválida");
return;
}

if (cantidad > producto.cantidad) {
alert("No hay suficiente stock");
return;
}

let existente = carrito.find(p => p.index === index);

if (existente) {
existente.cantidad += cantidad;
} else {
carrito.push({
index: index,
nombre: producto.nombre,
cantidad: cantidad,
precio: producto.precio
});
}

guardarCarrito();
mostrarCarrito();
}

// MOSTRAR CARRITO
function mostrarCarrito() {
let lista = document.getElementById("carrito");
let total = 0;

lista.innerHTML = "";

carrito.forEach((p) => {
let subtotal = p.cantidad * p.precio;
total += subtotal;

lista.innerHTML += `
<li>
${p.nombre} - ${p.cantidad} x $${p.precio} = $${subtotal}
</li>
`;
});

document.getElementById("total").textContent = total;
}

// VENDER
function vender() {

if (carrito.length === 0) {
alert("Carrito vacío");
return;
}

// VALIDAR STOCK
for (let c of carrito) {
let prod = productos[c.index];

if (!prod || c.cantidad > prod.cantidad) {
alert(`Stock insuficiente para ${c.nombre}`);
return;
}
}

// DESCONTAR INVENTARIO
carrito.forEach(c => {
let prod = productos[c.index];
prod.cantidad -= c.cantidad;
});

guardar();

// GENERAR TICKET
generarTicket();

// LIMPIAR CARRITO
carrito = [];
guardarCarrito();
mostrarCarrito();
mostrar();
}

// TICKET
function generarTicket() {
let total = 0;

let contenido = `
<h2>Ticket de Venta</h2>
<hr>
`;

carrito.forEach(p => {
let subtotal = p.cantidad * p.precio;
total += subtotal;

contenido += `
<p>${p.nombre} - ${p.cantidad} x $${p.precio} = $${subtotal}</p>
`;
});

contenido += `
<hr>
<h3>Total: $${total}</h3>
`;

let ventana = window.open("", "", "width=300,height=500");
ventana.document.write(contenido);
ventana.document.close();
ventana.print();
}

// BORRAR INVENTARIO
function borrarInventario() {
if (confirm("¿Seguro que quieres borrar TODO el inventario?")) {
productos = [];
guardar();
mostrar();
}
}

// VACIAR CARRITO
function vaciarCarrito() {
if (confirm("¿Vaciar el carrito?")) {
carrito = [];
guardarCarrito();
mostrarCarrito();
}
}

// IMPRIMIR INVENTARIO
function imprimir() {
window.print();
}

// INICIALIZAR
mostrar();
mostrarCarrito();