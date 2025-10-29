//Ejercicio 1
import yargs from "yargs";
import { hideBin } from "yargs/helpers";

const argv = yargs(hideBin(process.argv)).argv;

console.log(`Hola ${argv.nombre}, tenés ${argv.edad} años.`);

//Ejercicio 2
const argv = yargs(hideBin(process.argv))
  .option("nombre", {
    alias: "n",
    type: "string",
    demandOption: true,
    describe: "Tu nombre"
  })
  .option("edad", {
    alias: "e",
    type: "number",
    demandOption: true,
    describe: "Tu edad",
  })
  .check((argv) => {
    if (argv.edad <= 0) throw new Error("La edad debe ser mayor que 0");
    return true;
  })
  .argv;

console.log(`Hola ${argv.nombre}, tenés ${argv.edad} años.`);

//Ejercicio 5
import yargs from "yargs";
import { hideBin } from "yargs/helpers";
import config from "./config.js";

const argv = yargs(hideBin(process.argv))
  .option("saludo", {
    alias: "s",
    type: "string",
    demandOption: true,
  })
  .argv;

console.log(
  `Servidor corriendo en el puerto ${config.port} (modo ${config.mode}): Hola ${argv.saludo}!`
);

