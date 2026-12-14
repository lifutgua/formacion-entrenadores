/**
 * Barra superior con navegación según el rol y botón para salir.
 * En celulares (≤ 720 px) la navegación pasa a una barra fija abajo, al alcance del pulgar,
 * y la barra superior deja de quedarse pegada para no quitar espacio de lectura.
 */
import { CONFIG } from '../config.js';
import { sesion } from '../sesion.js';
import { llamar, modoDemo } from '../api.js';
import { ir } from '../router.js';
import { esc, primerNombre } from '../ui.js';

const ICONOS = {
  inicio: '<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v10h13V10"/><path d="M10 20v-6h4v6"/>',
  perfil: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
  panel: '<path d="M4 20V10"/><path d="M10 20V4"/><path d="M16 20v-7"/><path d="M22 20H2"/>',
  usuarios: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c1-3.5 3.4-5.5 6.5-5.5s5.5 2 6.5 5.5"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7"/><path d="M18 14.8c1.8.7 3 2.4 3.6 5.2"/>',
  lecciones: '<path d="M4 5.5C6.5 4 9.5 4 12 5.5v14C9.5 18 6.5 18 4 19.5z"/><path d="M20 5.5C17.5 4 14.5 4 12 5.5v14c2.5-1.5 5.5-1.5 8 0z"/>',
  salir: '<path d="M15 4h4v16h-4"/><path d="M10 8l-4 4 4 4"/><path d="M6 12h10"/>'
};
const icono = n => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONOS[n]}</svg>`;

const MENUS = {
  usuario: [['/inicio', 'Inicio', 'inicio'], ['/perfil', 'Mi perfil', 'perfil']],
  seguimiento: [['/seguimiento', 'Panel', 'panel'], ['/perfil', 'Mi perfil', 'perfil']],
  admin: [['/admin', 'Usuarios', 'usuarios'], ['/seguimiento', 'Panel', 'panel'], ['/inicio', 'Lecciones', 'lecciones'], ['/perfil', 'Mi perfil', 'perfil']]
};

export function encabezado(activa) {
  const u = sesion.usuario() || {};
  const menu = MENUS[u.rol] || MENUS.usuario;
  return `${modoDemo ? '<div class="demo">Modo demo: los datos se guardan solo en este navegador y hay entrenadores de ejemplo.</div>' : ''}
  <header class="top"><div class="wrap">
    <a class="marca" href="#${sesion.inicio()}" aria-label="${esc(CONFIG.SIGLA)} · ${esc(CONFIG.NOMBRE)}, ir al inicio"><img src="${CONFIG.LOGO}" alt="" width="44" height="44"><span><b>${esc(CONFIG.SIGLA)}</b><small>${esc(CONFIG.NOMBRE)}</small></span></a>
    <nav class="menu" aria-label="Principal">${menu.map(([r, t, i]) => `<a href="#${r}" class="${activa === r ? 'activa' : ''}" ${activa === r ? 'aria-current="page"' : ''}>${icono(i)}<span>${t}</span></a>`).join('')}</nav>
    <div class="quien"><span>${esc(primerNombre(u.nombre))}</span><button type="button" data-salir aria-label="Salir de la plataforma">${icono('salir')}<span>Salir</span></button></div>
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
