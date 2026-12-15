/**
 * Herramienta A2.2: carta para solicitar el préstamo de una cancha a la alcaldía, al ente deportivo
 * municipal o a un colegio, con lo que el club ofrece a cambio y sus compromisos de cuidado.
 */
import { campo, leerCampos, salida, montarCopiar, v } from './base.js';
import { esc } from '../ui.js';

export const OFERTAS = [
  { id: 'oAseo', t: 'Hacer el aseo de la cancha y los camerinos después de cada uso' },
  { id: 'oMant', t: 'Aportar jornadas de mantenimiento (pintura de líneas, arreglo de mallas)' },
  { id: 'oEscuela', t: 'Abrir cupos sin costo para niños y niñas del barrio o del colegio' },
  { id: 'oEvento', t: 'Apoyar con jugadores y entrenadores los eventos deportivos de la entidad' },
  { id: 'oLogo', t: 'Reconocer a la entidad en el uniforme, las redes y los eventos del club' }
];

export function texto(d, usuario) {
  d = d || {};
  const club = v(d.club || (usuario && usuario.club));
  const ofertas = OFERTAS.filter(o => d[o.id] === 'si').map(o => '• ' + o.t);
  if (d.otraOferta) ofertas.push('• ' + d.otraOferta);
  return `${v(d.lugar, '[Municipio]')}, ${v(d.fecha, '[fecha]')}

Señores
${d.consejo === 'si' ? `Consejo Directivo\n${v(d.destinatario, '[nombre del colegio]')}` : v(d.destinatario, '[Alcaldía, ente deportivo municipal o colegio]')}
Atención: ${v(d.persona, d.consejo === 'si' ? '[rector o rectora, como presidente del consejo]' : '[nombre y cargo de quien decide]')}

Asunto: Solicitud de uso de ${v(d.escenario, '[nombre del escenario]')}

${club}, club de fútbol formativo con reconocimiento deportivo ${v(d.reconocimiento, '[número y fecha de la resolución]')}, solicita el uso de ${v(d.escenario, '[escenario]')} para entrenar a ${v(d.jugadores, '[número]')} jugadores de las categorías ${v(d.categorias, '[categorías]')}.

Horario solicitado: ${v(d.horario, '[días y horas]')}
Periodo: ${v(d.periodo, '[desde y hasta]')}

Solicitamos que el permiso se otorgue a nombre del club${d.consejo === 'si' ? ' y que su aprobación quede en el acta del Consejo Directivo, conforme al procedimiento que este haya establecido para el uso de las instalaciones' : ''}.

NUESTROS COMPROMISOS
• Un adulto responsable del club estará presente en cada sesión y responderá por el uso del escenario: ${v(d.responsable, '[nombre y teléfono]')}${d.suplente ? `; suplente: ${d.suplente}` : ''}. Nunca un solo adulto quedará a solas con un jugador.
• Usaremos solo el horario asignado y dejaremos el escenario como lo encontramos.
• Respetaremos el reglamento de uso del escenario y las indicaciones de la entidad.
• Los jugadores están cubiertos por la póliza de accidentes del club${d.poliza ? ` (${d.poliza})` : ''}.

LO QUE OFRECEMOS A CAMBIO
${ofertas.length ? ofertas.join('\n') : '[Elige al menos una propuesta]'}${d.frecuencia ? `\nFrecuencia: ${d.frecuencia}` : ''}

Adjuntamos copia de la resolución de reconocimiento deportivo${d.poliza ? ', de la póliza' : ''}, el listado de categorías y la hoja de identidad del club. Si la entidad exige póliza de responsabilidad civil, agradecemos que nos lo indique. Quedamos atentos a una reunión para acordar los detalles.

Atentamente,

${v(d.firma, '[nombre]')}
Representante legal de ${club}
${v(d.contacto, '[teléfono y correo del club]')}`;
}

export const listo = d => Boolean(d && d.destinatario && d.escenario && d.horario && d.responsable && OFERTAS.some(o => d[o.id] === 'si'));

export function montar(el, ctx) {
  const d = Object.assign({ club: ctx.usuario.club || '', lugar: ctx.usuario.municipio || '' }, ctx.datos);
  const caja = o => `<label class="confirma"><input type="checkbox" id="${o.id}" ${d[o.id] === 'si' ? 'checked' : ''}><span>${esc(o.t)}</span></label>`;
  el.innerHTML = `<div class="herr">
    <form class="form" autocomplete="off" onsubmit="return false">
      <div class="pair">
        ${campo('club', 'Club', d.club, { max: 80 })}
        ${campo('reconocimiento', 'Reconocimiento deportivo', d.reconocimiento, { max: 80, placeholder: 'Resolución número y fecha' })}
      </div>
      <div class="pair">
        ${campo('destinatario', 'A quién va dirigida (entidad o colegio)', d.destinatario, { max: 120, placeholder: 'Ej.: Instituto Municipal de Deportes' })}
        ${campo('persona', 'Persona que decide', d.persona, { max: 120, placeholder: 'Nombre y cargo' })}
      </div>
      <div class="pair">
        ${campo('escenario', 'Escenario', d.escenario, { max: 120 })}
        ${campo('horario', 'Días y horas', d.horario, { max: 120 })}
      </div>
      <div class="pair">
        ${campo('periodo', 'Periodo', d.periodo, { max: 80, placeholder: 'Ej.: febrero a noviembre de 2027' })}
        ${campo('jugadores', 'Número de jugadores', d.jugadores, { max: 10 })}
      </div>
      <div class="pair">
        ${campo('categorias', 'Categorías', d.categorias, { max: 80 })}
        ${campo('poliza', 'Póliza de accidentes (aseguradora y número)', d.poliza, { max: 80 })}
      </div>
      <label class="confirma"><input type="checkbox" id="consejo" ${d.consejo === 'si' ? 'checked' : ''}><span>Es un colegio público: dirigir la carta al consejo directivo.</span></label>
      <div class="pair">
        ${campo('responsable', 'Adulto responsable en cada sesión', d.responsable, { max: 120, placeholder: 'Nombre y teléfono' })}
        ${campo('suplente', 'Suplente', d.suplente, { max: 120, placeholder: 'Nombre y teléfono' })}
      </div>
      <fieldset><legend>Qué ofrece el club a cambio</legend>
        ${OFERTAS.map(caja).join('')}
        ${campo('otraOferta', 'Otra propuesta', d.otraOferta, { max: 200 })}
        ${campo('frecuencia', 'Con qué frecuencia', d.frecuencia, { max: 120, placeholder: 'Ej.: una jornada de mantenimiento al mes' })}
      </fieldset>
      <div class="pair">
        ${campo('lugar', 'Municipio', d.lugar, { max: 60 })}
        ${campo('fecha', 'Fecha de la carta', d.fecha, { max: 40 })}
      </div>
      <div class="pair">
        ${campo('firma', 'Quién firma', d.firma, { max: 80 })}
        ${campo('contacto', 'Contacto del club', d.contacto, { max: 120 })}
      </div>
    </form>
    ${salida()}
  </div>`;
  const form = el.querySelector('form');
  const pintar = () => { el.querySelector('#hSalida').textContent = texto(d, ctx.usuario); };
  const cambio = () => {
    Object.assign(d, leerCampos(form));
    OFERTAS.forEach(o => { d[o.id] = form.querySelector('#' + o.id).checked ? 'si' : ''; });
    d.consejo = form.querySelector('#consejo').checked ? 'si' : '';
    pintar();
    ctx.guardar(Object.assign({}, d));
  };
  form.addEventListener('input', cambio);
  form.addEventListener('change', cambio);
  montarCopiar(el, ctx);
  pintar();
}
