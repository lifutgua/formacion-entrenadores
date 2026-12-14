/**
 * Enrutador por hash: #/inicio, #/leccion/I2, #/leccion/I2?herramienta, #/seguimiento/usuario/ID...
 * Cada vista es un módulo con render(contenedor, parametros, consulta) que puede devolver una función de limpieza.
 */
import { sesion } from './sesion.js';
import { esc } from './ui.js';

const rutas = [];
let limpiar = null;

export function ruta(patron, vista, opciones = {}) {
  const claves = [];
  const re = new RegExp('^' + patron.replace(/:([a-zA-Z]+)/g, (_, k) => { claves.push(k); return '([^/]+)'; }) + '$');
  rutas.push({ re, claves, vista, opciones });
}

export function ir(path) {
  if (location.hash === '#' + path) resolver();
  else location.hash = '#' + path;
}

async function resolver() {
  const completo = decodeURIComponent(location.hash.slice(1)) || '/';
  const [path, consulta = ''] = completo.split('?');
  const u = sesion.usuario();

  if (path === '/' || path === '') return ir(u ? sesion.inicio() : '/entrar');
  const r = rutas.find(x => x.re.test(path));
  if (!r) return ir(u ? sesion.inicio() : '/entrar');
  if (!r.opciones.publica && !u) return ir('/entrar');
  if (r.opciones.publica && u) return ir(sesion.inicio());
  if (r.opciones.roles && !r.opciones.roles.includes(u.rol)) return ir(sesion.inicio());

  const m = path.match(r.re);
  const params = {};
  r.claves.forEach((k, i) => { params[k] = m[i + 1]; });

  if (typeof limpiar === 'function') { try { limpiar(); } catch (e) { console.error(e); } }
  limpiar = null;
  const app = document.getElementById('app');
  app.className = '';
  window.scrollTo(0, 0);
  try {
    limpiar = await r.vista.render(app, params, consulta);
  } catch (e) {
    console.error(e);
    app.innerHTML = `<div class="band"><div class="wrap narrow"><h2>Algo salió mal</h2>
      <p>${esc(e.message || 'Error desconocido')}</p><a class="btn" href="#/">Volver al inicio</a></div></div>`;
  }
}

export function iniciar() {
  window.addEventListener('hashchange', resolver);
  resolver();
}
