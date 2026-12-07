console.log("Enumeraciones en TypeScript - Transporte Público");
enum ColorLinea {
  Rojo = "Línea Roja",
  Verde = "Línea Verde Express",
  Azul = "Línea Azul",
}

const colorLineaSeleccionada: ColorLinea = ColorLinea.Verde;
console.log(`Color de línea seleccionado: ${colorLineaSeleccionada}`);

enum EstadoUnidad {
  EnRuta = 1,
  EnTaller,
  EnEspera,
}

const estadoActualUnidad: EstadoUnidad = EstadoUnidad.EnRuta;
console.log(`Estado actual de la unidad: ${estadoActualUnidad}`);

console.log("Uniones en TypeScript");
type CodigoUnidad = number | string;

const codigoUnidad1: CodigoUnidad = 123;
console.log(`Código de unidad 1: ${codigoUnidad1}`);

const codigoUnidad2: CodigoUnidad = "BUS-123";
console.log(`Código de unidad 2: ${codigoUnidad2}`);

type ResultadoDespacho = "Éxitoso" | "Error";

const resultadoDespacho1: ResultadoDespacho = "Éxitoso";
console.log(`Resultado de despacho 1: ${resultadoDespacho1}`);

console.log("Uniones de literal types en TypeScript");
type SentidoRuta = "Norte" | "Sur" | "Este" | "Oeste";

const sentidoRuta1: SentidoRuta = "Norte";
console.log(`Sentido de ruta 1: ${sentidoRuta1}`);

const sentidoRuta2: SentidoRuta = "Este";
console.log(`Sentido de ruta 2: ${sentidoRuta2}`);

type FrecuenciaMinutos = 1 | 2 | 3 | 4 | 5 | 6;
const frecuenciaActual: FrecuenciaMinutos = 4;
console.log(`Frecuencia actual (minutos): ${frecuenciaActual}`);