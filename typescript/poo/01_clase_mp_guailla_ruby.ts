class UnidadTransporte {
    codigo: string;
    combustible: number;

    constructor(codigo: string, combustible: number) {
        this.codigo = codigo;
        this.combustible = combustible;
    }

    despacharRuta(consumo: number, reserva: number): void {
        if (consumo > this.combustible) {
            throw new Error('El consumo no puede ser mayor que el combustible disponible.');
        }
        this.combustible -= consumo + reserva;
        console.log(`${this.codigo} ha salido a ruta. Combustible restante: ${this.combustible} kWh`);
    }
}

const busNorte = new UnidadTransporte('BUS-Norte-01', 7000);
const busSur = new UnidadTransporte('BUS-Sur-02', 5000);
const busCentral = new UnidadTransporte('BUS-Central-03', 6000);

console.log('Código de la unidad:', busNorte.codigo);
console.log('Combustible de la unidad:', busNorte.combustible);

busNorte.despacharRuta(3000, 1000);