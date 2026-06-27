let modalCategoria = null;
let modalEliminar  = null;
let idEliminar     = null;

document.addEventListener('DOMContentLoaded', () => {
  modalCategoria = new bootstrap.Modal(document.getElementById('modalCategoria'));
  modalEliminar  = new bootstrap.Modal(document.getElementById('modalEliminar'));
  cargarCategorias();
});

async function cargarCategorias() {
  try {
    const res = await api.categorias.getAll();
    const categorias = res.data || [];
    const tbody = document.getElementById('tabla-categorias');

    if (categorias.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="5" class="text-center py-4 text-muted">
            No hay categorías registradas
          </td>
        </tr>`;
      return;
    }

    tbody.innerHTML = categorias.map((c, i) => `
      <tr>
        <td class="text-muted">${i + 1}</td>
        <td class="fw-semibold">${c.nombre}</td>
        <td>${c.descripcion || '<span class="text-muted">Sin descripción</span>'}</td>
        <td>${formatearFecha(c.created_at)}</td>
        <td class="text-center">
          <button class="btn btn-sm btn-outline-primary me-1"
            onclick="abrirModalEditar(${c.id})" title="Editar">
            <i class="bi bi-pencil"></i>
          </button>
          <button class="btn btn-sm btn-outline-danger"
            onclick="abrirModalEliminar(${c.id}, '${c.nombre}')" title="Eliminar">
            <i class="bi bi-trash"></i>
          </button>
        </td>
      </tr>
    `).join('');

  } catch (error) {
    mostrarAlerta('alerta', 'Error al cargar categorías', 'danger');
  }
}

function abrirModalCrear() {
  document.getElementById('modal-titulo').textContent    = 'Nueva Categoría';
  document.getElementById('categoria-id').value          = '';
  document.getElementById('categoria-nombre').value      = '';
  document.getElementById('categoria-descripcion').value = '';
  limpiarValidaciones();
  modalCategoria.show();
}

async function abrirModalEditar(id) {
  try {
    const res = await api.categorias.getById(id);
    const cat = res.data;

    document.getElementById('modal-titulo').textContent    = 'Editar Categoría';
    document.getElementById('categoria-id').value          = cat.id;
    document.getElementById('categoria-nombre').value      = cat.nombre;
    document.getElementById('categoria-descripcion').value = cat.descripcion || '';
    limpiarValidaciones();
    modalCategoria.show();

  } catch (error) {
    mostrarAlerta('alerta', 'Error al cargar categoría', 'danger');
  }
}

async function guardarCategoria() {
  const id          = document.getElementById('categoria-id').value;
  const nombre      = document.getElementById('categoria-nombre').value.trim();
  const descripcion = document.getElementById('categoria-descripcion').value.trim();

  if (!nombre) {
    document.getElementById('categoria-nombre').classList.add('is-invalid');
    return;
  }

  try {
    if (id) {
      await api.categorias.update(id, { nombre, descripcion });
      mostrarAlerta('alerta', '✅ Categoría actualizada exitosamente', 'success');
    } else {
      await api.categorias.create({ nombre, descripcion });
      mostrarAlerta('alerta', '✅ Categoría creada exitosamente', 'success');
    }
    modalCategoria.hide();
    await cargarCategorias();

  } catch (error) {
    mostrarAlerta('alerta', 'Error al guardar categoría', 'danger');
  }
}

function abrirModalEliminar(id, nombre) {
  idEliminar = id;
  document.getElementById('nombre-eliminar').textContent = nombre;
  modalEliminar.show();
}

async function confirmarEliminar() {
  try {
    await api.categorias.delete(idEliminar);
    modalEliminar.hide();
    mostrarAlerta('alerta', '✅ Categoría eliminada exitosamente', 'success');
    await cargarCategorias();
  } catch (error) {
    mostrarAlerta('alerta', 'Error al eliminar categoría', 'danger');
  }
}

function limpiarValidaciones() {
  document.getElementById('categoria-nombre').classList.remove('is-invalid');
}