const Producto = require('../models/productoModel');

// GET /api/productos
const listarProductos = async (req, res) => {
  try {
    const { nombre, categoria_id } = req.query;

    let productos;

    if (nombre) {
      // Búsqueda por nombre
      productos = await Producto.search(nombre);
    } else if (categoria_id) {
      // Filtrar por categoría
      productos = await Producto.getByCategoria(categoria_id);
    } else {
      // Todos los productos
      productos = await Producto.getAll();
    }

    res.json({
      success: true,
      total: productos.length,
      data: productos
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '❌ Error al obtener productos',
      error: error.message
    });
  }
};

// GET /api/productos/stock-bajo
const listarStockBajo = async (req, res) => {
  try {
    const productos = await Producto.getStockBajo();
    res.json({
      success: true,
      total: productos.length,
      alerta: productos.length > 0 ? '⚠️ Hay productos con stock bajo' : '✅ Stock en niveles normales',
      data: productos
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '❌ Error al obtener productos con stock bajo',
      error: error.message
    });
  }
};

// GET /api/productos/:id
const obtenerProducto = async (req, res) => {
  try {
    const { id } = req.params;
    const producto = await Producto.getById(id);

    if (!producto) {
      return res.status(404).json({
        success: false,
        message: '❌ Producto no encontrado'
      });
    }

    res.json({
      success: true,
      data: producto
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '❌ Error al obtener producto',
      error: error.message
    });
  }
};

// POST /api/productos
const crearProducto = async (req, res) => {
  try {
    const { nombre, descripcion, precio, stock, stock_minimo, categoria_id } = req.body;

    // Validaciones
    if (!nombre) {
      return res.status(400).json({
        success: false,
        message: '⚠️ El nombre es obligatorio'
      });
    }
    if (!precio || precio <= 0) {
      return res.status(400).json({
        success: false,
        message: '⚠️ El precio debe ser mayor a 0'
      });
    }
    if (stock < 0) {
      return res.status(400).json({
        success: false,
        message: '⚠️ El stock no puede ser negativo'
      });
    }

    const nuevoProducto = await Producto.create(
      nombre,
      descripcion,
      precio,
      stock     ?? 0,
      stock_minimo ?? 5,
      categoria_id  ?? null
    );

    res.status(201).json({
      success: true,
      message: '✅ Producto creado exitosamente',
      data: nuevoProducto
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '❌ Error al crear producto',
      error: error.message
    });
  }
};

// PUT /api/productos/:id
const actualizarProducto = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, descripcion, precio, stock, stock_minimo, categoria_id } = req.body;

    // Validaciones
    if (!nombre) {
      return res.status(400).json({
        success: false,
        message: '⚠️ El nombre es obligatorio'
      });
    }
    if (!precio || precio <= 0) {
      return res.status(400).json({
        success: false,
        message: '⚠️ El precio debe ser mayor a 0'
      });
    }

    // Verificar si existe
    const existe = await Producto.getById(id);
    if (!existe) {
      return res.status(404).json({
        success: false,
        message: '❌ Producto no encontrado'
      });
    }

    const productoActualizado = await Producto.update(
      id,
      nombre,
      descripcion,
      precio,
      stock       ?? existe.stock,
      stock_minimo ?? existe.stock_minimo,
      categoria_id ?? existe.categoria_id
    );

    res.json({
      success: true,
      message: '✅ Producto actualizado exitosamente',
      data: productoActualizado
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '❌ Error al actualizar producto',
      error: error.message
    });
  }
};

// DELETE /api/productos/:id
const eliminarProducto = async (req, res) => {
  try {
    const { id } = req.params;

    // Verificar si existe
    const existe = await Producto.getById(id);
    if (!existe) {
      return res.status(404).json({
        success: false,
        message: '❌ Producto no encontrado'
      });
    }

    const productoEliminado = await Producto.remove(id);
    res.json({
      success: true,
      message: '✅ Producto eliminado exitosamente',
      data: productoEliminado
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '❌ Error al eliminar producto',
      error: error.message
    });
  }
};

module.exports = {
  listarProductos,
  listarStockBajo,
  obtenerProducto,
  crearProducto,
  actualizarProducto,
  eliminarProducto
};