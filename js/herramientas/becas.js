/**
 * Herramienta A9.2: ruta hacia una beca universitaria deportiva, por grado escolar, con los documentos que el
 * club ayuda a reunir. No se escriben aquí los datos del jugador.
 */
import { campo, leerCampos, salida, montarCopiar, v } from './base.js';
import { esc } from '../ui.js';

export const DOCUMENTOS = [
  { id: 'dLiga', t: 'Certificado de la liga sobre los torneos oficiales en que ha jugado' },
  { id: 'dClub', t: 'Constancia del club: años en el club, categorías, compromiso' },
  { id: 'dCarta', t: 'Carta de recomendación del entrenador' },
  { id: 'dVideo', t: 'Video de juego reciente' },
  { id: 'dNotas', t: 'Certificados de notas del colegio' },
  { id: 'dSaber', t: 'Resultado del Saber 11' },
  { id: 'dIngles', t: 'Examen de inglés (para estudiar en el exterior)', exterior: true }
];

function ruta(grado, destino) {
  const ext = destino !== 'colombia', col = destino !== 'exterior';
  const g = [];
  if (grado <= 9) g.push(['Hasta 9.°', ['Buenas notas desde ya: las becas piden promedio, no solo fútbol.', 'Jugar torneos oficiales de la liga, que son los que se pueden certificar.', ext ? 'Empezar con el inglés: es lo que más tiempo toma.' : null]]);
  if (grado <= 10) g.push(['10.°', [col ? 'Hacer la lista de universidades con programas para deportistas y averiguar sus requisitos y fechas.' : null, ext ? 'Averiguar las reglas de elegibilidad en la página oficial de la asociación universitaria y qué cursos del colegio cuentan; registrarse en el centro de elegibilidad de la NCAA si apunta a las divisiones I o II, y averiguar la traducción y evaluación de las notas, que suele tener costo.' : null, 'Grabar partidos para tener video reciente.']]);
  g.push(['11.°', ['Prepararse bien para el Saber 11: es requisito para entrar a la universidad en Colombia y pesa en muchas becas.', col ? 'Pedir a tiempo los certificados de la liga y del club, y presentarse a las convocatorias de las universidades.' : null, ext ? 'Presentar el examen de inglés que acepte cada universidad, contactar entrenadores universitarios con el perfil y el video, y revisar costos que la beca no cubre. Con visa de estudiante, no aceptar pagos sin averiguar antes con la universidad.' : null]]);
  return g.map(([t, xs]) => [t, xs.filter(Boolean)]);
}

export function texto(d, usuario) {
  d = d || {};
  const destino = d.destino || 'colombia';
  const grado = Number(String(d.grado || '').match(/\d+/)?.[0] || 0);
  const docs = DOCUMENTOS.filter(x => !(x.exterior && destino === 'colombia'));
  const tiene = docs.filter(x => d[x.id] === 'si');
  const a = [];
  if (!grado) a.push('Escribe el grado que cursa el jugador: la ruta depende de eso.');
  if (grado === 11) a.push('En 11.° el tiempo es corto: prioriza el Saber 11, los certificados y las fechas de inscripción de cada universidad.');
  if (grado > 11) a.push('Si el jugador ya terminó el colegio, revisa con cada universidad si todavía puede aplicar y con qué requisitos.');
  if (destino !== 'colombia' && d.dIngles !== 'si' && grado >= 10) a.push('Para estudiar en el exterior suelen pedir un examen de inglés, y prepararlo toma tiempo.');
  if (!d.universidades) a.push('Escribe al menos dos o tres universidades o programas para averiguar.');
  if (/agencia|asesor[ií]a|garantiz|asegura|100 ?%|pagar para|por adelantado|anticipo/i.test((d.universidades || '') + ' ' + (d.nota || ''))) a.push('Aparece una agencia o una garantía. Ninguna agencia puede garantizar una beca, y anunciarlo así puede ser publicidad engañosa (queja ante la Superintendencia de Industria y Comercio). Si cobra, que sea por escrito, con lo que incluye, y revísalo con la familia antes de pagar. El club no cobra por acompañar.');
  if (d.dLiga !== 'si' && grado >= 11) a.push('URGENTE: pide ya a la liga el certificado de torneos oficiales; en 11.° las convocatorias no esperan.');
  else if (d.dLiga !== 'si') a.push('Pide a la liga el certificado de torneos oficiales: es la prueba de la trayectoria deportiva que suelen pedir las universidades.');
  return `RUTA HACIA UNA BECA DEPORTIVA · ${v(d.club || (usuario && usuario.club))}
Destino: ${destino === 'colombia' ? 'universidades en Colombia' : destino === 'exterior' ? 'universidades en el exterior' : 'Colombia y el exterior'} · Grado actual: ${grado ? grado + '.°' : '[grado]'}
Acompaña desde el club: ${v(d.acompana, '[nombre]')}

PASOS POR GRADO
${grado ? ruta(grado, destino).map(([t, xs]) => t + '\n' + xs.map(x => '   - ' + x).join('\n')).join('\n') : '[Escribe el grado]'}

UNIVERSIDADES O PROGRAMAS PARA AVERIGUAR
${v(d.universidades, '[completar]')}
Por cada una: qué cubre la beca (matrícula completa o un porcentaje), qué promedio exige, si obliga a jugar en sus equipos y qué pasa si el jugador se lesiona o baja las notas.

DOCUMENTOS
${docs.map(x => `${d[x.id] === 'si' ? '[x]' : '[ ]'} ${x.t}`).join('\n')}
Listos: ${tiene.length} de ${docs.length}. Los documentos los guarda la familia; el club guarda solo copia de lo que expide (lección L6.1).

LO QUE HACE EL CLUB
- Expide su constancia y la carta del entrenador, y ayuda a pedir el certificado de la liga.
- Ayuda con el video, con autorización de la familia (lección L6.3).
- No cobra, no promete becas y no decide por la familia.${d.nota ? '\n\nNota: ' + d.nota : ''}${a.length ? '\n\nPARA REVISAR\n' + a.map(x => '! ' + x).join('\n') : ''}`;
}

export const listo = d => Boolean(d && d.club && d.acompana && d.grado && d.universidades);

export function montar(el, ctx) {
  const d = Object.assign({ club: ctx.usuario.club || '', destino: 'colombia' }, ctx.datos);
  const caja = x => `<label class="confirma"><input type="checkbox" id="${x.id}" ${d[x.id] === 'si' ? 'checked' : ''}><span>${esc(x.t)}</span></label>`;
  const radio = (val, t) => `<label class="confirma"><input type="radio" name="destino" value="${val}" ${d.destino === val ? 'checked' : ''}><span>${t}</span></label>`;
  el.innerHTML = `<div class="herr">
    <form class="form" autocomplete="off" onsubmit="return false">
      <div class="pair">
        ${campo('club', 'Club', d.club, { max: 80 })}
        ${campo('acompana', 'Quién acompaña desde el club', d.acompana, { max: 60 })}
      </div>
      ${campo('grado', 'Grado que cursa el jugador', d.grado, { max: 10, placeholder: 'Ej.: 10' })}
      <fieldset><legend>Dónde quiere estudiar</legend>${radio('colombia', 'En Colombia')}${radio('exterior', 'En el exterior')}${radio('ambos', 'Las dos opciones')}</fieldset>
      ${campo('universidades', 'Universidades o programas para averiguar (uno por línea)', d.universidades, { area: true, max: 400 })}
      <fieldset><legend>Documentos que ya tiene</legend>${DOCUMENTOS.map(caja).join('')}</fieldset>
      ${campo('nota', 'Nota (opcional)', d.nota, { max: 200 })}
    </form>
    ${salida()}
  </div>`;
  const form = el.querySelector('form');
  const pintar = () => { el.querySelector('#hSalida').textContent = texto(d, ctx.usuario); };
  const cambio = () => {
    Object.assign(d, leerCampos(form));
    DOCUMENTOS.forEach(x => { d[x.id] = form.querySelector('#' + x.id).checked ? 'si' : ''; });
    d.destino = form.querySelector('input[name="destino"]:checked').value;
    pintar();
    ctx.guardar(Object.assign({}, d));
  };
  form.addEventListener('input', cambio);
  form.addEventListener('change', cambio);
  montarCopiar(el, ctx);
  pintar();
}
