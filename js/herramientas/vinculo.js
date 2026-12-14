/**
 * Herramienta L8.1: ficha de vinculación. A partir de cómo trabaja realmente la persona, señala si la relación
 * se parece a un voluntariado, a una prestación de servicios o a un contrato de trabajo (CST arts. 23 y 24;
 * Constitución art. 53), y lista las obligaciones del club en cada caso.
 */
import { campo, leerCampos, salida, montarCopiar, v } from './base.js';

/** Preguntas sí/no. senal: cuenta como señal de subordinación. */
export const PREGUNTAS = [
  { id: 'pPago', t: '¿Recibe pagos del club, distintos del reembolso de gastos con soportes?' },
  { id: 'pPeriodico', t: '¿Los pagos son fijos o periódicos (cada mes, cada semana o por cada partido)?' },
  { id: 'pHorario', t: '¿El club le fija el horario y los días en que debe estar?', senal: true },
  { id: 'pOrdenes', t: '¿El club le da órdenes sobre cómo hacer su trabajo y puede llamarle la atención?', senal: true },
  { id: 'pPersonal', t: '¿Tiene que hacerlo personalmente, sin poder mandar a otra persona?', senal: true },
  { id: 'pMes', t: '¿La relación dura o durará más de un mes?' },
  { id: 'pEntrenador', t: '¿Su labor es entrenar a los jugadores?' }
];

export function clasificar(d) {
  d = d || {};
  const sinResponder = PREGUNTAS.filter(p => d[p.id] !== 'si' && d[p.id] !== 'no').length;
  const senales = PREGUNTAS.filter(p => p.senal && d[p.id] === 'si').length;
  let tipo;
  if (d.pPago !== 'si') tipo = 'voluntario';
  else if (d.pHorario === 'si' || d.pOrdenes === 'si') tipo = 'trabajo';
  else tipo = 'servicios';
  return { tipo, senales, sinResponder };
}

const OBLIGACIONES = {
  voluntario: [
    'Acuerdo o compromiso escrito de voluntariado, con sus tareas y las reglas del club (lección L8.2).',
    'Reglamento de voluntariado visible y registro de voluntarios (Decreto 4290 de 2005, arts. 2 y 3).',
    'Si se le reembolsan gastos, solo contra soportes y nunca como una suma fija.',
    'Inclúyelo en la póliza de accidentes del club (lección L5.2).'
  ],
  servicios: [
    'Contrato de prestación de servicios por escrito, con objeto, valor, plazo y entregables (lección L8.2).',
    'Que trabaje con autonomía: sin horario impuesto ni órdenes sobre cómo hacer su trabajo.',
    'Pide la planilla de seguridad social antes de cada pago. Si gana un salario mínimo o más, cotiza salud y pensión sobre el 40% del valor mensual (Ley 2277 de 2022, art. 89); si gana menos, revisa el caso con el contador.',
    'Si el contrato dura más de un mes, el club lo afilia a la ARL (Ley 1562 de 2012, art. 2).',
    'Documento soporte o factura de cada pago, y retención si corresponde (lección L7.3).'
  ],
  trabajo: [
    'Contrato de trabajo. Es a término indefinido salvo que se pacte por escrito uno a término fijo o por obra (Código Sustantivo del Trabajo, arts. 46 y 47, modificados por la Ley 2466 de 2025).',
    'Afiliación a salud, pensión y ARL, y pago de prestaciones sociales. El contador te dice qué otros aportes aplican.',
    'Salario no inferior al mínimo, o proporcional si trabaja tiempo parcial. Mínimo 2026: $1.750.905.',
    'Si se termina sin justa causa, hay indemnización (art. 64). Consulta con un abogado o contador laboral.'
  ]
};

const NOMBRE = {
  voluntario: 'VOLUNTARIADO',
  servicios: 'PRESTACIÓN DE SERVICIOS',
  trabajo: 'CONTRATO DE TRABAJO'
};

export function texto(d, usuario) {
  d = d || {};
  const r = clasificar(d);
  const resp = PREGUNTAS.map(p => `${d[p.id] === 'si' ? '[sí]' : d[p.id] === 'no' ? '[no]' : '[?] '} ${p.t}`).join('\n');
  const obligaciones = OBLIGACIONES[r.tipo].map(x => '• ' + x).join('\n');
  const extra = [];
  if (r.tipo === 'servicios' && r.senales >= 1 && d.pPersonal === 'si' && d.pPeriodico === 'si')
    extra.push('Ojo: pagos periódicos y trabajo personal se acercan a un contrato de trabajo. Si además aparecen horario u órdenes, lo es.');
  if (r.tipo === 'voluntario' && d.pHorario === 'si' && d.pOrdenes === 'si')
    extra.push('Ojo: si algún día empieza a recibir pagos periódicos, con este horario y estas órdenes sería un contrato de trabajo.');
  if (r.tipo === 'trabajo' && d.pPeriodico === 'si' && d.pHorario === 'si' && d.pOrdenes === 'si')
    extra.push('Con pago periódico, horario impuesto y órdenes, probablemente es una relación laboral aunque se llame de otra forma. Consulta con un abogado laboral.');
  if (d.pEntrenador === 'si')
    extra.push('Como entrena, verifica su inscripción en el Registro de Entrenadores Deportivos del COCED (Ley 2210 de 2022, art. 7) y su consulta en el registro de inhabilidades (lección L4.1).');
  return `FICHA DE VINCULACIÓN
Club: ${v(d.club || (usuario && usuario.club))}
Persona: ${v(d.nombre)}
Rol: ${v(d.rol)}

CÓMO TRABAJA EN LA REALIDAD
${resp}

${r.sinResponder ? `Faltan ${r.sinResponder} respuestas para orientar el tipo de vínculo.` : `TIPO DE VÍNCULO QUE CORRESPONDE: ${NOMBRE[r.tipo]}
Lo que cuenta es cómo se trabaja, no el nombre del papel (Código Sustantivo del Trabajo, arts. 23 y 24; Constitución, art. 53).

LO QUE DEBE HACER EL CLUB
${obligaciones}${extra.length ? '\n\n' + extra.join('\n') : ''}`}

Esta ficha orienta; no reemplaza la asesoría de un abogado o contador laboral.`;
}

export const listo = d => Boolean(d && d.nombre && d.rol && clasificar(d).sinResponder === 0);

export function montar(el, ctx) {
  const d = Object.assign({ club: ctx.usuario.club || '' }, ctx.datos);
  const pregunta = p => `<fieldset class="pregunta-sn"><legend>${p.t}</legend>
      <label><input type="radio" name="${p.id}" value="si" ${d[p.id] === 'si' ? 'checked' : ''}> Sí</label>
      <label><input type="radio" name="${p.id}" value="no" ${d[p.id] === 'no' ? 'checked' : ''}> No</label>
    </fieldset>`;
  el.innerHTML = `<div class="herr">
    <form class="form" autocomplete="off" onsubmit="return false">
      <div class="pair">
        ${campo('club', 'Club', d.club, { max: 80 })}
        ${campo('nombre', 'Persona', d.nombre, { max: 80, placeholder: 'Nombre o iniciales' })}
      </div>
      ${campo('rol', 'Rol en el club', d.rol, { max: 80, placeholder: 'Ej.: entrenador sub-13, utilero, preparador físico' })}
      <p class="note">Responde según lo que pasa en la realidad, no según lo que dice el papel.</p>
      ${PREGUNTAS.map(pregunta).join('')}
    </form>
    ${salida()}
  </div>`;
  const form = el.querySelector('form');
  const pintar = () => { el.querySelector('#hSalida').textContent = texto(d, ctx.usuario); };
  const cambio = () => {
    Object.assign(d, leerCampos(form));
    PREGUNTAS.forEach(p => { const m = form.querySelector(`input[name="${p.id}"]:checked`); d[p.id] = m ? m.value : ''; });
    pintar();
    ctx.guardar(Object.assign({}, d));
  };
  form.addEventListener('input', cambio);
  form.addEventListener('change', cambio);
  montarCopiar(el, ctx);
  pintar();
}
