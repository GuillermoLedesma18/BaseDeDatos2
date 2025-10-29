import yargs from "yargs";
import { hideBin } from "yargs/helpers";
import fs from "fs";
import { suma, resta, multiplicacion, division } from "./math.js";

yargs(hideBin(process.argv))
  .command(
    "saludar",
    "Saludar a una persona",
    (yargs) => yargs.option("nombre", { alias: "n", demandOption: true }),
    (argv) => console.log(`Hola ${argv.nombre}!`)
  )
  .command(
    "despedir",
    "Despedir a una persona",
    (yargs) => yargs.option("nombre", { alias: "n", demandOption: true }),
    (argv) => console.log(`Adiós ${argv.nombre}!`)
  )
  .command(
    "calcular",
    "Realizar una operación matemática",
    (yargs) =>
      yargs
        .option("operacion", { alias: "o", demandOption: true })
        .option("n1", { type: "number", demandOption: true })
        .option("n2", { type: "number", demandOption: true }),
    (argv) => {
      const { operacion, n1, n2 } = argv;
      const ops = { suma, resta, multiplicacion, division };
      if (!ops[operacion]) return console.log("Operación inválida");
      console.log(`Resultado: ${ops[operacion](n1, n2)}`);
    }
  )
  .command(
    "leer-json",
    "Leer archivo JSON",
    (yargs) => yargs.option("archivo", { alias: "a", demandOption: true }),
    (argv) => {
      try {
        const data = fs.readFileSync(argv.archivo, "utf-8");
        console.log("Contenido JSON:", JSON.parse(data));
      } catch (err) {
        console.error("Error al leer el archivo:", err.message);
      }
    }
  )
  .help()
  .parse();
