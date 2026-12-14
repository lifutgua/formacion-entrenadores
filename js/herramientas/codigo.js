/** Herramienta I2: código de conducta del entrenador, con firma. */
import { esc, fecha } from '../ui.js';
import { campo, salida, montarCopiar, v } from './base.js';

const todos = config => config.compromisos.flatMap(g => g.items);

export function texto(d, usuario, config) {
  d = d || {};
  const items = d.items || (config ? todos(config) : []);
  return `CÓDIGO DE CONDUCTA DEL ENTRENADOR
Club: ${v(d.club || (usuario && usuario.club))}

Yo, ${v(d.nombre || (usuario && usuario.nombre))}, me comprometo a:
${items.map(t => '• ' + t).join('\n')}

${d.firmado ? 'Firmado el ' + fecha(d.firmado) + '.' : 'Pendiente de firma.'}`;
}

export const listo = d => Boolean(d && d.firmado);

export function montar(el, ctx) {
  const lista = todos(ctx.config);
  const d = Object.assign({ marcados: [], nombre: ctx.usuario.nombre || '', club: ctx.usuario.club || '', firmado: '' }, ctx.datos);

  function dibujar() {
    let n = 0;
    el.innerHTML = `<div class="herr">
      <form class="form" autocomplete="off" onsubmit="return false">
        <div class="checklist">
          ${ctx.config.compromisos.map(g => `<div class="grupo">${esc(g.grupo)}</div>
            ${g.items.map(t => { const i = n++; return `<label><input type="checkbox" data-i="${i}" ${d.marcados.includes(i) ? 'checked' : ''} ${d.firmado ? 'disabled' : ''}><span>${esc(t)}</span></label>`; }).join('')}`).join('')}
        </div>
        <div class="pair">
          ${campo('nombre', 'Tu nombre completo', d.nombre, { max: 80 })}
          ${campo('club', 'Tu club', d.club, { max: 80 })}
        </div>
        ${d.firmado
          ? `<div class="firmado">Firmaste tu código el ${esc(fecha(d.firmado, true))}</div>
             <button type="button" class="ghost" data-editar>Modificar y volver a firmar</button>`
          : `<p class="note" id="faltan"></p><button type="button" data-firmar disabled>Firmar mi código</button>`}
      </form>
      ${salida()}
    </div>`;
    if (d.firmado) el.querySelectorAll('[data-campo]').forEach(i => { i.disabled = true; });
    montarCopiar(el, ctx);
    pintar();
  }

  function pintar() {
    el.querySelector('#hSalida').textContent = texto(Object.assign({}, d, { items: lista }), ctx.usuario);
    const b = el.querySelector('[data-firmar]');
    if (b) {
      const faltan = lista.length - d.marcados.length;
      b.disabled = faltan > 0 || d.nombre.trim().length < 3;
      el.querySelector('#faltan').textContent = faltan > 0 ? `Te faltan ${faltan} compromiso${faltan > 1 ? 's' : ''} por marcar.` : (d.nombre.trim().length < 3 ? 'Escribe tu nombre completo.' : 'Todo listo para firmar.');
    }
  }

  el.addEventListener('input', e => {
    if (d.firmado) return;
    if (e.target.dataset.i !== undefined) {
      d.marcados = [...el.querySelectorAll('[data-i]:checked')].map(x => Number(x.dataset.i));
    } else if (e.target.dataset.campo) {
      d[e.target.dataset.campo] = e.target.value;
    }
    pintar();
    ctx.guardar(Object.assign({}, d));
  });
  el.addEventListener('click', e => {
    if (e.target.closest('[data-firmar]')) {
      d.firmado = new Date().toISOString();
      ctx.guardar(Object.assign({}, d));
      dibujar();
    } else if (e.target.closest('[data-editar]')) {
      d.firmado = '';
      ctx.guardar(Object.assign({}, d));
      dibujar();
    }
  });
  dibujar();
}
