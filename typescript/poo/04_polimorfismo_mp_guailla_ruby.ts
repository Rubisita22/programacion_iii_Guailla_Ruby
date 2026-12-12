class VehiculoTransporte {
    constructor(
        public codigo: string,
        protected combustible: number
    ) {}

    obtenerCombustible(): number {
        return this.combustible;
    }

    recargar(cantidad: number = 20): void {
        if (!Number.isFinite(cantidad) || cantidad <= 0) {
            throw new Error("Recarga inválida");
        }
        this.combustible += cantidad;
    }

    consumir(cantidad: number): void {
        if (!Number.isFinite(cantidad) || cantidad <= 0) {
            throw new Error("Consumo inválido");
        }
        this.combustible -= cantidad;
    }

    despachar(): number {
        this.consumir(5);
        return 10;
    }
}

class BusArticulado extends VehiculoTransporte {
    constructor(combustible: number) {
        super("BUS-ARTICULADO", combustible);
    }

    recorrerTroncal(): number {
        const consumo = 32;
        this.consumir(consumo);
        return 160;
    }

    recorrerCorredor(): number {
        this.consumir(10);
        return 45;
    }

    override despachar(): number {
        this.consumir(40);
        return 160;
    }
}

class BusAlimentador extends VehiculoTransporte {
    constructor(combustible: number) {
        super("BUS-ALIMENTADOR", combustible);
    }

    recorrerBarrio(): number {
        this.consumir(15);
        return 85;
    }

    override despachar(): number {
        this.consumir(30);
        return 50;
    }
}

const articulado = new BusArticulado(150);
const alimentador = new BusAlimentador(80);

console.log(articulado.despachar());
console.log(alimentador.despachar());
