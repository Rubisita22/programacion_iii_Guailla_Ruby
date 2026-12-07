const frecuenciaRuta: number = 80;
const capacidadBus: number = 60;
const demandaPasajeros: number = 70;

const indiceCongestion: number = frecuenciaRuta + capacidadBus + demandaPasajeros;

let clasificacionRuta: "Baja" | "Media" | "Alta" | "Crítica";

if (indiceCongestion < 100) {
    clasificacionRuta = "Baja";
} else if (indiceCongestion >= 100 && indiceCongestion < 200) {
    clasificacionRuta = "Media";
} else if (indiceCongestion >= 200 && indiceCongestion < 300) {
    clasificacionRuta = "Alta";
} else {
    clasificacionRuta = "Crítica";
}

console.log(`Índice de congestión: ${indiceCongestion}, Clasificación: ${clasificacionRuta}`);

const combustibleTanque: number = 7000;
const consumoJornada: number = 3000;
const reservaMinima: number = 1000;

const estadoOperacion: string = combustibleTanque - consumoJornada >= reservaMinima
    ? "Operación segura"
    : "Operación en riesgo";
console.log(`Estado de la operación: ${estadoOperacion}`);

const lecturaPasajerosGPS: number | null = null;

const estimacionManual: number = 1500;

const pasajerosEstimados: number = lecturaPasajerosGPS ?? estimacionManual;
console.log(`Pasajeros estimados: ${pasajerosEstimados}`);