document.addEventListener('DOMContentLoaded', async () => {
  await cargarEstadisticas();
  await cargarStockBajo();
});

async function cargarEstadisticas() {
  try {
    const [resProductos, resCategorias, resStockBajo] = await Promise.all([
      api.productos.getAll(),
      api.categorias.getAll(),
      api.productos.getStockBajo()
    ]);

    const productos  = resProductos.data  || [];
    const categorias = resCategorias.data || [];
    const stockBajo  = resStockBajo.data  || [];

    document.getElementById('total-productos').textContent  = productos.length;
    document.getElementById('total-categorias').textContent = categorias.length;
    document.getElementById('stock-bajo').textContent       = stockBajo.length;

    const valorTotal = productos.reduce((acc, p) => {
      return acc + (parseFloat(p.precio) * parseInt(p.stock));
    }, 0);

    // Usa utils.js
    document.getElementById('valor-inventario').textContent = formatearPrecio(valorTotal);

  } catch (error) {
    console.error('Error cargando estadísticas:', error);
  }
}

async function cargarStockBajo() {
  try {
    const res      = await api.productos.getStockBajo();
    const productos = res.data || [];
    const tbody    = document.getElementById('tabla-stock-bajo');

    if (productos.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="5" class="text-center py-3 text-success">
            ✅ Todos los productos tienen stock suficiente
          </td>
        </tr>`;
      return;
    }

    tbody.innerHTML = productos.map(p => `
      <tr>
        <td class="fw-semibold">${p.nombre}</td>
        <td>${p.categoria_nombre || 'Sin categoría'}</td>
        <td><span class="badge bg-danger">${p.stock}</span></td>
        <td>${p.stock_minimo}</td>
        <td>${formatearPrecio(p.precio)}</td>
      </tr>
    `).join('');

  } catch (error) {
    console.error('Error cargando stock bajo:', error);
  }
}