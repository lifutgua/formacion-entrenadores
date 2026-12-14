/** Creación de cuenta de entrenador. */
import { CONFIG } from '../config.js';
import { llamar } from '../api.js';
import { sesion } from '../sesion.js';
import { cargarProgreso } from '../estado.js';
import { ir } from '../router.js';
import { esc, ocupado } from '../ui.js';
import { campoClave, montarCamposClave, campoCategorias, categoriasMarcadas, validarCuenta, fuerzaClave, campoNombreApellido, campoMunicipio, activarMayusculas, mayus } from '../componentes/formulario.js';

export function render(el) {
  el.innerHTML = `<div class="auth">
    <section class="auth-arte band">
      <div class="liga"><img src="${CONFIG.LOGO}" alt="Escudo de la ${esc(CONFIG.LIGA)}" width="168" height="168"><div><b>${esc(CONFIG.SIGLA)}</b><span>${esc(CONFIG.LIGA)}</span><span class="marca">${esc(CONFIG.NOMBRE)}</span></div></div>
      <h1>Crea tu cuenta de entrenador</h1>
      <p class="lead">Empiezas por la inducción, el primer bloque, que es obligatorio (4 lecciones cortas). Después eliges tu ruta entre los bloques Legal, Administrativo y Deportivo.</p>
    </section>
    <section class="auth-form band">
      <form id="f" class="tarjeta ancha" novalidate>
        <h2>Tus datos</h2>
        <label for="usuario">Usuario<input id="usuario" name="usuario" autocomplete="username" autocapitalize="none" spellcheck="false" maxlength="30" required>
          <span class="note">Entre 3 y 30 caracteres: letras sin tildes, números, punto o guion. Ej.: juan.perez</span></label>
        <div class="pair">
          <div>${campoClave('clave', 'Contraseña')}<span class="medidor" id="fuerza"></span></div>
          ${campoClave('clave2', 'Repite la contraseña')}
        </div>
        ${campoNombreApellido()}
        <div class="pair">
          <label for="club">Nombre del club<input id="club" name="club" data-mayus autocapitalize="characters" maxlength="80" required></label>
          ${campoMunicipio()}
        </div>
        ${campoCategorias()}
        <label class="consent"><input type="checkbox" id="consentimiento" name="consentimiento">
          <span>Autorizo el tratamiento de mis datos personales (nombre, club, municipio, categorías, mi avance en la plataforma y lo que escribo en las herramientas de las lecciones) para fines de formación y seguimiento por parte del equipo de la liga, de acuerdo con la Ley 1581 de 2012. Puedo pedir que se actualicen o se eliminen en cualquier momento.</span></label>
        <p class="error" id="err" role="alert"></p>
        <button class="btn ancho" id="btn" type="submit">Crear cuenta</button>
        <p class="pie">¿Ya tienes cuenta? <a href="#/entrar">Entra aquí</a></p>
      </form>
    </section>
  </div>`;

  montarCamposClave(el);
  activarMayusculas(el);
  const f = el.querySelector('#f');
  const err = el.querySelector('#err');
  const btn = el.querySelector('#btn');
  f.clave.addEventListener('input', () => { el.querySelector('#fuerza').textContent = fuerzaClave(f.clave.value); });
  f.usuario.addEventListener('input', () => { f.usuario.value = f.usuario.value.toLowerCase().replace(/\s/g, ''); });

  f.addEventListener('submit', async e => {
    e.preventDefault();
    const d = {
      usuario: f.usuario.value.trim().toLowerCase(),
      clave: f.clave.value,
      clave2: f.clave2.value,
      nombres: mayus(f.nombres.value.trim()),
      apellidos: mayus(f.apellidos.value.trim()),
      club: mayus(f.club.value.trim()),
      municipio: f.municipio.value,
      categorias: categoriasMarcadas(f),
      consentimiento: f.consentimiento.checked
    };
    let msg = validarCuenta(d);
    if (!msg && !d.consentimiento) msg = 'Debes autorizar el tratamiento de tus datos para crear la cuenta.';
    err.textContent = msg;
    if (msg) return;
    ocupado(btn, true, 'Creando tu cuenta…');
    try {
      const r = await llamar('registrar', d);
      sesion.iniciar(r.token, r.usuario);
      cargarProgreso(r.progreso);
      ir('/inicio');
    } catch (e2) {
      err.textContent = e2.message;
      ocupado(btn, false);
    }
  });
}
