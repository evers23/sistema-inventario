const Categoria = require('../models/categoriaModel');

// GET /api/categorias
const listarCategorias = async (req, res) => {
  try {
    const categorias = await Categoria.getAll();
    res.json({
      success: true,
      total: categorias.length,
      data: categorias
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '❌ Error al obtener categorías',
      error: error.message
    });
  }
};

// GET /api/categorias/:id
const obtenerCategoria = async (req, res) => {
  try {
    const { id } = req.params;
    const categoria = await Categoria.getById(id);

    if (!categoria) {
      return res.status(404).json({
        success: false,
        message: '❌ Categoría no encontrada'
      });
    }

    res.json({
      success: true,
      data: categoria
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '❌ Error al obtener categoría',
      error: error.message
    });
  }
};

// POST /api/categorias
const crearCategoria = async (req, res) => {
  try {
    const { nombre, descripcion } = req.body;

    // Validación
    if (!nombre) {
      return res.status(400).json({
        success: false,
        message: '⚠️ El nombre es obligatorio'
      });
    }

    const nuevaCategoria = await Categoria.create(nombre, descripcion);
    res.status(201).json({
      success: true,
      message: '✅ Categoría creada exitosamente',
      data: nuevaCategoria
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '❌ Error al crear categoría',
      error: error.message
    });
  }
};

// PUT /api/categorias/:id
const actualizarCategoria = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, descripcion } = req.body;

    // Validación
    if (!nombre) {
      return res.status(400).json({
        success: false,
        message: '⚠️ El nombre es obligatorio'
      });
    }

    // Verificar si existe
    const existe = await Categoria.getById(id);
    if (!existe) {
      return res.status(404).json({
        success: false,
        message: '❌ Categoría no encontrada'
      });
    }

    const categoriaActualizada = await Categoria.update(id, nombre, descripcion);
    res.json({
      success: true,
      message: '✅ Categoría actualizada exitosamente',
      data: categoriaActualizada
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '❌ Error al actualizar categoría',
      error: error.message
    });
  }
};

// DELETE /api/categorias/:id
const eliminarCategoria = async (req, res) => {
  try {
    const { id } = req.params;

    // Verificar si existe
    const existe = await Categoria.getById(id);
    if (!existe) {
      return res.status(404).json({
        success: false,
        message: '❌ Categoría no encontrada'
      });
    }

    const categoriaEliminada = await Categoria.remove(id);
    res.json({
      success: true,
      message: '✅ Categoría eliminada exitosamente',
      data: categoriaEliminada
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '❌ Error al eliminar categoría',
      error: error.message
    });
  }
};

module.exports = {
  listarCategorias,
  obtenerCategoria,
  crearCategoria,
  actualizarCategoria,
  eliminarCategoria
};