const hoy = new Date();
const anioActual = hoy.getFullYear();
let navidad = new Date(anioActual, 11, 25);

if (hoy > navidad) {
  navidad = new Date(anioActual + 1, 11, 25);
}

const unDiaMs = 1000 * 60 * 60 * 24;
const diferenciaMs = navidad - hoy;
const diasFaltan = Math.ceil(diferenciaMs / unDiaMs);

const contador = document.getElementById("contador");
contador.textContent = `Faltan ${diasFaltan} días para Navidad `;
