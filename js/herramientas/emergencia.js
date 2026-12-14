/** Herramienta I4: protocolo de emergencia del escenario, con revisión del botiquín. */
import { esc } from '../ui.js';
import { campo, leerCampos, salida, montarCopiar, v } from './base.js';

export function texto(d, usuario, config) {
  d = d || {};
  const items = (config && config.botiquin) || [];
  const tiene = d.botiquin || [];
  const faltan = items.filter((_, i) => !tiene.includes(i));
  return `PROTOCOLO DE EMERGENCIA
Escenario: ${v(d.escenario)}
Dirección para el 123: ${v(d.direccion)}${d.referencia ? ' (referencia: ' + d.referencia + ')' : ''}

ROLES
Atiende al jugador: ${v(d.atiende)}
Llama al 123 y a la familia: ${v(d.llama)}
Se queda con el resto del grupo: ${v(d.grupo)}

CENTRO DE SALUD MÁS CERCANO
${v(d.centro)}${d.dirCentro ? ' · ' + d.dirCentro : ''}${d.telCentro ? ' · ' + d.telCentro : ''}

Avisar también a: ${v(d.directivo)}${d.telDirectivo ? ' · ' + d.telDirectivo : ''}

PASOS: proteger → revisar → avisar (123) → atender → informar a la familia y anotar.
Golpe en la cabeza con síntomas: sale y no vuelve ese día.
${items.length ? (faltan.length ? '\nFalta en el botiquín: ' + faltan.join(', ') + '.' : '\nBotiquín completo.') : ''}`;
}

export const listo = d => Boolean(d && d.escenario && d.direccion && d.llama && d.centro);

export function montar(el, ctx) {
  const items = ctx.config.botiquin || [];
  const d = Object.assign({ botiquin: [] }, ctx.datos);
  el.innerHTML = `<div class="herr">
    <form class="form" autocomplete="off" onsubmit="return false">
      <fieldset><legend>El escenario</legend>
        ${campo('escenario', 'Nombre del escenario', d.escenario, { placeholder: 'Ej.: cancha sintética del barrio', max: 100 })}
        ${campo('direccion', 'Dirección exacta (para dársela al 123)', d.direccion, { max: 140 })}
        ${campo('referencia', 'Punto de referencia', d.referencia, { placeholder: 'Ej.: frente a la iglesia, entrada por la calle 10', max: 140 })}
      </fieldset>
      <fieldset><legend>Roles</legend>
        ${campo('atiende', 'Quién atiende al jugador', d.atiende, { placeholder: 'Ej.: el entrenador', max: 80 })}
        ${campo('llama', 'Quién llama al 123 y a la familia', d.llama, { placeholder: 'Ej.: el asistente o el delegado', max: 80 })}
        ${campo('grupo', 'Quién se queda con el resto del grupo', d.grupo, { max: 80 })}
      </fieldset>
      <fieldset><legend>Ayuda cercana</legend>
        ${campo('centro', 'Centro de salud más cercano', d.centro, { max: 100 })}
        <div class="pair">
          ${campo('dirCentro', 'Dirección', d.dirCentro, { max: 120 })}
          ${campo('telCentro', 'Teléfono', d.telCentro, { tipo: 'tel', max: 30 })}
        </div>
        <div class="pair">
          ${campo('directivo', 'Directivo a quien avisar', d.directivo, { max: 80 })}
          ${campo('telDirectivo', 'Teléfono', d.telDirectivo, { tipo: 'tel', max: 30 })}
        </div>
      </fieldset>
      <fieldset><legend>Revisa tu botiquín: marca lo que tienes</legend>
        <div class="checklist">${items.map((t, i) => `<label><input type="checkbox" data-b="${i}" ${d.botiquin.includes(i) ? 'checked' : ''}><span>${esc(t)}</span></label>`).join('')}</div>
      </fieldset>
    </form>
    ${salida()}
  </div>`;
  const form = el.querySelector('form');
  const pintar = () => { el.querySelector('#hSalida').textContent = texto(d, ctx.usuario, ctx.config); };
  form.addEventListener('input', () => {
    Object.assign(d, leerCampos(form));
    d.botiquin = [...form.querySelectorAll('[data-b]:checked')].map(x => Number(x.dataset.b));
    pintar();
    ctx.guardar(Object.assign({}, d));
  });
  montarCopiar(el, ctx);
  pintar();
}
