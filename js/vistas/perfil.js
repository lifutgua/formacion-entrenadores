/** Perfil del usuario y cambio de contraseña. */
import { llamar } from '../api.js';
import { sesion } from '../sesion.js';
import { esc, fecha, ocupado, aviso } from '../ui.js';
import { encabezado, montarEncabezado } from '../componentes/encabezado.js';
import { campoClave, montarCamposClave } from '../componentes/formulario.js';

const NOMBRE_ROL = { usuario: 'Entrenador', seguimiento: 'Seguimiento', admin: 'Administrador' };

export function render(el) {
  const u = sesion.usuario();
  el.innerHTML = `${encabezado('/perfil')}
  <main class="band"><div class="wrap narrow" style="display:grid;gap:28px">
    <div>
      <h1>Mi perfil</h1>
      <div class="tiles" style="margin-top:18px">
        <div class="tile"><span>Nombre</span><b style="font-size:24px">${esc(u.nombre)}</b></div>
        <div class="tile"><span>Usuario</span><b style="font-size:24px">${esc(u.usuario)}</b></div>
        <div class="tile"><span>Rol</span><b style="font-size:24px">${esc(NOMBRE_ROL[u.rol] || u.rol)}</b></div>
      </div>
      ${u.rol === 'usuario' ? `<p style="margin-top:16px"><b>Club:</b> ${esc(u.club)} · <b>Municipio:</b> ${esc(u.municipio)}<br>
        <b>Categorías:</b> ${esc((u.categorias || []).join(', '))}</p>` : ''}
      <p class="note">Cuenta creada el ${fecha(u.creado)}. Si necesitas corregir tus datos, pídeselo al administrador de la plataforma.</p>
    </div>
    <form id="f" class="tarjeta" novalidate>
      <h2>Cambiar contraseña</h2>
      ${campoClave('actual', 'Contraseña actual', 'current-password')}
      ${campoClave('nueva', 'Contraseña nueva')}
      ${campoClave('nueva2', 'Repite la contraseña nueva')}
      <p class="error" id="err" role="alert"></p>
      <button class="btn" id="btn" type="submit">Guardar contraseña</button>
    </form>
  </div></main>`;
  montarEncabezado(el);
  montarCamposClave(el);

  const f = el.querySelector('#f');
  const err = el.querySelector('#err');
  const btn = el.querySelector('#btn');
  f.addEventListener('submit', async e => {
    e.preventDefault();
    err.textContent = '';
    if (f.nueva.value.length < 8) { err.textContent = 'La contraseña nueva debe tener al menos 8 caracteres.'; return; }
    if (f.nueva.value !== f.nueva2.value) { err.textContent = 'Las contraseñas nuevas no coinciden.'; return; }
    ocupado(btn, true, 'Guardando…');
    try {
      await llamar('cambiarClave', { actual: f.actual.value, nueva: f.nueva.value, nueva2: f.nueva2.value });
      f.reset();
      aviso('Contraseña actualizada.', 'ok');
    } catch (e2) {
      err.textContent = e2.message;
    }
    ocupado(btn, false);
  });
}
