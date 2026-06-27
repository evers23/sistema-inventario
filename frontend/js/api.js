const API_URL = 'http://localhost:3000/api';

const api = {

  categorias: {
    getAll: async () => {
      const res = await fetch(`${API_URL}/categorias`);
      return res.json();
    },
    getById: async (id) => {
      const res = await fetch(`${API_URL}/categorias/${id}`);
      return res.json();
    },
    create: async (data) => {
      const res = await fetch(`${API_URL}/categorias`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      return res.json();
    },
    update: async (id, data) => {
      const res = await fetch(`${API_URL}/categorias/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      return res.json();
    },
    delete: async (id) => {
      const res = await fetch(`${API_URL}/categorias/${id}`, {
        method: 'DELETE'
      });
      return res.json();
    }
  },

  productos: {
    getAll: async () => {
      const res = await fetch(`${API_URL}/productos`);
      return res.json();
    },
    getStockBajo: async () => {
      const res = await fetch(`${API_URL}/productos/stock-bajo`);
      return res.json();
    },
    search: async (nombre) => {
      const res = await fetch(`${API_URL}/productos?nombre=${nombre}`);
      return res.json();
    },
    getByCategoria: async (id) => {
      const res = await fetch(`${API_URL}/productos?categoria_id=${id}`);
      return res.json();
    },
    create: async (data) => {
      const res = await fetch(`${API_URL}/productos`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      return res.json();
    },
    update: async (id, data) => {
      const res = await fetch(`${API_URL}/productos/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      return res.json();
    },
    delete: async (id) => {
      const res = await fetch(`${API_URL}/productos/${id}`, {
        method: 'DELETE'
      });
      return res.json();
    }
  }
};