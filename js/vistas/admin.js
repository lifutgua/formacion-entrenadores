/** Administración de usuarios: crear cuentas (con cualquier rol), cambiar rol, activar o desactivar, asignar contraseña y eliminar. */
import { llamar } from '../api.js';
import { sesion } from '../sesion.js';
import { esc, fecha, hace, aviso, ocupado } from '../ui.js';
import { encabezado, montarEncabezado } from '../componentes/encabezado.js';
import { campoClave, montarCamposClave, campoCategorias, categoriasMarcadas, validarCuenta, campoNombreApellido, campoMunicipio, activarMayusculas, mayus } from '../componentes/formulario.js';

const ROLES = { usuario: 'Entrenador', seguimiento: 'Seguimiento', admin: 'Administrador' };

export async function render(el) {
  el.innerHTML = `${encabezado('/admin')}<main class="band"><div class="wrap"><p class="cargando">Cargando usuarios…</p></div></main>`;
  montarEncabezado(el);
  const datos = await llamar('panel');
  let usuarios = datos.usuarios;
  const yo = sesion.usuario();
  let filtro = '';

  const main = el.querySelector('main');
  main.innerHTML = `<div class="wrap">
    <div class="panel-cab">
      <div><h1>Usuarios</h1><p class="sub" style="margin:6px 0 0">Crea cuentas, cambia roles, desactiva o elimina cuentas y asigna una contraseña nueva a quien la olvidó.</p></div>
      <div class="row"><a class="btn ghost" href="#/seguimiento">Ir al panel</a><button type="button" data-nuevo>Crear cuenta</button></div>
    </div>
    <div class="filtros"><label style="flex:1;max-width:420px">Buscar<input type="search" id="buscar" placeholder="Nombre, usuario, club o municipio"></label></div>
    <p class="sub" id="cuenta" style="margin:10px 0 0"></p>
    <div class="tabla-wrap"><table class="tabla tarjetas">
      <thead><tr><th>Usuario</th><th>Club y municipio</th><th>Rol</th><th>Estado</th><th>Registro</th><th>Último acceso</th><th>Contraseña</th><th>Eliminar</th></tr></thead>
      <tbody id="filas"></tbody>
    </table></div>
    <p class="note" style="margin-top:10px"><b>Desactivar</b> cierra las sesiones de la cuenta y le impide entrar, pero conserva sus datos y su avance: se puede volver a activar. <b>Eliminar</b> borra para siempre la cuenta, su avance y su historial, y no se puede deshacer. Úsalo para cuentas de prueba o cuando un entrenador pida que borren sus datos.</p>
  </div>
  <dialog id="dlgNuevo"></dialog>
  <dialog id="dlgClave"></dialog>
  <dialog id="dlgEliminar"></dialog>`;

  const tbody = main.querySelector('#filas');
  function pintar() {
    const q = filtro.trim().toLowerCase();
    const fs = usuarios
      .filter(u => !q || [u.nombre, u.usuario, u.club, u.municipio].some(x => String(x || '').toLowerCase().includes(q)))
      .sort((a, b) => String(a.nombre).localeCompare(String(b.nombre), 'es'));
    main.querySelector('#cuenta').textContent = `${fs.length} de ${usuarios.length} cuentas.`;
    tbody.innerHTML = fs.map(u => {
      const propio = u.id === yo.id;
      return `<tr data-id="${esc(u.id)}">
        <td data-titulo><b>${esc(u.nombre)}</b><br><span class="note">${esc(u.usuario)}${propio ? ' · tú' : ''}</span></td>
        <td data-label="Club">${esc(u.club || '—')}<br><span class="note">${esc(u.municipio || '')}</span></td>
        <td data-label="Rol"><select data-rol aria-label="Rol de ${esc(u.nombre)}" ${propio ? 'disabled' : ''}>${Object.entries(ROLES).map(([k, t]) => `<option value="${k}" ${u.rol === k ? 'selected' : ''}>${t}</option>`).join('')}</select></td>
        <td data-label="Estado"><button type="button" class="ghost chico" data-estado ${propio ? 'disabled' : ''}>${u.estado === 'activo' ? 'Activa · desactivar' : 'Inactiva · activar'}</button></td>
        <td data-label="Registro">${fecha(u.creado)}</td>
        <td data-label="Último acceso">${u.ultimoAcceso ? hace(u.ultimoAcceso) : 'nunca'}</td>
        <td data-label="Contraseña"><button type="button" class="ghost chico" data-clave>Asignar nueva</button></td>
        <td data-label="Eliminar">${propio ? '<span class="note">—</span>' : `<button type="button" class="peligro chico" data-eliminar aria-label="Eliminar la cuenta de ${esc(u.nombre)}">Eliminar</button>`}</td>
      </tr>`;
    }).join('');
  }

  async function actualizar(id, cambios, control) {
    if (control) control.disabled = true;
    try {
      const r = await llamar('actualizarUsuario', { id, cambios });
      usuarios = usuarios.map(u => u.id === id ? r.usuario : u);
      aviso('Cambios guardados.', 'ok');
    } catch (e) { aviso(e.message, 'error'); }
    pintar();
  }

  main.querySelector('#buscar').addEventListener('input', e => { filtro = e.target.value; pintar(); });
  tbody.addEventListener('change', e => {
    if (!e.target.matches('[data-rol]')) return;
    const id = e.target.closest('tr').dataset.id;
    const u = usuarios.find(x => x.id === id);
    if (!confirm(`¿Cambiar el rol de ${u.nombre} a "${ROLES[e.target.value]}"?`)) { e.target.value = u.rol; return; }
    actualizar(id, { rol: e.target.value }, e.target);
  });
  tbody.addEventListener('click', e => {
    const tr = e.target.closest('tr');
    if (!tr) return;
    const u = usuarios.find(x => x.id === tr.dataset.id);
    if (e.target.closest('[data-estado]')) {
      const nuevo = u.estado === 'activo' ? 'inactivo' : 'activo';
      if (nuevo === 'inactivo' && !confirm(`¿Desactivar la cuenta de ${u.nombre}? No podrá entrar hasta que la actives de nuevo.`)) return;
      actualizar(u.id, { estado: nuevo }, e.target);
    }
    if (e.target.closest('[data-clave]')) abrirClave(u);
    if (e.target.closest('[data-eliminar]')) abrirEliminar(u);
  });

  // Eliminar cuenta (definitivo): hay que escribir el usuario para confirmar.
  const dlgEliminar = main.querySelector('#dlgEliminar');
  function abrirEliminar(u) {
    dlgEliminar.innerHTML = `<form method="dialog" novalidate>
      <h2>Eliminar cuenta</h2>
      <p style="margin:0">Vas a eliminar la cuenta de <b>${esc(u.nombre)}</b> (${esc(u.usuario)}). Se borrarán para siempre la cuenta, su avance en las lecciones, lo que guardó en las herramientas y su historial. <b>No se puede deshacer.</b></p>
      <p class="note" style="margin:0">Si solo quieres impedir que entre, cancela y usa "desactivar".</p>
      <label for="confirmar">Para confirmar, escribe el usuario: <b>${esc(u.usuario)}</b><input id="confirmar" autocomplete="off" autocapitalize="none" spellcheck="false"></label>
      <p class="error" id="errEliminar" role="alert"></p>
      <div class="row"><button type="submit" class="peligro" id="btnEliminar" disabled>Eliminar para siempre</button><button type="button" class="ghost" data-cerrar>Cancelar</button></div>
    </form>`;
    const campo = dlgEliminar.querySelector('#confirmar');
    const b = dlgEliminar.querySelector('#btnEliminar');
    campo.oninput = () => { b.disabled = campo.value.trim().toLowerCase() !== u.usuario; };
    dlgEliminar.querySelector('[data-cerrar]').onclick = () => dlgEliminar.close();
    dlgEliminar.querySelector('form').onsubmit = async ev => {
      ev.preventDefault();
      if (b.disabled) return;
      const err = dlgEliminar.querySelector('#errEliminar');
      ocupado(b, true, 'Eliminando…');
      try {
        await llamar('eliminarUsuario', { id: u.id, confirmar: u.usuario });
        usuarios = usuarios.filter(x => x.id !== u.id);
        dlgEliminar.close();
        pintar();
        aviso(`Cuenta ${u.usuario} eliminada.`, 'ok');
      } catch (e2) { err.textContent = e2.message; ocupado(b, false); }
    };
    dlgEliminar.showModal();
    campo.focus();
  }

  // Asignar contraseña
  const dlgClave = main.querySelector('#dlgClave');
  function abrirClave(u) {
    dlgClave.innerHTML = `<form method="dialog" novalidate>
      <h2>Nueva contraseña</h2>
      <p class="sub" style="margin:0">Para <b>${esc(u.nombre)}</b> (${esc(u.usuario)}). Se cerrarán sus sesiones abiertas. Entrégale la contraseña en persona o por un canal privado y pídele que la cambie en "Mi perfil".</p>
      ${campoClave('nueva', 'Contraseña nueva')}
      <p class="error" id="errClave" role="alert"></p>
      <div class="row"><button type="submit" value="ok" id="btnClave">Guardar</button><button type="button" class="ghost" data-cerrar>Cancelar</button></div>
    </form>`;
    montarCamposClave(dlgClave);
    dlgClave.querySelector('[data-cerrar]').onclick = () => dlgClave.close();
    dlgClave.querySelector('form').onsubmit = async ev => {
      ev.preventDefault();
      const nueva = dlgClave.querySelector('#nueva').value;
      const err = dlgClave.querySelector('#errClave');
      if (nueva.length < 8) { err.textContent = 'Mínimo 8 caracteres.'; return; }
      const b = dlgClave.querySelector('#btnClave');
      ocupado(b, true, 'Guardando…');
      try {
        await llamar('restablecerClave', { id: u.id, nueva });
        dlgClave.close();
        aviso(`Contraseña de ${u.usuario} actualizada.`, 'ok');
      } catch (e2) { err.textContent = e2.message; ocupado(b, false); }
    };
    dlgClave.showModal();
  }

  // Crear cuenta
  const dlgNuevo = main.querySelector('#dlgNuevo');
  main.querySelector('[data-nuevo]').addEventListener('click', () => {
    dlgNuevo.innerHTML = `<form method="dialog" novalidate>
      <h2>Crear cuenta</h2>
      <label for="nRol">Rol<select id="nRol">${Object.entries(ROLES).map(([k, t]) => `<option value="${k}">${t}</option>`).join('')}</select></label>
      <label for="nUsuario">Usuario<input id="nUsuario" autocapitalize="none" spellcheck="false" maxlength="30"></label>
      <div class="pair">${campoClave('nClave', 'Contraseña')}${campoClave('nClave2', 'Repite la contraseña')}</div>
      ${campoNombreApellido('n')}
      <div id="datosEntrenador" style="display:grid;gap:14px">
        <div class="pair"><label for="nClub">Club<input id="nClub" data-mayus autocapitalize="characters" maxlength="80"></label>${campoMunicipio('nMunicipio')}</div>
        ${campoCategorias([], 'nCat')}
      </div>
      <p class="note" style="margin:0">Las cuentas creadas por el administrador no pasan por la autorización de datos del registro: infórmale a la persona cómo se usarán sus datos.</p>
      <p class="error" id="errNuevo" role="alert"></p>
      <div class="row"><button type="submit" id="btnNuevo">Crear</button><button type="button" class="ghost" data-cerrar>Cancelar</button></div>
    </form>`;
    montarCamposClave(dlgNuevo);
    activarMayusculas(dlgNuevo);
    const f = dlgNuevo.querySelector('form');
    const rol = f.querySelector('#nRol');
    const extra = f.querySelector('#datosEntrenador');
    rol.onchange = () => { extra.style.display = rol.value === 'usuario' ? 'grid' : 'none'; };
    f.querySelector('[data-cerrar]').onclick = () => dlgNuevo.close();
    f.onsubmit = async ev => {
      ev.preventDefault();
      const d = {
        rol: rol.value,
        usuario: f.querySelector('#nUsuario').value.trim().toLowerCase(),
        clave: f.querySelector('#nClave').value,
        clave2: f.querySelector('#nClave2').value,
        nombres: mayus(f.querySelector('#nnombres').value.trim()),
        apellidos: mayus(f.querySelector('#napellidos').value.trim()),
        club: rol.value === 'usuario' ? mayus(f.querySelector('#nClub').value.trim()) : '',
        municipio: rol.value === 'usuario' ? f.querySelector('#nMunicipio').value : '',
        categorias: rol.value === 'usuario' ? categoriasMarcadas(f, 'nCat') : []
      };
      const err = f.querySelector('#errNuevo');
      err.textContent = validarCuenta(d, { sinClub: d.rol !== 'usuario' });
      if (err.textContent) return;
      const b = f.querySelector('#btnNuevo');
      ocupado(b, true, 'Creando…');
      try {
        const r = await llamar('crearUsuario', d);
        usuarios = usuarios.concat([r.usuario]);
        dlgNuevo.close();
        pintar();
        aviso(`Cuenta ${r.usuario.usuario} creada.`, 'ok');
      } catch (e2) { err.textContent = e2.message; ocupado(b, false); }
    };
    dlgNuevo.showModal();
  });

  pintar();
}
