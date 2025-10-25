const fs = require('fs');
const path = require('path');

const logFile = path.join(__dirname, 'log.txt');

// Función para formatear fecha y hora
function getTimestamp() {
  const now = new Date();
  return `[${now.getFullYear()}-${(now.getMonth()+1).toString().padStart(2,'0')}-${now.getDate().toString().padStart(2,'0')} ${now.getHours().toString().padStart(2,'0')}:${now.getMinutes().toString().padStart(2,'0')}:${now.getSeconds().toString().padStart(2,'0')}]`;
}

// Escribir inicio del programa
fs.appendFileSync(logFile, `${getTimestamp()} - Inicio del programa\n`);
console.log('Inicio del programa');

// Simular tarea de 5 segundos
fs.appendFileSync(logFile, `${getTimestamp()} - Ejecutando tarea...\n`);
console.log('Ejecutando tarea...');

setTimeout(() => {
  fs.appendFileSync(logFile, `${getTimestamp()} - Tarea completada\n`);
  console.log('Tarea completada');
}, 5000);
