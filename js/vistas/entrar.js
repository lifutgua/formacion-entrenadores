/** Pantalla de inicio de sesión. */
import { CONFIG } from '../config.js';
import { llamar, modoDemo } from '../api.js';
import { sesion } from '../sesion.js';
import { cargarProgreso } from '../estado.js';
import { ir } from '../router.js';
import { esc, ocupado } from '../ui.js';
import { campoClave, montarCamposClave } from '../componentes/formulario.js';

export function render(el) {
  el.innerHTML = `<div class="auth">
    <section class="auth-arte band">
      <div class="liga"><img src="${CONFIG.LOGO}" alt="Escudo de la ${esc(CONFIG.LIGA)}" width="168" height="168"><div><b>${esc(CONFIG.SIGLA)}</b><span>${esc(CONFIG.LIGA)}</span><span class="marca">${esc(CONFIG.NOMBRE)}</span></div></div>
      <h1>Formación práctica para entrenadores de fútbol formativo</h1>
      <p class="lead">Lecciones de 10 minutos para el día a día del club: la cancha, las familias y la gestión. Aprendes hoy y lo aplicas en el próximo entrenamiento.</p>
    </section>
    <section class="auth-form band">
      <form id="f" class="tarjeta" novalidate>
        <h2>Entrar</h2>
        ${modoDemo ? `<div class="aviso-demo"><b>Modo demo.</b> Prueba con estas cuentas (contraseña <code>demo1234</code>):
          <code>entrenador</code>, <code>seguimiento</code> o <code>admin</code>. También puedes crear una cuenta nueva.</div>` : ''}
        <label for="usuario">Usuario<input id="usuario" autocomplete="username" autocapitalize="none" spellcheck="false" required></label>
        ${campoClave('clave', 'Contraseña', 'current-password')}
        <p class="error" id="err" role="alert"></p>
        <button class="btn ancho" id="btn" type="submit">Entrar</button>
        <p class="pie">¿No tienes cuenta? <a href="#/registro">Crea tu cuenta</a></p>
        <p class="pie note">¿Olvidaste tu contraseña? Pídele al administrador de la plataforma que te asigne una nueva.</p>
      </form>
    </section>
  </div>`;

  montarCamposClave(el);
  const f = el.querySelector('#f');
  const err = el.querySelector('#err');
  const btn = el.querySelector('#btn');
  if (matchMedia('(min-width: 900px) and (pointer: fine)').matches) el.querySelector('#usuario').focus();

  f.addEventListener('submit', async e => {
    e.preventDefault();
    err.textContent = '';
    const usuario = f.usuario.value.trim();
    const clave = f.clave.value;
    if (!usuario || !clave) { err.textContent = 'Escribe tu usuario y tu contraseña.'; return; }
    ocupado(btn, true, 'Entrando…');
    try {
      const r = await llamar('entrar', { usuario, clave });
      sesion.iniciar(r.token, r.usuario);
      cargarProgreso(r.progreso);
      ir(sesion.inicio());
    } catch (e2) {
      err.textContent = e2.message;
      ocupado(btn, false);
    }
  });
}
