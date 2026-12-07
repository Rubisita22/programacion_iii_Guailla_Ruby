console.log('Iniciando sistema de recaudo y flota...');
try {
    const lecturaValidador = '{"Saldo": 7000}';
    const datosValidador = JSON.parse(lecturaValidador);
    console.log('Datos de recaudo leídos correctamente:', datosValidador);
} catch (error) {
    console.error('Error al leer los datos del validador:', error);
} finally {
    console.log('Finalizando sistema de recaudo y flota...');
}
console.log('Sistema de recaudo y flota finalizado.');

function calcularCombustibleRestante(combustible: number, consumo: number, reserva: number): number {
    if (consumo > combustible) {
        throw new Error('El consumo no puede ser mayor que el combustible disponible.');
    }
    return combustible - consumo - reserva;
}

try {
    const combustibleRestante = calcularCombustibleRestante(7000, 3000, 1000);
    console.log(`Combustible restante: ${combustibleRestante} kWh`);
} catch (error) {
    console.error('Error al calcular el combustible restante:', error);
}