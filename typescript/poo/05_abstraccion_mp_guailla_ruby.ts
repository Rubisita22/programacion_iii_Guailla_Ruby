abstract class ModoTransporte {
    constructor(
        public nombre: string,
        protected capacidad: number,
        protected eficiencia: number
    ) {

    }
    abstract calcularPasajeros(horas: number): number;
    abstract calcularCosto(horas: number): number;

    mostrarInformacion(): void {
        console.log(`Modo de transporte: ${this.nombre}`);
        console.log(`Capacidad: ${this.capacidad}`);
        console.log(`Eficiencia: ${this.eficiencia}`);
    }
}

class MetroUrbano extends ModoTransporte {
    override calcularPasajeros(horas: number): number {
        return horas * 500;
    }
    override calcularCosto(horas: number): number {
        return horas * 100;
    }
}

class BusElectrico extends ModoTransporte {
    override calcularPasajeros(horas: number): number {
        return horas * 200;
    }
    override calcularCosto(horas: number): number {
        return horas * 50;
    }
}

const metro = new MetroUrbano("Metro de Quito", 12000, 90);
const electrico = new BusElectrico("Bus Eléctrico", 5000, 75);
console.log(metro.calcularPasajeros(50));
console.log(metro.calcularCosto(55));
metro.mostrarInformacion();
console.log(electrico.calcularPasajeros(50));
console.log(electrico.calcularCosto(55));
electrico.mostrarInformacion();

const trolebus = new BusElectrico("Trolebús Quito", 5000, 33);
console.log(trolebus.calcularPasajeros(50));
console.log(trolebus.calcularCosto(55));
trolebus.mostrarInformacion();
