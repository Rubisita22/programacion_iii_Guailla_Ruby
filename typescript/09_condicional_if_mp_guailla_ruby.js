"use strict";
const frecuenciaRuta = 80;
const capacidadBus = 60;
const demandaPasajeros = 70;
const indiceCongestion = frecuenciaRuta + capacidadBus + demandaPasajeros;
let clasificacionRuta;
if (indiceCongestion < 100) {
    clasificacionRuta = "Baja";
}
else if (indiceCongestion >= 100 && indiceCongestion < 200) {
    clasificacionRuta = "Media";
}
else if (indiceCongestion >= 200 && indiceCongestion < 300) {
    clasificacionRuta = "Alta";
}
else {
    clasificacionRuta = "Crítica";
}
console.log(`Índice de congestión: ${indiceCongestion}, Clasificación: ${clasificacionRuta}`);
const combustibleTanque = 7000;
const consumoJornada = 3000;
const reservaMinima = 1000;
const estadoOperacion = combustibleTanque - consumoJornada >= reservaMinima
    ? "Operación segura"
    : "Operación en riesgo";
console.log(`Estado de la operación: ${estadoOperacion}`);
const lecturaPasajerosGPS = null;
const estimacionManual = 1500;
const pasajerosEstimados = lecturaPasajerosGPS ?? estimacionManual;
console.log(`Pasajeros estimados: ${pasajerosEstimados}`);
