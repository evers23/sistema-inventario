let modalProducto  = null;
let modalEliminar  = null;
let idEliminar     = null;
let todosProductos = [];

document.addEventListener('DOMContentLoaded', async () => {
  modalProducto = new bootstrap.Modal(document.getElementById('modalProducto'));
  modalEliminar = new bootstrap.Modal(document.getElementById('modalEliminar'));
  await cargarCategorias();
  await cargarProductos();
});

async function cargarCategorias() {
  try {
    const res = await api.categorias.getAll();
    const categorias = res.data || [];
    const selectFiltro   = document.getElementById('select-categoria');
    const selectProducto = document.getElementById('producto-categoria');

    categorias.forEach(c => {
      const opcion = `<option value="${c.id}">${c.nombre}</option>`;
      selectFiltro.innerHTML   += opcion;
      selectProducto.innerHTML += opcion;
    });
  } catch (error) {
    console.error('Error cargando categorías:', error);
  }
}

async function cargarProductos() {
  try {
    const res = await api.productos.getAll();
    todosProductos = res.data || [];
    renderizarTabla(todosProductos);
    verificarStockBajo(todosProductos);
  } catch (error) {
    mostrarAlerta('alerta', 'Error al cargar productos', 'danger');
  }
}

function renderizarTabla(productos) {
  const tbody = document.getElementById('tabla-productos');

  if (productos.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="7" class="text-center py-4 text-muted">
          No se encontraron productos
        </td>
      </tr>`;
    return;
  }

  tbody.innerHTML = productos.map((p, i) => `
    <tr>
      <td class="text-muted">${i + 1}</td>
      <td class="fw-semibold">${p.nombre}</td>
      <td>${p.categoria_nombre || '<span class="text-muted">Sin categoría</span>'}</td>
      <td>${formatearPrecio(p.precio)}</td>
      <td>${p.stock}</td>
      <td>${badgeStock(p.stock, p.stock_minimo)}</td>
      <td class="text-center">
        <button class="btn btn-sm btn-outline-primary me-1"
          onclick="abrirModalEditar(${p.id})" title="Editar">
          <i class="bi bi-pencil"></i>
        </button>
        <button class="btn btn-sm btn-outline-danger"
          onclick="abrirModalEliminar(${p.id}, '${p.nombre}')" title="Eliminar">
          <i class="bi bi-trash"></i>
        </button>
      </td>
    </tr>
  `).join('');
}

function filtrarProductos() {
  const buscar      = document.getElementById('input-buscar').value.toLowerCase();
  const categoriaId = document.getElementById('select-categoria').value;

  const filtrados = todosProductos.filter(p => {
    const coincideNombre    = p.nombre.toLowerCase().includes(buscar);
    const coincideCategoria = categoriaId === '' || String(p.categoria_id) === categoriaId;
    return coincideNombre && coincideCategoria;
  });

  renderizarTabla(filtrados);
}

function limpiarFiltros() {
  document.getElementById('input-buscar').value     = '';
  document.getElementById('select-categoria').value = '';
  renderizarTabla(todosProductos);
}

function verificarStockBajo(productos) {
  const bajos  = productos.filter(p => p.stock <= p.stock_minimo);
  const alerta = document.getElementById('alerta-stock');
  const texto  = document.getElementById('texto-stock-bajo');

  if (bajos.length > 0) {
    texto.textContent = `⚠️ ${bajos.length} producto(s) con stock bajo o agotado`;
    alerta.classList.remove('d-none');
  } else {
    alerta.classList.add('d-none');
  }
}

function abrirModalCrear() {
  document.getElementById('modal-titulo').textContent       = 'Nuevo Producto';
  document.getElementById('producto-id').value              = '';
  document.getElementById('producto-nombre').value          = '';
  document.getElementById('producto-descripcion').value     = '';
  document.getElementById('producto-precio').value          = '';
  document.getElementById('producto-stock').value           = '0';
  document.getElementById('producto-stock-minimo').value    = '5';
  document.getElementById('producto-categoria').value       = '';
  limpiarValidaciones();
  modalProducto.show();
}

async function abrirModalEditar(id) {
  try {
    const res = await api.productos.getById(id);
    const p   = res.data;

    document.getElementById('modal-titulo').textContent    = 'Editar Producto';
    document.getElementById('producto-id').value           = p.id;
    document.getElementById('producto-nombre').value       = p.nombre;
    document.getElementById('producto-descripcion').value  = p.descripcion || '';
    document.getElementById('producto-precio').value       = p.precio;
    document.getElementById('producto-stock').value        = p.stock;
    document.getElementById('producto-stock-minimo').value = p.stock_minimo;
    document.getElementById('producto-categoria').value    = p.categoria_id || '';
    limpiarValidaciones();
    modalProducto.show();

  } catch (error) {
    mostrarAlerta('alerta', 'Error al cargar producto', 'danger');
  }
}

async function guardarProducto() {
  const id          = document.getElementById('producto-id').value;
  const nombre      = document.getElementById('producto-nombre').value.trim();
  const descripcion = document.getElementById('producto-descripcion').value.trim();
  const precio      = parseFloat(document.getElementById('producto-precio').value);
  const stock       = parseInt(document.getElementById('producto-stock').value);
  const stockMinimo = parseInt(document.getElementById('producto-stock-minimo').value);
  const categoriaId = document.getElementById('producto-categoria').value || null;

  let valido = true;
  if (!nombre) {
    document.getElementById('producto-nombre').classList.add('is-invalid');
    valido = false;
  }
  if (!precio || precio <= 0) {
    document.getElementById('producto-precio').classList.add('is-invalid');
    valido = false;
  }
  if (!valido) return;

  try {
    const data = {
      nombre,
      descripcion,
      precio,
      stock:        isNaN(stock)       ? 0 : stock,
      stock_minimo: isNaN(stockMinimo) ? 5 : stockMinimo,
      categoria_id: categoriaId
    };

    if (id) {
      await api.productos.update(id, data);
      mostrarAlerta('alerta', '✅ Producto actualizado exitosamente', 'success');
    } else {
      await api.productos.create(data);
      mostrarAlerta('alerta', '✅ Producto creado exitosamente', 'success');
    }

    modalProducto.hide();
    await cargarProductos();

  } catch (error) {
    mostrarAlerta('alerta', 'Error al guardar producto', 'danger');
  }
}

function abrirModalEliminar(id, nombre) {
  idEliminar = id;
  document.getElementById('nombre-eliminar').textContent = nombre;
  modalEliminar.show();
}

async function confirmarEliminar() {
  try {
    await api.productos.delete(idEliminar);
    modalEliminar.hide();
    mostrarAlerta('alerta', '✅ Producto eliminado exitosamente', 'success');
    await cargarProductos();
  } catch (error) {
    mostrarAlerta('alerta', 'Error al eliminar producto', 'danger');
  }
}

function limpiarValidaciones() {
  document.getElementById('producto-nombre').classList.remove('is-invalid');
  document.getElementById('producto-precio').classList.remove('is-invalid');
}