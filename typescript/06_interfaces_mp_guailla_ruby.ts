type PerfilConductor = {
  nombre: string;
  anosServicio: number;
  correo: string;
  habilitado: boolean;
};

const conductor1: PerfilConductor = {
  nombre: "Juan",
  anosServicio: 30,
  correo: "juan@transporte.ec",
  habilitado: true
};

console.log(`Conductor 1: ${conductor1.nombre}, ${conductor1.anosServicio} años, Correo: ${conductor1.correo}, Habilitado: ${conductor1.habilitado}`);

interface RutaBus {
  id: number;
  nombre: string;
  tarifa: number;
  activa: boolean;
}

const ruta1: RutaBus = {
  id: 1,
  nombre: "Corredor Central",
  tarifa: 0.35,
  activa: true
};
console.log(`Ruta 1: ${ruta1.nombre}, Tarifa: ${ruta1.tarifa}, Activa: ${ruta1.activa}`);

const ruta2: RutaBus = {
  id: 2,
  nombre: "Alimentador Norte",
  tarifa: 0.25,
  activa: false
};
console.log(`Ruta 2: ${ruta2.nombre}, Tarifa: ${ruta2.tarifa}, Activa: ${ruta2.activa}`);

const rutas: Array<RutaBus> = [ruta1, ruta2];
console.log("Lista de rutas:");
rutas.forEach((ruta) => {
  console.log(`ID: ${ruta.id}, Nombre: ${ruta.nombre}, Tarifa: ${ruta.tarifa}, Activa: ${ruta.activa}`);
});