const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'logs');
const archivo = path.join(dir, 'app.log');

// Crear directorio si no existe
if (!fs.existsSync(dir)) fs.mkdirSync(dir);

// Escribir nueva entrada
const ahora = new Date();
const entrada = `[${ahora.toISOString().replace('T', ' ').split('.')[0]}] - Ejecución exitosa\n`;
fs.appendFileSync(archivo, entrada);
console.log('Ejecución registrada en app.log');

// Leer las últimas 5 ejecuciones
function mostrarUltimasEjecuciones() {
  const lineas = fs.readFileSync(archivo, 'utf-8').trim().split('\n');
  const ultimas = lineas.slice(-5);
  console.log('\n📜 Últimas 5 ejecuciones:');
  ultimas.forEach(l => console.log(l));
}

mostrarUltimasEjecuciones();
