/**
 * Gráficos sencillos en HTML (sin librerías): columnas, barras horizontales y mapa de calor.
 * Un solo color por gráfico (una sola serie); el detalle de cada valor aparece al pasar el
 * cursor o al enfocar con el teclado, y cada gráfico trae su tabla de datos en "Ver datos".
 */
import { esc } from '../ui.js';

const fmt = n => Number(n || 0).toLocaleString('es-CO');

function techo(max) {
  if (max <= 4) return 4;
  const paso = Math.pow(10, Math.floor(Math.log10(max)));
  const m = [1, 2, 2.5, 5, 10].find(x => x * paso * 4 >= max) || 10;
  return m * paso * 4;
}

function tablaDatos(filas, cols) {
  return `<details><summary>Ver datos</summary><div class="tabla-wrap"><table class="tabla">
    <thead><tr>${cols.map((c, i) => `<th class="${i ? 'n' : ''}">${esc(c)}</th>`).join('')}</tr></thead>
    <tbody>${filas.map(f => `<tr>${f.map((v, i) => `<td class="${i ? 'n' : ''}">${esc(v)}</td>`).join('')}</tr>`).join('')}</tbody>
  </table></div></details>`;
}

/** datos: [{ etiqueta, valor, tt? }]; opciones: { titulo, unidad, cadaEtiqueta } */
export function columnas(datos, { titulo = '', unidad = '', cadaEtiqueta = 1 } = {}) {
  if (!datos.length || datos.every(x => !x.valor)) return '<p class="vacio">Todavía no hay datos para este gráfico.</p>';
  const max = techo(Math.max(...datos.map(x => x.valor)));
  const ticks = [0, 0.25, 0.5, 0.75, 1].map(f => Math.round(max * f));
  return `<div class="columnas" role="img" aria-label="${esc(titulo)}">
    <div class="ejey">${ticks.map(v => `<span style="bottom:${v / max * 100}%">${fmt(v)}</span>`).join('')}</div>
    <div class="area">
      ${ticks.slice(1).map(v => `<div class="linea" style="bottom:${v / max * 100}%"></div>`).join('')}
      ${datos.map(x => `<div class="col" tabindex="0" data-tt="${esc(x.tt || `${x.etiqueta}: ${fmt(x.valor)} ${unidad}`)}"><i style="height:${x.valor / max * 100}%"></i></div>`).join('')}
    </div>
    <div class="ejex">${datos.map((x, i) => `<span>${i % cadaEtiqueta === 0 ? esc(x.etiqueta) : ''}</span>`).join('')}</div>
  </div>${tablaDatos(datos.map(x => [x.etiqueta, fmt(x.valor)]), ['', unidad || 'Valor'])}`;
}

/** datos: [{ etiqueta, valor, texto?, tt? }]; texto es lo que se muestra a la derecha (por defecto el valor). */
export function barras(datos, { titulo = '', max = null, unidad = '' } = {}) {
  if (!datos.length) return '<p class="vacio">Todavía no hay datos para este gráfico.</p>';
  const m = max || Math.max(1, ...datos.map(x => x.valor));
  return `<div class="barras" role="img" aria-label="${esc(titulo)}">
    ${datos.map(x => `<div class="fila" tabindex="0" data-tt="${esc(x.tt || `${x.etiqueta}: ${x.texto || fmt(x.valor)} ${unidad}`)}">
      <span title="${esc(x.etiqueta)}">${esc(x.etiqueta)}</span>
      <span class="pista"><i style="width:${x.valor / m * 100}%"></i></span>
      <span class="valor">${esc(x.texto || fmt(x.valor))}</span>
    </div>`).join('')}
  </div>${tablaDatos(datos.map(x => [x.etiqueta, x.texto || fmt(x.valor)]), ['', unidad || 'Valor'])}`;
}

const DIAS = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];
const DIAS_LARGOS = ['lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo'];

/** matriz 7×24 (lunes primero). Escala de 5 niveles de un solo tono. */
export function mapaCalor(matriz, { titulo = '' } = {}) {
  const max = Math.max(0, ...matriz.flat());
  if (!max) return '<p class="vacio">Todavía no hay actividad registrada.</p>';
  const nivel = v => v === 0 ? 0 : Math.min(5, Math.ceil(v / max * 5));
  const horas = Array.from({ length: 24 }, (_, h) => `<span class="h">${h % 3 === 0 ? h : ''}</span>`).join('');
  const porDia = matriz.map(f => f.reduce((a, b) => a + b, 0));
  const porHora = Array.from({ length: 24 }, (_, h) => matriz.reduce((s, f) => s + f[h], 0));
  return `<div class="calor" role="img" aria-label="${esc(titulo)}">
    <span></span>${horas}
    ${matriz.map((f, d) => `<span>${DIAS[d]}</span>${f.map((v, h) => `<span class="c" data-n="${nivel(v)}" data-tt="${DIAS_LARGOS[d]}, ${h}:00 a ${h}:59 · ${fmt(v)} acciones"></span>`).join('')}`).join('')}
  </div>
  <div class="escala"><span>Menos</span>${[0, 1, 2, 3, 4, 5].map(n => `<i class="c" style="background:var(--sec-${n})"></i>`).join('')}<span>Más (máximo ${fmt(max)} acciones en una hora)</span></div>
  ${tablaDatos(DIAS_LARGOS.map((d, i) => [d, fmt(porDia[i])]).concat(porHora.map((v, h) => [`${h}:00`, fmt(v)]).filter(x => x[1] !== '0')), ['Día u hora', 'Acciones'])}`;
}

/** Activa los tooltips de todos los elementos [data-tt] dentro de raiz. Devuelve una función para quitarlos. */
export function activarTooltips(raiz) {
  let tt = document.querySelector('.tt');
  if (!tt) { tt = document.createElement('div'); tt.className = 'tt'; tt.setAttribute('role', 'tooltip'); document.body.appendChild(tt); }
  const mostrar = (el, x, y) => {
    tt.textContent = el.dataset.tt;
    tt.classList.add('visible');
    const r = tt.getBoundingClientRect();
    tt.style.left = Math.max(8, Math.min(innerWidth - r.width - 8, x - r.width / 2)) + 'px';
    tt.style.top = Math.max(8, y - r.height - 12) + 'px';
  };
  const ocultar = () => tt.classList.remove('visible');
  const mover = e => { const el = e.target.closest('[data-tt]'); if (el && raiz.contains(el)) mostrar(el, e.clientX, e.clientY); else ocultar(); };
  const foco = e => { const el = e.target.closest('[data-tt]'); if (el) { const r = el.getBoundingClientRect(); mostrar(el, r.left + r.width / 2, r.top); } };
  const toque = e => { const el = e.target.closest('[data-tt]'); if (el && raiz.contains(el)) { const r = el.getBoundingClientRect(); mostrar(el, r.left + r.width / 2, r.top); clearTimeout(toque.t); toque.t = setTimeout(ocultar, 2500); } };
  raiz.addEventListener('click', toque);
  raiz.addEventListener('mousemove', mover);
  raiz.addEventListener('mouseleave', ocultar);
  raiz.addEventListener('focusin', foco);
  raiz.addEventListener('focusout', ocultar);
  return () => { ocultar(); raiz.removeEventListener('click', toque); raiz.removeEventListener('mousemove', mover); raiz.removeEventListener('mouseleave', ocultar); raiz.removeEventListener('focusin', foco); raiz.removeEventListener('focusout', ocultar); };
}
