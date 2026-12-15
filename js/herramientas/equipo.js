/**
 * Herramienta A10.1: plan del cuerpo técnico (acuerdos comunes, reunión, acompañamiento y cuidado del equipo).
 */
import { campo, leerCampos, salida, montarCopiar, v } from './base.js';
import { esc } from '../ui.js';

export const ACUERDOS = [
  { id: 'aMetodo', t: 'Una forma común de entrenar, con el plan de la temporada (lección A2.1)' },
  { id: 'aMinutos', t: 'El criterio de minutos de las categorías formativas, igual para todos (lección A7.1)' },
  { id: 'aTrato', t: 'El código de conducta y entrenar sin maltrato (lecciones I2 y L4.2)' },
  { id: 'aComunica', t: 'Con las familias, por los canales del club; nada de chats privados con jugadores (lección L4.1)' },
  { id: 'aAsistencia', t: 'Asistencia y faltas con el mismo formato y criterio (lección A3.1)' }
];

export const CUIDADO = [
  { id: 'cVerif', t: 'Todos están verificados en la consulta de inhabilidades, actualizada cada cuatro meses (lección L4.1).', falta: 'Verifica a todos los entrenadores y actualiza la consulta cada cuatro meses (lección L4.1). Sin eso, nadie entrena.' },
  { id: 'cRegistro', t: 'Todos están inscritos en el Registro de Entrenadores Deportivos del COCED, con tarjeta o registro provisional (lecciones L4.1 y L8.1).', falta: 'Revisa que cada entrenador esté inscrito en el Registro de Entrenadores Deportivos: es un requisito para ejercer (Ley 2210 de 2022; lecciones L4.1 y L8.1).' },
  { id: 'cVinculo', t: 'La vinculación de cada uno está definida y por escrito (lecciones L8.1 y L8.2).', falta: 'Define por escrito cómo está vinculado cada entrenador: voluntario, contratista o trabajador (lecciones L8.1 y L8.2).' },
  { id: 'cCurso', t: 'Además de lo obligatorio, tienen un plan de formación: este curso, los cursos de la liga.', falta: 'Ponle un plan de formación al cuerpo técnico: que cada entrenador sepa qué curso le toca este semestre.' },
  { id: 'cObserva', t: 'Se observan sesiones entre compañeros para aprender, no para vigilar.', falta: 'Agenda observaciones de sesiones: es la forma más barata de que el cuerpo técnico mejore.' },
  { id: 'cReconoce', t: 'El club reconoce el trabajo de sus entrenadores.', falta: 'Reconoce el trabajo: un agradecimiento en la reunión de padres, una camiseta, un curso pagado. Un voluntario que se siente invisible se va.' }
];

export function leerCategorias(t) {
  return String(t || '').split('\n').map(x => x.trim()).filter(Boolean).map(x => {
    const i = x.indexOf(':');
    return i < 0 ? { cat: x, quien: '' } : { cat: x.slice(0, i).trim(), quien: x.slice(i + 1).trim() };
  });
}

export function texto(d, usuario) {
  d = d || {};
  const acu = ACUERDOS.filter(x => d[x.id] === 'si');
  const cats = leerCategorias(d.categorias);
  const a = [];
  CUIDADO.forEach(x => { if (d[x.id] !== 'si') a.push(x.falta); });
  if (acu.length < 3) a.push('Elige al menos tres acuerdos comunes: sin ellos, cada categoría es un club distinto.');
  const sin = cats.filter(c => !c.quien).map(c => c.cat);
  if (sin.length) a.push('Categorías sin entrenador: ' + sin.join(', ') + '.');
  const cuenta = {}, nombre = {};
  cats.forEach(c => c.quien.split(/,| y /).map(x => x.trim()).filter(Boolean).forEach(n => { const k = n.toLowerCase(); cuenta[k] = (cuenta[k] || 0) + 1; nombre[k] = n; }));
  const muchas = Object.keys(cuenta).filter(n => cuenta[n] > 2).map(n => nombre[n]);
  if (muchas.length) a.push('Hay entrenadores con más de dos categorías (' + muchas.join(', ') + '). Si faltan, se caen varias a la vez: busca un asistente (lección A1.2).');
  if (cats.length && cats.every(c => !/,| y /.test(c.quien))) a.push('Cada categoría tiene un solo adulto. Como referencia, que haya dos adultos verificados en cada sesión, o al menos alguien que pueda reemplazar (lecciones L4.1 y A1.2).');
  if (/año|semestre/i.test(d.frecuencia || '')) a.push('Una reunión por semestre o por año es muy poco para coordinar. Como referencia, una al mes.');
  if (!cats.length) a.push('Escribe las categorías y sus entrenadores.');
  return `PLAN DEL CUERPO TÉCNICO · ${v(d.club || (usuario && usuario.club))}
Coordinación deportiva: ${v(d.coordinador, '[nombre]')}

CATEGORÍAS Y RESPONSABLES
${cats.length ? cats.map(c => `- ${c.cat}: ${c.quien || '[sin entrenador]'}`).join('\n') : '[completar]'}

LO QUE TODOS HACEMOS IGUAL
${acu.length ? acu.map(x => '- ' + x.t).join('\n') : '[Elige los acuerdos]'}

REUNIÓN DEL CUERPO TÉCNICO · ${v(d.frecuencia, '[frecuencia]')} · ${v(d.dia, '[día y hora]')}
Una hora como máximo:
1. Cómo van las categorías: asistencia, avances y dificultades (15 min).
2. Un tema de formación: una lección del curso, un ejercicio, un caso (20 min).
3. Lo que viene: partidos, viajes, eventos del calendario (10 min).
4. Qué necesita cada uno: material, apoyo, un reemplazo (10 min).
5. Acuerdos con responsable y fecha, en un acta corta (5 min).
Los casos de un jugador o de una familia se hablan con respeto y solo entre quienes lo necesitan.

ACOMPAÑAMIENTO
- Cada mes, la coordinación u otro entrenador observa una sesión de cada categoría.
- Después, una conversación corta y en privado: algo que funcionó, una cosa para ajustar.
- Se revisa que haya otro adulto verificado en la sesión: nadie se queda a solas con un jugador (lección L4.1).
- La consulta de inhabilidades se repite cada cuatro meses para todos (lección L4.1).
- Nunca se corrige a un entrenador delante de los jugadores o de las familias.

CUANDO ALGUIEN NO CUMPLE
1. Conversación en privado, con hechos concretos y escuchando su versión. Lo personal que cuente no va al acta.
2. Un acuerdo escrito, con fecha para revisarlo.
3. Si no cambia, la directiva decide según cómo está vinculado: reglamento de voluntariado y acuerdo, o contrato (lecciones L8.1 a L8.3).
Gritar instrucciones se corrige con estos pasos. Insultar, humillar, amenazar o tocar con violencia a un jugador es maltrato: no se espera; ruta de protección y separación preventiva (lecciones L4.2 y L4.3).${a.length ? '\n\nPARA REVISAR\n' + a.map(x => '! ' + x).join('\n') : ''}`;
}

export const listo = d => Boolean(d && d.club && d.coordinador && d.frecuencia && leerCategorias(d.categorias).length && ACUERDOS.filter(x => d[x.id] === 'si').length >= 3 && d.cVerif === 'si' && d.cRegistro === 'si');

export function montar(el, ctx) {
  const d = Object.assign({ club: ctx.usuario.club || '' }, ctx.datos);
  const caja = x => `<label class="confirma"><input type="checkbox" id="${x.id}" ${d[x.id] === 'si' ? 'checked' : ''}><span>${esc(x.t)}</span></label>`;
  const ids = ACUERDOS.concat(CUIDADO).map(x => x.id);
  el.innerHTML = `<div class="herr">
    <form class="form" autocomplete="off" onsubmit="return false">
      <div class="pair">
        ${campo('club', 'Club', d.club, { max: 80 })}
        ${campo('coordinador', 'Coordinación deportiva', d.coordinador, { max: 60 })}
      </div>
      ${campo('categorias', 'Categorías y entrenadores (una por línea, “Categoría: nombres”)', d.categorias, { area: true, max: 500, placeholder: 'Sub-9: Luis y Marta\nSub-11: Carlos\nSub-13: Carlos, Andrea' })}
      <div class="pair">
        ${campo('frecuencia', 'Cada cuánto se reúne el cuerpo técnico', d.frecuencia, { max: 40, placeholder: 'Ej.: cada mes' })}
        ${campo('dia', 'Día y hora', d.dia, { max: 60 })}
      </div>
      <fieldset><legend>Acuerdos comunes</legend>${ACUERDOS.map(caja).join('')}</fieldset>
      <fieldset><legend>Cuidado del equipo</legend>${CUIDADO.map(caja).join('')}</fieldset>
    </form>
    ${salida()}
  </div>`;
  const form = el.querySelector('form');
  const pintar = () => { el.querySelector('#hSalida').textContent = texto(d, ctx.usuario); };
  const cambio = () => {
    Object.assign(d, leerCampos(form));
    ids.forEach(id => { d[id] = form.querySelector('#' + id).checked ? 'si' : ''; });
    pintar();
    ctx.guardar(Object.assign({}, d));
  };
  form.addEventListener('input', cambio);
  form.addEventListener('change', cambio);
  montarCopiar(el, ctx);
  pintar();
}
