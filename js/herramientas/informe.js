/**
 * Herramienta A7.2: formato de informe de progreso para las familias (producto del capítulo A7) y agenda de
 * la reunión de padres. El formato es una plantilla en blanco: los datos de cada jugador no se escriben aquí.
 */
import { campo, leerCampos, salida, montarCopiar, v } from './base.js';
import { esc } from '../ui.js';

export const ASPECTOS = [
  { id: 'aAsistencia', t: 'Asistencia y puntualidad' },
  { id: 'aTecnica', t: 'Técnica: control, pase, conducción, remate' },
  { id: 'aJuego', t: 'Comprensión del juego' },
  { id: 'aFisico', t: 'Condición física, según la edad' },
  { id: 'aActitud', t: 'Actitud: esfuerzo, escucha, respeto' },
  { id: 'aGrupo', t: 'Compañerismo y trabajo en equipo' },
  { id: 'aValores', t: 'Valores del club (lección A1.1)' }
];

export function texto(d, usuario) {
  d = d || {};
  const asp = ASPECTOS.filter(x => d[x.id] === 'si').map(x => x.t);
  const pequenos = d.escala === 'palabras';
  const escala = pequenos ? '☐ Lo está aprendiendo  ☐ Lo hace a veces  ☐ Lo hace bien' : '1 = Empezando · 2 = En proceso · 3 = Lo logra · 4 = Lo domina';
  const temas = String(d.temas || '').split('\n').map(x => x.trim()).filter(Boolean);
  const a = [];
  if (asp.length < 3) a.push('Elige al menos tres aspectos, y no solo los del fútbol: la actitud y el grupo también se informan.');
  if (asp.length > 6) a.push('Con más de seis aspectos el informe se vuelve una planilla. Para las familias, menos es más.');
  if (/sub-?(7|8|9|10)\b|años? (5|6|7|8|9)/i.test(d.categoria || '') && !pequenos) a.push('Para los más pequeños, mejor una escala en palabras que con números: los números invitan a comparar.');
  if (/ranking|mejor del|peor|puesto|compar/i.test((d.temas || '') + (d.nota || ''))) a.push('Nada de rankings ni comparaciones entre jugadores, ni en el informe ni en la reunión.');
  if (!d.fechaReunion) a.push('Pon la fecha de la reunión de padres.');
  if (d.wayuu === 'si' && !d.apoyo) a.push('Escribe quién ayuda a explicar los temas en wayuunaiki.');
  return `INFORME DE PROGRESO · ${v(d.club || (usuario && usuario.club))}
Categoría: ${v(d.categoria, '[categoría]')} · Periodo: ${v(d.periodo, '[periodo]')}
Jugador o jugadora: ____________________  Entrenador: ${v(d.entrenador, '[nombre]')}

Asistencia: ___ de ___ entrenamientos

${asp.length ? asp.map(x => `${x}\n   ${escala}`).join('\n') : '[Elige los aspectos]'}

LO QUE MÁS HA MEJORADO
______________________________________________

LO QUE VAMOS A TRABAJAR (una o dos cosas)
______________________________________________

CÓMO PUEDE AYUDAR LA FAMILIA EN CASA
______________________________________________

${v(d.nota, 'Este informe se entrega en privado a cada familia. Si quiere conversarlo, pida una cita con el entrenador.')}

────────────────────────────────

REUNIÓN DE PADRES · ${v(d.categoria, '[categoría]')}
Fecha: ${v(d.fechaReunion, '[fecha]')} · Hora: ${v(d.horaReunion, '[hora]')} · Lugar: ${v(d.lugarReunion, '[lugar]')}
Duración: no más de una hora.

1. Bienvenida y para qué es la reunión (5 min).
2. Cómo va el grupo: lo que se ha trabajado y lo que viene, sin hablar de ningún jugador en particular (15 min).
3. Calendario: partidos, viajes, vacaciones (lección A2.1) (10 min).
${temas.length ? temas.map((t, i) => `${4 + i}. ${t}`).join('\n') : '4. [Temas del club. Al inicio de temporada: identidad (A1.1), pagos (A4.2), salida y comunicación (A2.3, L4.1), protección (L4.3), autorización de datos e imagen (L6.2)]'}
${4 + Math.max(temas.length, 1)}. Preguntas generales. Los casos de cada jugador se hablan aparte, con cita (lección A7.3).
${5 + Math.max(temas.length, 1)}. Acuerdos y fecha de la próxima reunión.

Se lleva lista de asistencia (se guarda en la carpeta del club, no se publica) y un acta corta con los acuerdos (lección A3.1).
A quien no pudo ir: resumen corto ${d.audio === 'si' ? 'en audio y por escrito' : 'por escrito'} por el grupo de familias.${d.wayuu === 'si' ? '\nApoyo en wayuunaiki: ' + v(d.apoyo, '[quién ayuda a explicar]') + '.' : ''} Los informes se entregan uno por uno, al final o en cita, nunca en voz alta; si una familia no lee con facilidad, se explican en persona o con nota de voz.${a.length ? '\n\nPARA REVISAR\n' + a.map(x => '! ' + x).join('\n') : ''}`;
}

export const listo = d => Boolean(d && d.categoria && d.periodo && d.entrenador && d.fechaReunion && ASPECTOS.filter(x => d[x.id] === 'si').length >= 3);

export function montar(el, ctx) {
  const d = Object.assign({ club: ctx.usuario.club || '', escala: 'numeros' }, ctx.datos);
  d._cat = d.categoria;
  const caja = x => `<label class="confirma"><input type="checkbox" id="${x.id}" ${d[x.id] === 'si' ? 'checked' : ''}><span>${esc(x.t)}</span></label>`;
  el.innerHTML = `<div class="herr">
    <form class="form" autocomplete="off" onsubmit="return false">
      <div class="pair">
        ${campo('club', 'Club', d.club, { max: 80 })}
        ${campo('entrenador', 'Entrenador', d.entrenador, { max: 60 })}
      </div>
      <div class="pair">
        ${campo('categoria', 'Categoría', d.categoria, { max: 40, placeholder: 'Ej.: Sub-11' })}
        ${campo('periodo', 'Periodo del informe', d.periodo, { max: 60, placeholder: 'Ej.: primer semestre de 2027' })}
      </div>
      <fieldset><legend>Aspectos del informe</legend>${ASPECTOS.map(caja).join('')}</fieldset>
      <fieldset><legend>Escala</legend>
        <label class="confirma"><input type="radio" name="escala" value="numeros" ${d.escala !== 'palabras' ? 'checked' : ''}><span>Números de 1 a 4</span></label>
        <label class="confirma"><input type="radio" name="escala" value="palabras" ${d.escala === 'palabras' ? 'checked' : ''}><span>En palabras (mejor para los más pequeños)</span></label>
      </fieldset>
      ${campo('nota', 'Nota al pie del informe (opcional)', d.nota, { max: 200 })}
      <div class="pair">
        ${campo('fechaReunion', 'Fecha de la reunión de padres', d.fechaReunion, { max: 40 })}
        ${campo('horaReunion', 'Hora', d.horaReunion, { max: 30 })}
      </div>
      ${campo('lugarReunion', 'Lugar', d.lugarReunion, { max: 80 })}
      ${campo('temas', 'Temas del club para la reunión (uno por línea)', d.temas, { area: true, max: 400 })}
      <label class="confirma"><input type="checkbox" id="audio" ${d.audio === 'si' ? 'checked' : ''}><span>Enviar también un resumen en audio a quien no pudo ir.</span></label>
      <label class="confirma"><input type="checkbox" id="wayuu" ${d.wayuu === 'si' ? 'checked' : ''}><span>Varias familias hablan wayuunaiki.</span></label>
      ${campo('apoyo', 'Quién ayuda a explicar en wayuunaiki', d.apoyo, { max: 80 })}
    </form>
    ${salida()}
  </div>`;
  const form = el.querySelector('form');
  const pintar = () => { el.querySelector('#hSalida').textContent = texto(d, ctx.usuario); };
  const cambio = () => {
    Object.assign(d, leerCampos(form));
    ASPECTOS.map(x => x.id).concat('audio', 'wayuu').forEach(id => { d[id] = form.querySelector('#' + id).checked ? 'si' : ''; });
    if (d._cat !== d.categoria) { d._cat = d.categoria; const m = String(d.categoria || '').match(/sub-?(\d+)/i); if (m) { const r = form.querySelector(`input[name="escala"][value="${Number(m[1]) < 11 ? 'palabras' : 'numeros'}"]`); if (r) r.checked = true; } }
    d.escala = form.querySelector('input[name="escala"]:checked').value;
    pintar();
    ctx.guardar(Object.assign({}, d));
  };
  form.addEventListener('input', cambio);
  form.addEventListener('change', cambio);
  montarCopiar(el, ctx);
  pintar();
}
