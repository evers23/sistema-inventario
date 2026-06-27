const pool = require('../config/database');

// Obtener todas las categorías
const getAll = async () => {
  const result = await pool.query(
    'SELECT * FROM categorias ORDER BY created_at DESC'
  );
  return result.rows;
};

// Obtener una categoría por ID
const getById = async (id) => {
  const result = await pool.query(
    'SELECT * FROM categorias WHERE id = $1',
    [id]
  );
  return result.rows[0];
};

// Crear una categoría
const create = async (nombre, descripcion) => {
  const result = await pool.query(
    'INSERT INTO categorias (nombre, descripcion) VALUES ($1, $2) RETURNING *',
    [nombre, descripcion]
  );
  return result.rows[0];
};

// Actualizar una categoría
const update = async (id, nombre, descripcion) => {
  const result = await pool.query(
    `UPDATE categorias 
     SET nombre = $1, descripcion = $2 
     WHERE id = $3 
     RETURNING *`,
    [nombre, descripcion, id]
  );
  return result.rows[0];
};

// Eliminar una categoría
const remove = async (id) => {
  const result = await pool.query(
    'DELETE FROM categorias WHERE id = $1 RETURNING *',
    [id]
  );
  return result.rows[0];
};

module.exports = { getAll, getById, create, update, remove };