"use strict";
const recargaTarjeta = "8500";
const recargaExtra = 1500;
// CONVERSION DE STRING A NUMERO USANDO PARSEINT
const saldoTotal = parseInt(recargaTarjeta) + recargaExtra;
console.log("Saldo total: " + saldoTotal);
// OTRA FORMA DE CONVERTIR STRING A NUMERO USANDO EL OPERADOR UNARIO +
const saldoTotal2 = +recargaTarjeta + recargaExtra;
console.log("Saldo total 2: " + saldoTotal2);
// CONVERSION DE STRING A NUMERO USANDO Number()
const saldoTotal3 = Number(recargaTarjeta) + recargaExtra;
console.log("Saldo total 3: " + saldoTotal3);
// CONVERSION DE NUMERO A STRING
const saldoTotalString = saldoTotal.toString();
console.log("Saldo total como string: " + saldoTotalString);
const tarifaDecimalTexto = "255,7";
const tarifaTotalFloat = parseFloat(tarifaDecimalTexto) + recargaExtra;
console.log("Tarifa total como float: " + tarifaTotalFloat);
