function saludar(nombre) {
  console.log(`Hola ${nombre}!`);
}

module.exports = saludar;

export function saludar(nombre) {
  console.log(`Hola ${nombre}!`);
}
