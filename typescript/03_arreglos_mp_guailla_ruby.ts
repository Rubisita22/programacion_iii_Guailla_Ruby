const codigosRuta: number[] = [101, 102, 103, 104, 105];
console.log("Arreglo de códigos de ruta:", codigosRuta);

const nombresRutas: Array<string> = ["Norte", "Sur", "Central"];
console.log("Arreglo de nombres de rutas:", nombresRutas);

const estadosUnidades: boolean[] = [true, false, true];
console.log("Arreglo de estados de unidades:", estadosUnidades);

// Accediendo a elementos del arreglo
console.log("Primer código de ruta:", codigosRuta[0]);
console.log("Segunda ruta:", nombresRutas[1]);
console.log("Tercer estado de unidad:", estadosUnidades[2]);

// Modificando elementos del arreglo
codigosRuta[2] = 203;
console.log("Arreglo de códigos de ruta modificado:", codigosRuta);

// Incluir elementos en el arreglo
nombresRutas.push("Valle");
console.log("Arreglo de nombres de rutas modificado:", nombresRutas);

// Eliminando elementos del arreglo
estadosUnidades.pop();
console.log("Arreglo de estados de unidades modificado:", estadosUnidades);

// Longitud del arreglo
console.log("Longitud del arreglo de códigos de ruta:", codigosRuta.length);
console.log("Longitud del arreglo de nombres de rutas:", nombresRutas.length);
console.log("Longitud del arreglo de estados de unidades:", estadosUnidades.length);

type UnidadTransporte = {
  id: number;
  codigo: string;
  tarifa: number;
  operativa: boolean;
};

const unidad1: UnidadTransporte = { id: 1, codigo: "BUS-01", tarifa: 0.35, operativa: true };
console.log("Unidad 1:", unidad1);

const unidad2: UnidadTransporte = { id: 2, codigo: "BUS-02", tarifa: 0.35, operativa: false };
console.log("Unidad 2:", unidad2);

const unidad3: UnidadTransporte = { id: 3, codigo: "BUS-03", tarifa: 0.50, operativa: true };
console.log("Unidad 3:", unidad3);

const flotaUnidades: UnidadTransporte[] = [unidad1, unidad2, unidad3];
console.log("Arreglo de unidades:", flotaUnidades);

const catalogoRutas: Array<UnidadTransporte> = [
  { id: 1, codigo: "R-10", tarifa: 0.35, operativa: true },
  { id: 2, codigo: "R-20", tarifa: 0.35, operativa: false },
  { id: 3, codigo: "R-30", tarifa: 0.50, operativa: true },
];

console.log("Catálogo de rutas y unidades:", catalogoRutas);

if (catalogoRutas.length > 0) {
  console.log("Primera unidad del catálogo:", catalogoRutas[0]);
  console.log("Segunda unidad del catálogo:", catalogoRutas[1]);
  console.log("Tercera unidad del catálogo:", catalogoRutas[2]);
} else {
  console.log("El catálogo de unidades está vacío.");
}

// Filtrando unidades operativas
const unidadesOperativas: UnidadTransporte[] = catalogoRutas.filter(unidad => unidad.operativa);
console.log("Unidades operativas:", unidadesOperativas);

// Mapeando códigos de rutas
const codigosRutasCatalogo: string[] = catalogoRutas.map(unidad => unidad.codigo);
console.log("Códigos de rutas:", codigosRutasCatalogo);