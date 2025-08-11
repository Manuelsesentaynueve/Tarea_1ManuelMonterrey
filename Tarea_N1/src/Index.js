const minimist = require("minimist");
const args = minimist(process.argv.slice(2));


//aqui voy a chambear en lo que va a ingresar el usuario
const peso = parseFloat(args.peso); 
const distancia = parseFloat(args.distancia);

//este es el costo base
let costobase = 50; //50 bolitas fijas 
let recargopeso = 0;
let recargoDistancia = 0;

//este es para calcular el recargo por el peso
if(peso >5 ){
    recargopeso = (peso -5)* 20; // es porque son 20 bolitas por lb extra
}


//el cosoto total seria esta vaina
let costoTotal = costobase + recargopeso + recargoDistancia;

let fechaActual = new Date(); //pa calculatr la fecha estimada de entrega
fechaActual.setDate(fechaActual.getDate() + 2 );//los dos dias de procesar+

let diasExtra = Math.ceil(distancia/100); //un dia por cada cien km
fechaActual.setDate(fechaActual.getDate()+ diasExtra);

let fechaEntrega = fechaActual.toISOString().split("T")[0];

console.log(`Costo Base: L${costobase.toFixed(2)}`);
console.log(`El Recargo por peso es: L${recargopeso.toFixed(2)}`)

console.log(`Costo total: L${costoTotal.toFixed(2)}`)
console.log(`Fecha estimada de entrega es: ${fechaEntrega}`)
