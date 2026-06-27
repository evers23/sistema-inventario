const express = require('express');
const cors = require('cors');
require('dotenv').config();

// Importar rutas
const categoriaRoutes = require('./routes/categoriaRoutes');
const productoRoutes  = require('./routes/productoRoutes');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Ruta de prueba
app.get('/', (req, res) => {
  res.json({
    message: '🚀 API Sistema de Inventario funcionando',
    version: '1.0.0',
    endpoints: {
      categorias: '/api/categorias',
      productos:  '/api/productos'
    }
  });
});

// Rutas de la API
app.use('/api/categorias', categoriaRoutes);
app.use('/api/productos',  productoRoutes);

// Manejo de rutas no encontradas
app.use((req, res) => {
  res.status(404).json({ message: '❌ Ruta no encontrada' });
});

module.exports = app;
