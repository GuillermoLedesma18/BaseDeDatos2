const fs = require('fs');
const path = require('path');

const archivo = path.join(__dirname, 'contactos.json');

// Crear archivo inicial si no existe
if (!fs.existsSync(archivo)) {
  fs.writeFileSync(archivo, JSON.stringify([
    { nombre: "Juan Pérez", telefono: "123-456-7890", email: "juan@example.com" }
  ], null, 2));
}

// Leer contactos
function leerContactos() {
  return JSON.parse(fs.readFileSync(archivo, 'utf-8'));
}

// Guardar contactos
function guardarContactos(contactos) {
  fs.writeFileSync(archivo, JSON.stringify(contactos, null, 2));
}

// Agregar contacto
function agregarContacto(nombre, telefono, email) {
  const contactos = leerContactos();
  contactos.push({ nombre, telefono, email });
  guardarContactos(contactos);
  console.log(`Contacto agregado: ${nombre}`);
}

// Mostrar contactos
function mostrarContactos() {
  const contactos = leerContactos();
  console.log('Lista de contactos:');
  contactos.forEach(c => console.log(`${c.nombre} - ${c.telefono} - ${c.email}`));
}

// Eliminar contacto
function eliminarContacto(nombre) {
  let contactos = leerContactos();
  const nuevos = contactos.filter(c => c.nombre !== nombre);
  guardarContactos(nuevos);
  console.log(`Contacto eliminado: ${nombre}`);
}

// Código de prueba
agregarContacto('Carlos López', '987-654-3210', 'carlos@example.com');
mostrarContactos();
eliminarContacto('Juan Pérez');
mostrarContactos();
