const fs = require('fs');
const path = require('path');

const archivo = path.join(__dirname, 'datos.txt');

// 1. Crear archivo y escribir datos
const contenido = `Nombre: Guillermo Ledesma
Edad: 28
Carrera: Tecnicatura Universitaria en Programación
`;
fs.writeFileSync(archivo, contenido);

// 2. Leer archivo
console.log('Contenido inicial:');
console.log(fs.readFileSync(archivo, 'utf-8'));

// 3. Agregar fecha de modificación
const fecha = new Date();
const fechaStr = `Fecha de modificación: [${fecha.getFullYear()}-${fecha.getMonth()+1}-${fecha.getDate()} ${fecha.getHours()}:${fecha.getMinutes()}:${fecha.getSeconds()}]\n`;
fs.appendFileSync(archivo, fechaStr);

// 4. Renombrar archivo
const nuevoNombre = path.join(__dirname, 'informacion.txt');
fs.renameSync(archivo, nuevoNombre);
console.log('Archivo renombrado a informacion.txt');

// 5. Eliminar archivo después de 10 segundos
setTimeout(() => {
  fs.unlinkSync(nuevoNombre);
  console.log('Archivo eliminado');
}, 10000);
