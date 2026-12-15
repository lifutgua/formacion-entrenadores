/**
 * Herramienta A4.2: política de pagos del club. Cuotas aprobadas, cómo y cuándo se paga, apoyos para quien no
 * puede pagar, pasos de cobro respetuosos y lo que el club nunca hace. Avisa si la política deja a un jugador
 * por fuera o expone a una familia.
 */
import { campo, leerCampos, salida, montarCopiar, v } from './base.js';
import { esc } from '../ui.js';

export const APOYOS = [
  { id: 'aHermanos', t: 'Descuento por hermanos' },
  { id: 'aBeca', t: 'Becas totales o parciales, con criterios escritos' },
  { id: 'aSocial', t: 'Cuota social para familias con dificultades' },
  { id: 'aTrabajo', t: 'La familia aporta con trabajo voluntario (logística, rifas autorizadas, mantenimiento)' },
  { id: 'aAcuerdo', t: 'Acuerdos de pago por cuotas cuando hay deudas' },
  { id: 'aPadrino', t: 'Padrinos o patrocinadores que cubren cupos' }
];

export const NUNCA = [
  'Dejar a un jugador sin entrenar o sin jugar por una deuda de su familia (lecciones L3.2 y L7.2).',
  'Publicar listas de morosos o hablar de deudas en el grupo de familias (lección L6.1).',
  'Cobrarle al jugador o hablarle a él de la deuda: se habla con el acudiente.',
  'Que el entrenador cobre en efectivo (lección A1.2).',
  'Cobrar cuotas distintas a las aprobadas por la asamblea (lección L2.3).'
];

export function alertas(d) {
  const a = [];
  if (!APOYOS.some(x => d[x.id] === 'si')) a.push('La política no ofrece ningún apoyo para quien no puede pagar. Elige al menos uno.');
  if (d.aBeca === 'si' && !d.criterios) a.push('Hay becas, pero no están escritos los criterios para darlas. Sin criterios, parecen favores.');
  if (!d.acta) a.push('Anota el acta de la asamblea que aprobó las cuotas.');
  if (d.canal && /entrenador|profe/i.test(d.canal)) a.push('El canal de pago menciona al entrenador. Los pagos los recibe la tesorería o van a la cuenta del club.');
  return a;
}

export function texto(d, usuario) {
  d = d || {};
  const club = v(d.club || (usuario && usuario.club));
  const apoyos = APOYOS.filter(x => d[x.id] === 'si').map(x => '• ' + x.t);
  const a = alertas(d);
  return `POLÍTICA DE PAGOS · ${club}

LAS CUOTAS
${v(d.cuotas, '[Inscripción, mensualidad y aportes para torneos, con su valor]')}
Aprobadas por la asamblea: ${v(d.acta, '[acta y fecha]')}. Se cobran ${v(d.meses, '[número]')} meses al año.

CÓMO Y CUÁNDO SE PAGA
• Fecha: ${v(d.fecha, '[ej.: los primeros 10 días de cada mes]')}
• Dónde: ${v(d.canal, '[cuenta del club o tesorería con recibo numerado]')}
• Cada pago tiene recibo numerado o soporte de la transferencia (lección A3.1).

SI UNA FAMILIA NO PUEDE PAGAR
${apoyos.length ? apoyos.join('\n') : '[Elige los apoyos del club]'}${d.criterios ? `\nCriterios para becas y cuota social: ${d.criterios}` : ''}
Las familias lo piden en privado a ${v(d.contacto, '[quién]')}, y la información se maneja con reserva.

SI HAY ATRASO
1. Recordatorio privado y amable al acudiente: ${v(d.paso1, '[ej.: a los 15 días]')}.
2. Conversación con el acudiente para entender qué pasa y ofrecer un apoyo o un acuerdo: ${v(d.paso2, '[ej.: al mes]')}.
3. Acuerdo de pago por escrito, con cuotas que la familia pueda cumplir.
Mientras tanto, el jugador sigue entrenando y jugando.

LO QUE EL CLUB NUNCA HACE
${NUNCA.map(x => '• ' + x).join('\n')}${a.length ? '\n\nPARA REVISAR\n' + a.map(x => '! ' + x).join('\n') : ''}`;
}

export const listo = d => Boolean(d && d.cuotas && d.acta && d.fecha && d.canal && APOYOS.some(x => d[x.id] === 'si'));

export function montar(el, ctx) {
  const d = Object.assign({ club: ctx.usuario.club || '' }, ctx.datos);
  const caja = x => `<label class="confirma"><input type="checkbox" id="${x.id}" ${d[x.id] === 'si' ? 'checked' : ''}><span>${esc(x.t)}</span></label>`;
  el.innerHTML = `<div class="herr">
    <form class="form" autocomplete="off" onsubmit="return false">
      ${campo('club', 'Club', d.club, { max: 80 })}
      ${campo('cuotas', 'Cuotas y valores', d.cuotas, { area: true, max: 300, placeholder: 'Ej.: Inscripción anual $___; mensualidad $___; aporte por torneo oficial $___' })}
      <div class="pair">
        ${campo('acta', 'Acta de la asamblea que las aprobó', d.acta, { max: 80 })}
        ${campo('meses', 'Meses que se cobra', d.meses, { tipo: 'number', max: 2 })}
      </div>
      <div class="pair">
        ${campo('fecha', 'Cuándo se paga', d.fecha, { max: 80 })}
        ${campo('canal', 'Dónde se paga', d.canal, { max: 120, placeholder: 'Ej.: transferencia a la cuenta del club o tesorería con recibo' })}
      </div>
      <fieldset><legend>Apoyos para quien no puede pagar</legend>
        ${APOYOS.map(caja).join('')}
        ${campo('criterios', 'Criterios para becas y cuota social', d.criterios, { area: true, max: 300, placeholder: 'Ej.: situación económica de la familia, hermanos en el club, compromiso con los entrenamientos' })}
        ${campo('contacto', 'A quién se le pide un apoyo', d.contacto, { max: 80 })}
      </fieldset>
      <div class="pair">
        ${campo('paso1', 'Recordatorio privado', d.paso1, { max: 60 })}
        ${campo('paso2', 'Conversación con la familia', d.paso2, { max: 60 })}
      </div>
    </form>
    ${salida()}
  </div>`;
  const form = el.querySelector('form');
  const pintar = () => { el.querySelector('#hSalida').textContent = texto(d, ctx.usuario); };
  const cambio = () => {
    Object.assign(d, leerCampos(form));
    APOYOS.forEach(x => { d[x.id] = form.querySelector('#' + x.id).checked ? 'si' : ''; });
    pintar();
    ctx.guardar(Object.assign({}, d));
  };
  form.addEventListener('input', cambio);
  form.addEventListener('change', cambio);
  montarCopiar(el, ctx);
  pintar();
}
