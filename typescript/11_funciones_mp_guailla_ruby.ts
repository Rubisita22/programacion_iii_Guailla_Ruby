function calcularConsumoCombustible(consumoHora: number, horasOperacion: number): number {
  return consumoHora * horasOperacion;
}

const consumoMotorBus: number = 150;
const horasTurno: number = 2;
const consumoTotalCombustible: number = calcularConsumoCombustible(consumoMotorBus, horasTurno);

console.log(`El consumo es: ${consumoTotalCombustible} kWh`);

function calcularPotenciaEfectivaBus(potenciaNominal: number, eficiencia: number, perdidas: number): number {
  return potenciaNominal * eficiencia - perdidas;
}

const potenciaNominalBus: number = 200;
const eficienciaMotor: number = 0.85;
const perdidasSistema: number = 10;

const potenciaEfectivaBus: number = calcularPotenciaEfectivaBus(potenciaNominalBus, eficienciaMotor, perdidasSistema);
console.log(`La potencia efectiva es: ${potenciaEfectivaBus} kW`);

function puedeSalirARuta(
  combustible: number,
  consumo: number,
  reserva: number,
  demandaPasajeros: number,
  factorRuta: number
): boolean {
  const combustibleDisponible: number = combustible - consumo - reserva;
  const combustibleRequerido: number = demandaPasajeros * factorRuta;

  return combustibleDisponible >= combustibleRequerido;
}

const salidaAutorizada: boolean = puedeSalirARuta(100, 20, 10, 30, 1.5);
console.log(`¿Puede salir a ruta? ${salidaAutorizada ? 'Sí' : 'No'}`);

function calcularBalanceOperativo(
  ingresos: number,
  costos: number,
  horas: number
): {
  balancePorHora: number;
  balanceTotal: number;
  superavit: boolean;
  observaciones: string;
} {
  const balancePorHora: number = ingresos - costos;
  const balanceTotal: number = balancePorHora * horas;
  const superavit: boolean = ingresos > costos;
  return {
    balancePorHora,
    balanceTotal,
    superavit,
    observaciones: superavit ? 'Ingresos exceden los costos' : 'Costos exceden los ingresos'
  };
}

const balanceOperativo = calcularBalanceOperativo(500, 300, 5);
console.log(balanceOperativo);
console.log(`Balance por hora: ${balanceOperativo.balancePorHora}`);
console.log(`Balance total: ${balanceOperativo.balanceTotal}`);
console.log(`¿Ingresos superiores a los costos? ${balanceOperativo.superavit ? 'Sí' : 'No'}`);

interface EstadoUnidadRuta {
  combustible: number;
  consumo: number;
  reserva: number;
  ocupacion: number;
  factorRuta: number;
}

function evaluarEstadoUnidadRuta(estado: EstadoUnidadRuta): string {
  const { combustible, consumo, reserva, ocupacion, factorRuta } = estado;
  const puedeDespachar = combustible - consumo >= reserva && ocupacion <= 100 * factorRuta;

  if (puedeDespachar) {
    return 'La unidad está en condiciones de operar en ruta.';
  } else {
    return 'La unidad no está en condiciones de operar en ruta.';
  }
}

const estadoActualUnidad: EstadoUnidadRuta = {
  combustible: 120,
  consumo: 30,
  reserva: 20,
  ocupacion: 80,
  factorRuta: 1.2
};

const resultadoEvaluacionRuta: string = evaluarEstadoUnidadRuta(estadoActualUnidad);
console.log(resultadoEvaluacionRuta);

const mensajeEstadoRuta = evaluarEstadoUnidadRuta(estadoActualUnidad);
console.log(mensajeEstadoRuta);

let combustibleUnidad: number = 7000; // en kWh
let energiaDepositoCentral: number = 5000; // en kWh
const capacidadMaximaTanque: number = 10000; // en kWh
const reservaDepositoCentral: number = 1000; // en kWh

function recargarUnidadTransporte(cantidadSolicitada: number): void {
  if (!Number.isInteger(cantidadSolicitada) || cantidadSolicitada <= 0) {
    console.log("Cantidad solicitada inválida. Debe ser un número entero positivo.");
    return;
  } else {
    const espacioDisponible: number = capacidadMaximaTanque - combustibleUnidad;
    if (cantidadSolicitada > espacioDisponible) {
      console.log(`No se puede recargar. Solo hay espacio para ${espacioDisponible} kWh.`);
      return;
    } else if (energiaDepositoCentral - cantidadSolicitada < reservaDepositoCentral) {
      console.log(`No se puede recargar. El depósito central necesita mantener una reserva de ${reservaDepositoCentral} kWh.`);
      return;
    } else {
      combustibleUnidad += cantidadSolicitada;
      energiaDepositoCentral -= cantidadSolicitada;
      console.log(`Recarga exitosa. Energía de la unidad: ${combustibleUnidad} kWh, Energía del depósito central: ${energiaDepositoCentral} kWh.`);
    }
  }
  console.log(`Energía de la unidad: ${combustibleUnidad} kWh`);
}

recargarUnidadTransporte(2000); // Intento de recarga válido
recargarUnidadTransporte(4000); // Intento de recarga que excede la capacidad

console.table({ combustibleUnidad, energiaDepositoCentral });

function calcularPotenciaTraccion(potenciaBase: number, eficiencia: number, turbo?: number): number {
  let potenciaFinal: number = potenciaBase * eficiencia;
  if (turbo) {
    potenciaFinal *= turbo;
  }
  return potenciaFinal;
}

const potenciaBaseBus: number = 200;
const eficienciaBus: number = 0.85;
const potenciaConTurbo: number = calcularPotenciaTraccion(potenciaBaseBus, eficienciaBus, 1.2);
console.log(`Potencia con turbo: ${potenciaConTurbo} kW`);
const potenciaSinTurbo: number = calcularPotenciaTraccion(potenciaBaseBus, eficienciaBus);
console.log(`Potencia sin turbo: ${potenciaSinTurbo} kW`);

function calcularDistanciaRecorrido(
  energia: number,
  velocidad: number,
  consumoMinuto: number = 200,
  reserva: number = 2500
): number {
  const energiaUtilizable: number = Math.max(0, energia - reserva);
  const minutosRecorrido: number = energiaUtilizable / consumoMinuto;
  const horasRecorrido: number = minutosRecorrido / 60;
  return velocidad * horasRecorrido;
}

const energiaDisponibleBus: number = 7000;
const velocidadPromedio: number = 300; // en km/h
const distanciaMaxima: number = calcularDistanciaRecorrido(energiaDisponibleBus, velocidadPromedio);
console.log(`Distancia máxima de recorrido: ${distanciaMaxima.toFixed(2)} km`);
const distanciaMaximaPersonalizada: number = calcularDistanciaRecorrido(energiaDisponibleBus, velocidadPromedio, 250, 2000);
console.log(`Distancia máxima de recorrido con parámetros personalizados: ${distanciaMaximaPersonalizada.toFixed(2)} km`);