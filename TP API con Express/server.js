// Importar express
const express = require('express');
const app = express();

// Middleware para registrar información de cada petición
app.use((req, res, next) => {
  const fecha = new Date().toISOString();
  console.log(`[${fecha}] ${req.method} ${req.url} - IP: ${req.ip}`);
  next(); // Continua con la siguiente función o ruta
});

// Ruta raíz "/"
app.get('/', (req, res) => {
  res.send('👋 Bienvenido al servidor con Express!');
});

// Ruta con parámetro en la URL
app.get('/saludo/:nombre', (req, res) => {
  const nombre = req.params.nombre;
  res.send(`Hola, ${nombre}!`);
});

// Ruta con query strings para suma
// Ejemplo: /suma?num1=10&num2=5
app.get('/suma', (req, res) => {
  const num1 = Number(req.query.num1);
  const num2 = Number(req.query.num2);

  // Validación
  if (isNaN(num1) || isNaN(num2)) {
    return res.status(400).send('❌ Error: Debes proporcionar num1 y num2 como números válidos.');
  }

  const resultado = num1 + num2;
  res.send(`✅ La suma de ${num1} + ${num2} es ${resultado}`);
});

// Ruta para mostrar la fecha actual
app.get('/fecha', (req, res) => {
  const fechaActual = new Date().toLocaleString('es-AR');
  res.send(`📅 Fecha y hora actual: ${fechaActual}`);
});

// Iniciar el servidor
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor iniciado en http://localhost:${PORT}`);
});
