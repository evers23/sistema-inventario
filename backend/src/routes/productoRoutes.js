const express = require('express');
const router = express.Router();
const {
  listarProductos,
  listarStockBajo,
  obtenerProducto,
  crearProducto,
  actualizarProducto,
  eliminarProducto
} = require('../controllers/productoController');

// ⚠️ La ruta stock-bajo debe ir ANTES que /:id
router.get('/stock-bajo', listarStockBajo);

router.get('/',       listarProductos);
router.get('/:id',    obtenerProducto);
router.post('/',      crearProducto);
router.put('/:id',    actualizarProducto);
router.delete('/:id', eliminarProducto);

module.exports = router;