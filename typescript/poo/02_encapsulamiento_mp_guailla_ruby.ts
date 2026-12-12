class UnidadBus {
    private combustible: number;
    private capacidadMaxima: number;

    constructor(combustible: number, capacidadMaxima: number) {
        if (
            !Number.isFinite(capacidadMaxima) ||
            capacidadMaxima <= 0 ||
            !Number.isFinite(combustible) ||
            combustible < 0 ||
            combustible > capacidadMaxima
        ) {
            throw new Error('Configuración de combustible inválida');
        }
        this.capacidadMaxima = capacidadMaxima;
        this.combustible = combustible;
    }

    obtenerCombustible(): number {
        return this.combustible;
    }

    recargarCombustible(cantidad: number): void {
        if (!Number.isFinite(cantidad) || cantidad <= 0) {
            throw new Error('La cantidad a recargar debe ser mayor a 0');
        }
        if (this.combustible + cantidad > this.capacidadMaxima) {
            throw new Error('Capacidad máxima superada');
        }
        this.combustible += cantidad;
    }

    consumirCombustible(cantidad: number): void {
        if (!Number.isFinite(cantidad) || cantidad <= 0) {
            throw new Error('La cantidad a consumir debe ser mayor a 0');
        }
        if (cantidad > this.combustible) {
            throw new Error('Combustible insuficiente');
        }
        this.combustible -= cantidad;
    }
}

const busTroncal = new UnidadBus(100, 150);

try {
    busTroncal.recargarCombustible(30);
    busTroncal.consumirCombustible(40);
    console.log(busTroncal.obtenerCombustible());
} catch (error) {
    if (error instanceof Error) {
        console.error('Error:', error.message);
    }
}
