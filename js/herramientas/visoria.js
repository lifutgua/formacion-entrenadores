/**
 * Herramienta A6.2: visoría bien hecha. Convocatoria para las familias, plan del día, criterios de evaluación
 * y planilla, y qué se les dice a los que no quedan. Avisa si se cobra, si evalúa una sola persona o si no hay
 * criterios ni plan para los no seleccionados.
 */
import { campo, leerCampos, salida, montarCopiar, v } from './base.js';
import { esc } from '../ui.js';

export const CRITERIOS = [
  { id: 'kTecnica', t: 'Técnica: control, pase, conducción' },
  { id: 'kJuego', t: 'Comprensión del juego: ubicación, decisiones' },
  { id: 'kActitud', t: 'Actitud: esfuerzo, escucha, trato a los compañeros' },
  { id: 'kFisico', t: 'Condición física, según la edad' },
  { id: 'kPotencial', t: 'Potencial: cuánto puede mejorar con entrenamiento' }
];

export function texto(d, usuario) {
  d = d || {};
  const club = v(d.club || (usuario && usuario.club));
  const crit = CRITERIOS.filter(c => d[c.id] === 'si').map(c => c.t);
  const evaluadores = String(d.evaluadores || '').split(/[,\n]/).map(x => x.trim()).filter(Boolean);
  const a = [];
  if (/\$|\d{3}|cobr|pago|valor/i.test(d.costo || '') && !/gratis|sin costo|gratuit/i.test(d.costo || '')) a.push('La visoría parece tener costo. El club no cobra por probar a un jugador (lección A1.1).');
  if (evaluadores.length < 2) a.push('Que evalúen al menos dos personas: una sola opinión deja por fuera a buenos jugadores y genera desconfianza.');
  if (crit.length < 3) a.push('Elige al menos tres criterios, para que la decisión no dependa solo de la impresión del momento.');
  if (!d.noSeleccionados) a.push('Escribe qué se les dice a los que no quedan. Es la parte que más cuida la imagen del club.');
  if (!d.botiquin) a.push('Anota quién lleva el botiquín ese día (lección I4).');
  return `CONVOCATORIA
${club} invita a ${v(d.quienes, '[edades, niñas y niños]')} a la visoría del ${v(d.fecha, '[fecha]')}, de ${v(d.hora, '[hora]')}, en ${v(d.lugar, '[lugar]')}.
• ${v(d.costo, 'Sin costo')}.
• Inscripción previa con ${v(d.inscripcion, '[quién y cómo]')}. El acudiente firma la autorización para participar y para el tratamiento de los datos (lección L6.2), y acompaña al jugador o autoriza por escrito a otro adulto.
• Traer ropa deportiva, agua y gorra. ${d.extra || ''}
• El club no cobra por probar a nadie y no promete llevar jugadores a clubes profesionales ni al exterior (lecciones A1.1 y L9.3).

PLAN DEL DÍA
• Recepción y verificación de inscritos: ${v(d.recepcion, '[quién]')}
• Calentamiento y juegos por edades, y partidos reducidos donde todos juegan
• Evaluadores: ${evaluadores.length ? evaluadores.join(', ') : '[al menos dos]'}
• Botiquín y emergencias: ${v(d.botiquin, '[quién]')}
• Salida: cada jugador se va con su acudiente o el adulto autorizado (lección A2.3)

CRITERIOS (de 1 a 4)
${crit.length ? crit.map(c => '• ' + c).join('\n') : '[Elige los criterios]'}

PLANILLA DE EVALUACIÓN
N.º · Edad · ${crit.length ? crit.map(c => c.split(':')[0]).join(' · ') : '[criterios]'} · Observaciones · Evaluador
(Se identifica a cada jugador por número; los nombres van solo en la lista de inscripción, que guarda la secretaría.)

DESPUÉS DE LA VISORÍA
• Seleccionados: ${v(d.seleccionados, '[cuándo y cómo se avisa a la familia, y cuándo empiezan]')}
• No seleccionados: ${v(d.noSeleccionados, '[qué se les dice, con respeto y en privado, y qué opciones tienen]')}
• Las planillas se guardan solo el tiempo necesario y no se publican (lección L6.1).${a.length ? '\n\nPARA REVISAR\n' + a.map(x => '! ' + x).join('\n') : ''}`;
}

export const listo = d => Boolean(d && d.fecha && d.lugar && d.quienes && d.inscripcion && d.noSeleccionados && d.botiquin
  && String(d.evaluadores || '').split(/[,\n]/).filter(x => x.trim()).length >= 2 && CRITERIOS.filter(c => d[c.id] === 'si').length >= 3);

export function montar(el, ctx) {
  const d = Object.assign({ club: ctx.usuario.club || '', costo: 'Sin costo' }, ctx.datos);
  const caja = c => `<label class="confirma"><input type="checkbox" id="${c.id}" ${d[c.id] === 'si' ? 'checked' : ''}><span>${esc(c.t)}</span></label>`;
  el.innerHTML = `<div class="herr">
    <form class="form" autocomplete="off" onsubmit="return false">
      ${campo('club', 'Club', d.club, { max: 80 })}
      ${campo('quienes', 'A quiénes se convoca', d.quienes, { max: 120, placeholder: 'Ej.: niñas y niños nacidos entre 2014 y 2016' })}
      <div class="pair">
        ${campo('fecha', 'Fecha', d.fecha, { max: 40 })}
        ${campo('hora', 'Hora', d.hora, { max: 40 })}
      </div>
      <div class="pair">
        ${campo('lugar', 'Lugar', d.lugar, { max: 80 })}
        ${campo('costo', 'Costo', d.costo, { max: 60 })}
      </div>
      ${campo('inscripcion', 'Inscripción previa (con quién y cómo)', d.inscripcion, { max: 160, placeholder: 'Ej.: con la secretaria del club, en persona o al número del club' })}
      ${campo('extra', 'Otra indicación (opcional)', d.extra, { max: 160 })}
      <div class="pair">
        ${campo('recepcion', 'Quién recibe a los inscritos', d.recepcion, { max: 60 })}
        ${campo('botiquin', 'Quién lleva el botiquín', d.botiquin, { max: 60 })}
      </div>
      ${campo('evaluadores', 'Evaluadores (separados por coma)', d.evaluadores, { max: 160 })}
      <fieldset><legend>Criterios de evaluación</legend>${CRITERIOS.map(caja).join('')}</fieldset>
      ${campo('seleccionados', 'Qué pasa con los seleccionados', d.seleccionados, { area: true, max: 300 })}
      ${campo('noSeleccionados', 'Qué se les dice a los que no quedan', d.noSeleccionados, { area: true, max: 300, placeholder: 'Ej.: se les agradece en privado, se les dice en qué pueden mejorar y se les invita a la escuela o a la próxima visoría' })}
    </form>
    ${salida()}
  </div>`;
  const form = el.querySelector('form');
  const pintar = () => { el.querySelector('#hSalida').textContent = texto(d, ctx.usuario); };
  const cambio = () => {
    Object.assign(d, leerCampos(form));
    CRITERIOS.forEach(c => { d[c.id] = form.querySelector('#' + c.id).checked ? 'si' : ''; });
    pintar();
    ctx.guardar(Object.assign({}, d));
  };
  form.addEventListener('input', cambio);
  form.addEventListener('change', cambio);
  montarCopiar(el, ctx);
  pintar();
}
