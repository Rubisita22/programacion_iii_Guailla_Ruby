const lecturasGPS: number[] = [450, -1, 780, 300, 600, -1, 900, 1200];

let rutasLargoRecorrido: number = 0;
let paradasCercanas: number = 0;
let lecturasInvalidas: number = 0;

for (const distanciaMetros of lecturasGPS) {
  if (distanciaMetros < 0) {
    lecturasInvalidas++;
    console.log(`Lectura GPS inválida detectada: ${distanciaMetros}`);
  } else if (distanciaMetros <= 1000) {
    paradasCercanas++;
  } else {
    rutasLargoRecorrido++;
  }
}

console.log(`Rutas de largo recorrido: ${rutasLargoRecorrido}`);
console.log(`Paradas cercanas: ${paradasCercanas}`);
console.log(`Lecturas inválidas: ${lecturasInvalidas}`);