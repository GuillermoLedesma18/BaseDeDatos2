const fs = require('fs');

const [,, origen, destino] = process.argv;

if (!origen || !destino) {
  console.log('Uso: node copiarArchivo.js <origen> <destino>');
  process.exit(1);
}

if (!fs.existsSync(origen)) {
  console.error(`El archivo de origen "${origen}" no existe.`);
  process.exit(1);
}

fs.copyFileSync(origen, destino);
console.log(` Archivo copiado de "${origen}" a "${destino}".`);
