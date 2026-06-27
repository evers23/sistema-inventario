// js/utils.js
// Funciones reutilizables para todas las páginas

// Mostrar alerta en pantalla
function mostrarAlerta(elementoId, mensaje, tipo) {
  const alerta = document.getElementById(elementoId);
  alerta.className = `alert alert-${tipo}`;
  alerta.textContent = mensaje;
  alerta.classList.remove('d-none');
  setTimeout(() => alerta.classList.add('d-none'), 3500);
}

// Formatear fecha a dd/mm/yyyy
function formatearFecha(fecha) {
  if (!fecha) return '--';
  return new Date(fecha).toLocaleDateString('es-CL', {
    day:   '2-digit',
    month: '2-digit',
    year:  'numeric'
  });
}

// Formatear precio
function formatearPrecio(precio) {
  return '$' + parseFloat(precio).toLocaleString('es-CL');
}

// Badge de stock
function badgeStock(stock, stockMinimo) {
  if (stock === 0) {
    return `<span class="badge bg-danger">Agotado</span>`;
  } else if (stock <= stockMinimo) {
    return `<span class="badge bg-warning text-dark">Stock Bajo</span>`;
  } else {
    return `<span class="badge bg-success">En Stock</span>`;
  }
}