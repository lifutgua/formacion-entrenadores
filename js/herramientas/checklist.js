/**
 * Herramienta genérica: lista de verificación con tres estados por punto (listo / en trámite / falta).
 * Se configura desde la lección (herramienta: { tipo: 'checklist', ... }):
 *   tituloSalida  título del producto
 *   campos        [{ id, etiqueta, tipo?, placeholder?, ayuda? }]  datos generales (opcional)
 *   requeridos    ids de campos que deben estar llenos para dar el producto por listo (opcional)
 *   grupos        [{ nombre, items: [{ t, nota? }] }]  nota: qué hacer si falta
 *   vence         { campo, anos, meses, etiqueta } o una lista de ellos: calcula fechas a partir de un campo fecha (opcional; meses puede ser negativo)
 *   veredicto     función (resumen) → texto final (opcional). resumen: { si, tramite, no, sinMarcar, total }
 *   anexo         texto fijo que se agrega al final del producto, por ejemplo un formato para imprimir (opcional)
 */
import { esc } from '../ui.js';
import { campo, leerCampos, salida, montarCopiar, v } from './base.js';

const ESTADOS = [['si', 'Listo'], ['tramite', 'En trámite'], ['no', 'Falta']];
const MARCA = { si: '[✓]', tramite: '[~]', no: '[ ]' };

const clave = (g, i) => `${g}-${i}`;

/** Suma años a una fecha AAAA-MM-DD y la devuelve legible. */
export function sumarAnos(fecha, anos, meses = 0) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(fecha || '');
  if (!m) return '';
  const f = new Date(Number(m[1]) + anos, Number(m[2]) - 1 + meses, Number(m[3]));
  return f.toLocaleDateString('es-CO', { day: 'numeric', month: 'long', year: 'numeric' });
}

function resumen(d, config) {
  const r = { si: 0, tramite: 0, no: 0, sinMarcar: 0, total: 0 };
  (config.grupos || []).forEach((g, gi) => g.items.forEach((_, i) => {
    r.total++;
    const e = (d.e || {})[clave(gi, i)];
    if (e) r[e]++; else r.sinMarcar++;
  }));
  return r;
}

export function texto(d, usuario, config) {
  d = d || {};
  config = config || {};
  const r = resumen(d, config);
  const lineas = [config.tituloSalida || 'LISTA DE VERIFICACIÓN', `Club: ${v(d.club || (usuario && usuario.club))}`];
  (config.campos || []).forEach(c => { if (c.tipo !== 'date') lineas.push(`${c.etiqueta}: ${v(d[c.id])}`); else if (d[c.id]) lineas.push(`${c.etiqueta}: ${sumarAnos(d[c.id], 0)}`); });
  [].concat(config.vence || []).forEach(x => { if (d[x.campo]) lineas.push(`${x.etiqueta}: ${sumarAnos(d[x.campo], x.anos || 0, x.meses || 0)}`); });
  (config.grupos || []).forEach((g, gi) => {
    lineas.push('', g.nombre.toUpperCase());
    g.items.forEach((it, i) => {
      const e = (d.e || {})[clave(gi, i)];
      lineas.push(`${e ? MARCA[e] : '[?]'} ${it.t}${e && e !== 'si' && it.nota ? `\n    → ${it.nota}` : ''}`);
    });
  });
  lineas.push('', `Listo: ${r.si} de ${r.total} · En trámite: ${r.tramite} · Pendiente: ${r.no + r.sinMarcar}`);
  if (typeof config.veredicto === 'function' && !r.sinMarcar) lineas.push(config.veredicto(r, d));
  lineas.push('', '[✓] listo  [~] en trámite  [ ] falta  [?] sin revisar');
  if (config.anexo) lineas.push('', '────────────────────────────', config.anexo);
  return lineas.join('\n');
}

/** Listo cuando todos los puntos están marcados y los campos requeridos llenos. Necesita la config de la lección. */
export function listo(d, config) {
  if (!d || !d.e) return false;
  if (!config) return Object.keys(d.e).length > 0;
  const r = resumen(d, config);
  return r.sinMarcar === 0 && (config.requeridos || []).every(id => d[id] && String(d[id]).trim());
}

export function montar(el, ctx) {
  const config = ctx.config;
  const d = Object.assign({ club: ctx.usuario.club || '', e: {} }, ctx.datos);
  d.e = Object.assign({}, d.e);
  el.innerHTML = `<div class="herr">
    <form class="form" autocomplete="off" onsubmit="return false">
      ${campo('club', 'Club', d.club, { max: 80 })}
      ${(config.campos || []).map(c => campo(c.id, c.etiqueta, d[c.id], { tipo: c.tipo || 'text', placeholder: c.placeholder || '', max: c.max || 140 }) + (c.ayuda ? `<p class="note" style="margin:-6px 0 0">${esc(c.ayuda)}</p>` : '')).join('')}
      ${config.grupos.map((g, gi) => `<fieldset><legend>${esc(g.nombre)}</legend>
        <ul class="verif">${g.items.map((it, i) => {
          const k = clave(gi, i);
          return `<li>
            <p>${esc(it.t)}</p>
            <div class="estados" role="radiogroup" aria-label="${esc(it.t)}">${ESTADOS.map(([val, txt]) => `<label class="e-${val}"><input type="radio" name="e_${k}" value="${val}" ${d.e[k] === val ? 'checked' : ''}>${txt}</label>`).join('')}</div>
          </li>`;
        }).join('')}</ul>
      </fieldset>`).join('')}
    </form>
    ${salida()}
  </div>`;
  const form = el.querySelector('form');
  const pintar = () => { el.querySelector('#hSalida').textContent = texto(d, ctx.usuario, config); };
  form.addEventListener('input', ev => {
    Object.assign(d, leerCampos(form));
    if (ev.target.name && ev.target.name.startsWith('e_')) d.e[ev.target.name.slice(2)] = ev.target.value;
    pintar();
    ctx.guardar(Object.assign({}, d, { e: Object.assign({}, d.e) }));
  });
  montarCopiar(el, ctx);
  pintar();
}
