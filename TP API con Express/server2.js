// Importamos Express
const express = require('express');
const app = express();
const PORT = 3000;

// ---------------------------
// 🧮 Middleware global: Contar peticiones
// ---------------------------

let contador = 0;

// Este middleware se ejecuta en TODAS las peticiones
const contarPeticiones = (req, res, next) => {
  contador++;
  console.log(`🔢 Petición #${contador} - ${req.method} ${req.url}`);
  next(); // pasa al siguiente middleware o ruta
};

// Aplicamos el middleware global
app.use(contarPeticiones);

// ---------------------------
// ✅ Middleware local: validarEdad
// ---------------------------

// Este middleware verifica que la edad sea >= 18
const validarEdad = (req, res, next) => {
  const edad = Number(req.query.edad);

  if (isNaN(edad) || edad < 18) {
    return res.status(400).send('❌ Acceso denegado');
  }

  // Si la edad es válida, continúa con la ruta
  next();
};

// ---------------------------
// 🏠 Ruta principal
// ---------------------------
app.get('/', (req, res) => {
  res.status(200).send('👋 Bienvenido a la API del TP N°2');
});

// ---------------------------
// 🚫 Ruta /edad con middleware validarEdad
// ---------------------------
app.get('/edad', validarEdad, (req, res) => {
  res.status(200).send('✅ Acceso permitido');
});

// ---------------------------
// 🛍️ Ruta /producto/:id
// ---------------------------
// Ejemplo: /producto/12
app.get('/producto/:id', (req, res) => {
  const id = Number(req.params.id);

  if (isNaN(id)) {
    return res.status(400).send('❌ Error: el ID debe ser un número.');
  }

  res.status(200).send(`🆔 Producto con ID: ${id}`);
});

// ---------------------------
// 📊 Ruta /promedio
// ---------------------------
// Ejemplo: /promedio?n1=8&n2=6&n3=10
app.get('/promedio', (req, res) => {
  const n1 = Number(req.query.n1);
  const n2 = Number(req.query.n2);
  const n3 = Number(req.query.n3);

  if ([n1, n2, n3].some(isNaN)) {
    return res.status(400).send('❌ Error: Debes enviar tres notas numéricas válidas.');
  }

  const promedio = (n1 + n2 + n3) / 3;
  res.status(200).send(`📘 El promedio es: ${promedio.toFixed(2)}`);
});

// ---------------------------
// ⏰ Ruta /hora
// ---------------------------
app.get('/hora', (req, res) => {
  const horaActual = new Date().toLocaleTimeString('es-AR');
  res.status(200).send(`🕒 Hora actual del servidor: ${horaActual}`);
});

// ---------------------------
// 🚀 Iniciar servidor
// ---------------------------
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
