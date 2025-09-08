const express = require('express');
const path = require('path'); // Importa 'path'
const mysql = require('mysql2');
const app = express();
const port = 3000;

// Middleware para analizar los datos del formulario
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Sirve archivos estáticos desde la carpeta 'public'
app.use(express.static(path.join(__dirname, '../public'))); 

// Conectar a MySQL
const conexion = mysql.createConnection({
  user: 'root',
  password: 'xiomara', // tu contraseña
  database: 'formulario_db',
  port: 3306, 
});

conexion.connect((err) => {
  if (err) {
    console.error('Error al conectar a la base de datos:', err);
    return;
  }
  console.log('Conectado a la base de datos MySQL');
});

// Ruta de inicio para redirigir a saludo.html
app.get('/', (req, res) => {
  res.redirect('/index.html'); // Redirige a saludo.html cuando visitas la raíz
});

// Ruta para manejar la solicitud POST del formulario
app.post('/submit-form', (req, res) => {
  const { nombre, correo, mensaje } = req.body;

  console.log(`Nombre: ${nombre}, Correo: ${correo}, Mensaje: ${mensaje}`);

  const query = 'INSERT INTO contactos (nombre, correo, mensaje) VALUES (?, ?, ?)';
  conexion.query(query, [nombre, correo, mensaje], (err, resultados) => {
    if (err) {
      console.error('Error al insertar:', err);
      return res.status(500).send('Error al guardar el mensaje');
    }
    // Redirige a 'gracias.html' después de enviar el formulario
    res.redirect('/gracias.html');
  });
});

// Iniciar el servidor
app.listen(port, () => {
  console.log(`Servidor corriendo en http://127.0.0.1:${port}`);
});
