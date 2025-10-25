const fs = require('fs');

// Obtener argumentos
const [,, archivo, palabra] = process.argv;

if (!archivo || !palabra) {
  console.log('Uso: node contadorPalabras.js <archivo.txt> <palabra>');
  process.exit(1);
}

// Verificar existencia del archivo
if (!fs.existsSync(archivo)) {
  console.error(`El archivo "${archivo}" no existe.`);
  process.exit(1);
}

// Leer archivo y contar palabra
const texto = fs.readFileSync(archivo, 'utf-8').toLowerCase();
const regex = new RegExp(`\\b${palabra.toLowerCase()}\\b`, 'g');
const coincidencias = texto.match(regex);
const cantidad = coincidencias ? coincidencias.length : 0;

console.log(`La palabra "${palabra}" aparece ${cantidad} veces en el archivo "${archivo}".`);
