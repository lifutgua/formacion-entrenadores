/** Barra superior con navegación según el rol y botón para salir. */
import { CONFIG } from '../config.js';
import { sesion } from '../sesion.js';
import { llamar, modoDemo } from '../api.js';
import { ir } from '../router.js';
import { esc, primerNombre } from '../ui.js';

const MENUS = {
  usuario: [['/inicio', 'Inicio'], ['/perfil', 'Mi perfil']],
  seguimiento: [['/seguimiento', 'Panel'], ['/perfil', 'Mi perfil']],
  admin: [['/admin', 'Usuarios'], ['/seguimiento', 'Panel'], ['/inicio', 'Lecciones'], ['/perfil', 'Mi perfil']]
};

export function encabezado(activa) {
  const u = sesion.usuario() || {};
  const menu = MENUS[u.rol] || MENUS.usuario;
  return `${modoDemo ? '<div class="demo">Modo demo: los datos se guardan solo en este navegador y hay entrenadores de ejemplo.</div>' : ''}
  <header class="top"><div class="wrap">
    <a class="marca" href="#${sesion.inicio()}" aria-label="${esc(CONFIG.SIGLA)} · ${esc(CONFIG.NOMBRE)}, ir al inicio"><img src="${CONFIG.LOGO}" alt="" width="44" height="44"><span><b>${esc(CONFIG.SIGLA)}</b><small>${esc(CONFIG.NOMBRE)}</small></span></a>
    <nav aria-label="Principal">${menu.map(([r, t]) => `<a href="#${r}" class="${activa === r ? 'activa' : ''}">${t}</a>`).join('')}</nav>
    <div class="quien"><span>${esc(primerNombre(u.nombre))}</span><button type="button" data-salir>Salir</button></div>
  </div></header>`;
}

export function montarEncabezado(raiz) {
  const b = raiz.querySelector('[data-salir]');
  if (!b) return;
  b.addEventListener('click', async () => {
    b.disabled = true;
    try { await llamar('salir'); } catch (e) { /* aunque falle, se cierra en este navegador */ }
    sesion.cerrar();
    ir('/entrar');
  });
}
