const boton = document.getElementById("verMensaje");
const volver = document.getElementById("volver");

const inicio = document.getElementById("inicio");
const mensaje = document.getElementById("mensaje");

boton.addEventListener("click", () => {

inicio.classList.add("oculto");
mensaje.classList.remove("oculto");

});

volver.addEventListener("click", () => {

mensaje.classList.add("oculto");
inicio.classList.remove("oculto");

});