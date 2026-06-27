const pool = require('../config/database');

// Obtener todos los productos (con nombre de categoría)
const getAll = async () => {
  const result = await pool.query(`
    SELECT 
      p.*, 
      c.nombre AS categoria_nombre
    FROM productos p
    LEFT JOIN categorias c ON p.categoria_id = c.id
    ORDER BY p.created_at DESC
  `);
  return result.rows;
};

// Obtener producto por ID
const getById = async (id) => {
  const result = await pool.query(`
    SELECT 
      p.*, 
      c.nombre AS categoria_nombre
    FROM productos p
    LEFT JOIN categorias c ON p.categoria_id = c.id
    WHERE p.id = $1
  `, [id]);
  return result.rows[0];
};

// Buscar productos por nombre
const search = async (nombre) => {
  const result = await pool.query(`
    SELECT 
      p.*, 
      c.nombre AS categoria_nombre
    FROM productos p
    LEFT JOIN categorias c ON p.categoria_id = c.id
    WHERE LOWER(p.nombre) LIKE LOWER($1)
    ORDER BY p.nombre ASC
  `, [`%${nombre}%`]);
  return result.rows;
};

// Obtener productos con stock bajo
const getStockBajo = async () => {
  const result = await pool.query(`
    SELECT 
      p.*, 
      c.nombre AS categoria_nombre
    FROM productos p
    LEFT JOIN categorias c ON p.categoria_id = c.id
    WHERE p.stock <= p.stock_minimo
    ORDER BY p.stock ASC
  `);
  return result.rows;
};

// Obtener productos por categoría
const getByCategoria = async (categoria_id) => {
  const result = await pool.query(`
    SELECT 
      p.*, 
      c.nombre AS categoria_nombre
    FROM productos p
    LEFT JOIN categorias c ON p.categoria_id = c.id
    WHERE p.categoria_id = $1
    ORDER BY p.nombre ASC
  `, [categoria_id]);
  return result.rows;
};

// Crear producto
const create = async (nombre, descripcion, precio, stock, stock_minimo, categoria_id) => {
  const result = await pool.query(`
    INSERT INTO productos 
      (nombre, descripcion, precio, stock, stock_minimo, categoria_id)
    VALUES ($1, $2, $3, $4, $5, $6)
    RETURNING *
  `, [nombre, descripcion, precio, stock, stock_minimo, categoria_id]);
  return result.rows[0];
};

// Actualizar producto
const update = async (id, nombre, descripcion, precio, stock, stock_minimo, categoria_id) => {
  const result = await pool.query(`
    UPDATE productos
    SET 
      nombre      = $1,
      descripcion = $2,
      precio      = $3,
      stock       = $4,
      stock_minimo= $5,
      categoria_id= $6,
      updated_at  = NOW()
    WHERE id = $7
    RETURNING *
  `, [nombre, descripcion, precio, stock, stock_minimo, categoria_id, id]);
  return result.rows[0];
};

// Eliminar producto
const remove = async (id) => {
  const result = await pool.query(
    'DELETE FROM productos WHERE id = $1 RETURNING *',
    [id]
  );
  return result.rows[0];
};

module.exports = {
  getAll,
  getById,
  search,
  getStockBajo,
  getByCategoria,
  create,
  update,
  remove
};