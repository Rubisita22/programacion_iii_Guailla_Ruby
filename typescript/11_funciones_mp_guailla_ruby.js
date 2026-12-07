"use strict";
function calcularConsumoCombustible(consumoHora, horasOperacion) {
    return consumoHora * horasOperacion;
}
const consumoMotorBus = 150;
const horasTurno = 2;
const consumoTotalCombustible = calcularConsumoCombustible(consumoMotorBus, horasTurno);
console.log(`El consumo es: ${consumoTotalCombustible} kWh`);
function calcularPotenciaEfectivaBus(potenciaNominal, eficiencia, perdidas) {
    return potenciaNominal * eficiencia - perdidas;
}
const potenciaNominalBus = 200;
const eficienciaMotor = 0.85;
const perdidasSistema = 10;
const potenciaEfectivaBus = calcularPotenciaEfectivaBus(potenciaNominalBus, eficienciaMotor, perdidasSistema);
console.log(`La potencia efectiva es: ${potenciaEfectivaBus} kW`);
function puedeSalirARuta(combustible, consumo, reserva, demandaPasajeros, factorRuta) {
    const combustibleDisponible = combustible - consumo - reserva;
    const combustibleRequerido = demandaPasajeros * factorRuta;
    return combustibleDisponible >= combustibleRequerido;
}
const salidaAutorizada = puedeSalirARuta(100, 20, 10, 30, 1.5);
console.log(`¿Puede salir a ruta? ${salidaAutorizada ? 'Sí' : 'No'}`);
function calcularBalanceOperativo(ingresos, costos, horas) {
    const balancePorHora = ingresos - costos;
    const balanceTotal = balancePorHora * horas;
    const superavit = ingresos > costos;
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
function evaluarEstadoUnidadRuta(estado) {
    const { combustible, consumo, reserva, ocupacion, factorRuta } = estado;
    const puedeDespachar = combustible - consumo >= reserva && ocupacion <= 100 * factorRuta;
    if (puedeDespachar) {
        return 'La unidad está en condiciones de operar en ruta.';
    }
    else {
        return 'La unidad no está en condiciones de operar en ruta.';
    }
}
const estadoActualUnidad = {
    combustible: 120,
    consumo: 30,
    reserva: 20,
    ocupacion: 80,
    factorRuta: 1.2
};
const resultadoEvaluacionRuta = evaluarEstadoUnidadRuta(estadoActualUnidad);
console.log(resultadoEvaluacionRuta);
const mensajeEstadoRuta = evaluarEstadoUnidadRuta(estadoActualUnidad);
console.log(mensajeEstadoRuta);
let combustibleUnidad = 7000; // en kWh
let energiaDepositoCentral = 5000; // en kWh
const capacidadMaximaTanque = 10000; // en kWh
const reservaDepositoCentral = 1000; // en kWh
function recargarUnidadTransporte(cantidadSolicitada) {
    if (!Number.isInteger(cantidadSolicitada) || cantidadSolicitada <= 0) {
        console.log("Cantidad solicitada inválida. Debe ser un número entero positivo.");
        return;
    }
    else {
        const espacioDisponible = capacidadMaximaTanque - combustibleUnidad;
        if (cantidadSolicitada > espacioDisponible) {
            console.log(`No se puede recargar. Solo hay espacio para ${espacioDisponible} kWh.`);
            return;
        }
        else if (energiaDepositoCentral - cantidadSolicitada < reservaDepositoCentral) {
            console.log(`No se puede recargar. El depósito central necesita mantener una reserva de ${reservaDepositoCentral} kWh.`);
            return;
        }
        else {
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
function calcularPotenciaTraccion(potenciaBase, eficiencia, turbo) {
    let potenciaFinal = potenciaBase * eficiencia;
    if (turbo) {
        potenciaFinal *= turbo;
    }
    return potenciaFinal;
}
const potenciaBaseBus = 200;
const eficienciaBus = 0.85;
const potenciaConTurbo = calcularPotenciaTraccion(potenciaBaseBus, eficienciaBus, 1.2);
console.log(`Potencia con turbo: ${potenciaConTurbo} kW`);
const potenciaSinTurbo = calcularPotenciaTraccion(potenciaBaseBus, eficienciaBus);
console.log(`Potencia sin turbo: ${potenciaSinTurbo} kW`);
function calcularDistanciaRecorrido(energia, velocidad, consumoMinuto = 200, reserva = 2500) {
    const energiaUtilizable = Math.max(0, energia - reserva);
    const minutosRecorrido = energiaUtilizable / consumoMinuto;
    const horasRecorrido = minutosRecorrido / 60;
    return velocidad * horasRecorrido;
}
const energiaDisponibleBus = 7000;
const velocidadPromedio = 300; // en km/h
const distanciaMaxima = calcularDistanciaRecorrido(energiaDisponibleBus, velocidadPromedio);
console.log(`Distancia máxima de recorrido: ${distanciaMaxima.toFixed(2)} km`);
const distanciaMaximaPersonalizada = calcularDistanciaRecorrido(energiaDisponibleBus, velocidadPromedio, 250, 2000);
console.log(`Distancia máxima de recorrido con parámetros personalizados: ${distanciaMaximaPersonalizada.toFixed(2)} km`);
