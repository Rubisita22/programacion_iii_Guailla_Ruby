const  lecturaRadar : number[] = [450, -1, 780, 300, 600, -1, 900, 1200];

let objetivosValidos: number = 0;
let objetivosEnAlcance: number = 0;
let lecturasInvalidas: number = 0;

for (const distancia of lecturaRadar) {
  if (distancia < 0) {
    lecturasInvalidas++;
    console.log(`Lectura inválida detectada: ${distancia}`);
    
  } else if (distancia <= 1000) {
    objetivosEnAlcance++;
  } else {
    objetivosValidos++;
  }
}

console.log(`Objetivos válidos: ${objetivosValidos}`);
console.log(`Objetivos en alcance: ${objetivosEnAlcance}`);
console.log(`Lecturas inválidas: ${lecturasInvalidas}`);