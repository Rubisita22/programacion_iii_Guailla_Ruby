let lecturaGPS: any = "8500"
lecturaGPS = 8500
lecturaGPS = true
lecturaGPS = null

let lecturaPasajeros: any = "8500"
lecturaPasajeros = 8500
let recargaSaldo: number = 1500
const saldoTotal = lecturaPasajeros + recargaSaldo
console.log(`Saldo total: ${saldoTotal}`) // Saldo total: 10000
lecturaPasajeros = "8500"
const saldoTotal2 = lecturaPasajeros + recargaSaldo
console.log(`Saldo total 2: ${saldoTotal2}`) // Saldo total 2: 85001500

const lecturaValidacion: unknown = "8500"
if (typeof lecturaValidacion === "string") {
    const saldoTotal3 = parseInt(lecturaValidacion) + recargaSaldo
    console.log(`Saldo total 3: ${saldoTotal3}`) // Saldo total 3: 10000
} else {
    console.log("La lectura del validador no es un string válido")
}

function alertaFallaFlota(mensaje: string): never {
    throw new Error(mensaje)
}

const ocupacionBus: number = 120
const capacidadMaxima: number = 100
if (ocupacionBus > capacidadMaxima) {
    try {
        alertaFallaFlota("¡Alerta! La ocupación de la unidad ha superado la capacidad máxima")
    } catch (error) {
        console.error("Alerta controlada:", (error as Error).message)
    }
}

console.log("El sistema de control de transporte público está funcionando correctamente")