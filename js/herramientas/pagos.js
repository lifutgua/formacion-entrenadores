/**
 * Herramienta A4.2: política de pagos del club. Cuotas aprobadas, cómo y cuándo se paga, apoyos para quien no
 * puede pagar, pasos de cobro respetuosos y lo que el club nunca hace. Avisa si la política deja a un jugador
 * por fuera o expone a una familia.
 */
import { campo, leerCampos, salida, montarCopiar, v } from './base.js';
import { esc } from '../ui.js';

export const APOYOS = [
  { id: 'aHermanos', t: 'Descuento por hermanos' },
  { id: 'aBeca', t: 'Becas totales o parciales, con criterios escritos y revisión cada semestre' },
  { id: 'aSocial', t: 'Cuota social para familias con dificultades' },
  { id: 'aTrabajo', t: 'La familia aporta con trabajo voluntario ocasional (una jornada de mantenimiento, apoyo en un evento)' },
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
  if (d.canal && /personal|mi cuenta|mi nequi|mi daviplata/i.test(d.canal)) a.push('El canal de pago parece una cuenta personal. La plata va a una cuenta a nombre del club (lección L7.1).');
  if (/inter[eé]s|recargo|multa/i.test((d.cuotas || '') + (d.paso2 || '') + (d.otras || ''))) a.push('La política menciona intereses, recargos o multas. Solo se cobran si los aprobó la asamblea, y no deben dejar a un jugador por fuera.');
  if (/suspend|no (puede|podr[aá]) (jugar|entrenar)|desafili|retir/i.test((d.otras || '') + (d.paso2 || ''))) a.push('La política suspende o retira jugadores por mora. Con menores, la deuda no se usa para impedir que jueguen (lección L3.2).');
  if (d.aBeca === 'si' && /rendimiento|mejor|talento|goleador/i.test(d.criterios || '')) a.push('Los criterios de beca mencionan el rendimiento deportivo. Las becas de inclusión se dan por la situación de la familia, no por el talento.');
  if (d.aTrabajo === 'si') a.push('Recuerda: el trabajo de la familia es ocasional y, si implica estar con los jugadores, se registra como voluntario con consulta de inhabilidades (lecciones L4.1 y L8.1).');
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
3. Acuerdo de pago por escrito, con cuotas que la familia pueda cumplir y sin recargos que la asamblea no haya aprobado.
Mientras tanto, el jugador sigue entrenando y jugando.${d.otras ? `\n\nOTRAS REGLAS\n${d.otras}` : ''}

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
        ${campo('criterios', 'Criterios para becas y cuota social', d.criterios, { area: true, max: 300, placeholder: 'Ej.: grupo del Sisbén, hermanos en el club, una situación especial de la familia' })}
        ${campo('contacto', 'A quién se le pide un apoyo', d.contacto, { max: 80 })}
      </fieldset>
      <div class="pair">
        ${campo('paso1', 'Recordatorio privado', d.paso1, { max: 60 })}
        ${campo('paso2', 'Conversación con la familia', d.paso2, { max: 60 })}
      </div>
      ${campo('otras', 'Otras reglas (opcional: descuento por pago anticipado, etc.)', d.otras, { area: true, max: 300 })}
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
