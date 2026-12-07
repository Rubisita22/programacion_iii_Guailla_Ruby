type UbicacionGPS = [number, number];
const paradaBus: UbicacionGPS = [10, 20];
console.log(`Parada de bus: (${paradaBus[0]}, ${paradaBus[1]})`);

const estacionDestino: UbicacionGPS = [30, 40];
console.log(`Estación de destino: (${estacionDestino[0]}, ${estacionDestino[1]})`);

// Accediendo a elementos de la tupla
console.log("Latitud:", paradaBus[0]);
console.log("Longitud:", paradaBus[1]);

// Modificando elementos de la tupla
paradaBus[0] = 15;
paradaBus[1] = 25;
console.log("Parada de bus modificada:", paradaBus);

// Longitud de la tupla
console.log("Longitud de la tupla:", paradaBus.length);

type CodigoEstadoRuta = [number, number, number];
const estadoSemaforo: CodigoEstadoRuta = [255, 0, 0];
console.log("Código de estado de ruta:", estadoSemaforo);

// Accediendo a elementos de la tupla
console.log("Zona 1:", estadoSemaforo[0]);
console.log("Zona 2:", estadoSemaforo[1]);
console.log("Zona 3:", estadoSemaforo[2]);

const datoUnidad: [string, number] = ["Pasajeros", 30];
console.log("Tupla datoUnidad:", datoUnidad);

// Accediendo a elementos de la tupla
console.log("Indicador:", datoUnidad[0]);
console.log("Cantidad:", datoUnidad[1]);

// Modificando elementos de la tupla
datoUnidad[0] = "Frecuencia (min)";
datoUnidad[1] = 180;
console.log("Tupla datoUnidad modificada:", datoUnidad);

const pasajerosTotales: number = 10;
const busesActivos: number = 20;
const promedioOcupacion: [number, string] = busesActivos === 0
  ? [0, "Error: Sin buses activos"]
  : [pasajerosTotales / busesActivos, "Exitoso"];
const [promedio, estadoCalculo] = promedioOcupacion;
if (estadoCalculo === "Exitoso") {
  console.log("Promedio de pasajeros por bus:", promedio);
}
console.log("Promedio de pasajeros por bus:", promedio, "Estado:", estadoCalculo);