/**
 * Herramienta A10.3: evaluación del club con 10 indicadores, cada uno comparado con una referencia que el club
 * puede ajustar, y plan con los tres que más hay que mejorar.
 */
import { campo, leerCampos, salida, montarCopiar, v } from './base.js';
import { esc } from '../ui.js';

export const INDICADORES = [
  { id: 'i1', t: 'Permanencia: % de jugadores que siguen desde el inicio de la temporada', tipo: 'pct', ref: 80, leccion: 'A7.1', mejora: 'Diagnóstico de permanencia y criterio de minutos' },
  { id: 'i2', t: 'Asistencia promedio a los entrenamientos (%)', tipo: 'pct', ref: 75, leccion: 'A3.1', mejora: 'Formato de asistencia y llamada tras dos faltas seguidas' },
  { id: 'i3', t: 'Reconocimiento deportivo, afiliación a la liga y obligaciones tributarias al día', tipo: 'sino', leccion: 'L2.2, L3.1 y L7.1', mejora: 'Calendario de vencimientos y calendario tributario del club' },
  { id: 'i4', t: 'Adultos con contacto con jugadores verificados en los últimos cuatro meses (%)', tipo: 'pct', ref: 100, leccion: 'L4.1', mejora: 'Registro de adultos verificados' },
  { id: 'i5', t: 'Ruta de protección escrita, con responsable y suplente', tipo: 'sino', leccion: 'I3 y L4.3', mejora: 'Protocolo del club ante un caso' },
  { id: 'i6', t: 'Jugadores con autorización de datos e imagen firmada (%)', tipo: 'pct', ref: 100, leccion: 'L6.2', mejora: 'Formato de autorización' },
  { id: 'i7', t: 'Familias al día con las mensualidades (%)', tipo: 'pct', ref: 80, leccion: 'A4.2', mejora: 'Política de pagos' },
  { id: 'i8', t: 'Ingresos que no vienen de mensualidades (% del presupuesto)', tipo: 'pct', ref: 30, leccion: 'A5.1', mejora: 'Plan de ingresos propios' },
  { id: 'i9', t: 'Rendición de cuentas a las familias en el último semestre', tipo: 'sino', leccion: 'A4.3', mejora: 'Rendición de cuentas en una página' },
  { id: 'i10', t: 'Familias que asistieron a la última reunión de padres (%)', tipo: 'pct', ref: 60, leccion: 'A7.2', mejora: 'Reunión de padres y resumen para quien no fue' }
];

/** Estado de un indicador: 2 = cumple, 1 = cerca, 0 = lejos, null = sin dato. */
export function estado(x, val) {
  if (val === '' || val == null) return null;
  if (x.tipo === 'sino') return val === 'si' ? 2 : 0;
  const n = Number(String(val).replace(',', '.'));
  if (!isFinite(n) || n < 0 || n > 100) return null;
  if (n >= x.ref) return 2;
  if (x.ref === 100) return 0;
  return n >= x.ref - 15 ? 1 : 0;
}

const SIMBOLO = ['✗ Lejos', '~ Cerca', '✓ Cumple'];

export function texto(d, usuario) {
  d = d || {};
  const filas = INDICADORES.map(x => ({ x, val: d[x.id], e: estado(x, d[x.id]) }));
  const medidos = filas.filter(f => f.e !== null);
  const a = [];
  INDICADORES.filter(x => x.tipo === 'pct').forEach(x => { const n = Number(String(d[x.id] || '').replace(',', '.')); if (d[x.id] && (!isFinite(n) || n < 0 || n > 100)) a.push(`Revisa el valor de “${x.t}”: debe ser un porcentaje entre 0 y 100.`); });
  if (medidos.length < INDICADORES.length) a.push(`${INDICADORES.length - medidos.length === 1 ? 'Falta 1 indicador' : 'Faltan ' + (INDICADORES.length - medidos.length) + ' indicadores'}. Si un dato no existe, ese ya es un hallazgo: el club no lo está midiendo.`);
  const lejos = filas.filter(f => f.e === 0).concat(filas.filter(f => f.e === 1));
  const prioridad = lejos.sort((p, q) => {
    const crit = f => (['i4', 'i5', 'i6', 'i3'].includes(f.x.id) ? 0 : 1);
    return crit(p) - crit(q) || p.e - q.e;
  }).slice(0, 3);
  if (filas.some(f => ['i4', 'i5'].includes(f.x.id) && f.e === 0)) a.push('La verificación de adultos y la ruta de protección van primero: protegen a los jugadores y no dependen de la plata.');
  const extras = [['o1', 'Entrenadores con registro al día'], ['o2', 'Permanencia de la rama femenina'], ['o3', 'Jugadores con afiliación a salud confirmada']].filter(([k]) => d[k]).map(([k, t]) => `- ${t}: ${d[k]} %`);
  const pct = medidos.length ? Math.round(medidos.filter(f => f.e === 2).length / medidos.length * 100) : 0;
  return `EVALUACIÓN DEL CLUB · ${v(d.club || (usuario && usuario.club))}
Periodo: ${v(d.periodo, '[periodo]')} · Evaluó: ${v(d.quien, '[quiénes]')}

${filas.map((f, i) => `${String(i + 1).padStart(2, ' ')}. ${f.x.t}
    ${f.e === null ? '· Sin dato' : SIMBOLO[f.e]} · ${f.x.tipo === 'sino' ? (f.val === 'si' ? 'Sí' : f.val === 'no' ? 'No' : '—') : (f.val ? f.val + ' %' : '—') + ' (referencia: ' + f.x.ref + ' %)'}`).join('\n')}

${medidos.length ? `Cumple ${medidos.filter(f => f.e === 2).length} de ${medidos.length} indicadores medidos (${pct} %).` : 'Todavía no hay indicadores medidos.'}${d.antes ? `\nEn la evaluación anterior cumplía ${d.antes}.` : ''}${d.becas ? `\nJugadores con beca o descuento del club: ${d.becas}. Nadie queda por fuera por una deuda (lecciones L3.2 y A4.2).` : ''}${extras.length ? '\n\nINDICADORES ADICIONALES\n' + extras.join('\n') : ''}

LO PRIMERO QUE VAMOS A MEJORAR
${prioridad.length ? prioridad.map((f, i) => `${i + 1}. ${f.x.t.split(':')[0].replace(/ \(.*\)$/, '')}: ${f.x.mejora} (${/ y |,/.test(f.x.leccion) ? 'lecciones' : 'lección'} ${f.x.leccion}).
   Responsable: ____________  Meta para la próxima evaluación: ____________`).join('\n') : medidos.length ? 'El club cumple todos los indicadores medidos. Mantenlos, y sube una referencia o mide algo nuevo.' : '[Completa los indicadores]'}

Las referencias de esta herramienta son ejemplos. Si tu club usa otras, escríbelas en el acta desde el inicio y no las cambies a mitad de año. Las de protección (4, 5 y 6) no se negocian: 100 % o sí.\nSi una categoría es pequeña, comparte solo las cifras del club completo.
Se repite cada semestre con las mismas preguntas, y el resultado se comparte con la junta, el cuerpo técnico y las familias, sin datos de ningún jugador.${a.length ? '\n\nPARA REVISAR\n' + a.map(x => '! ' + x).join('\n') : ''}`;
}

export const listo = d => Boolean(d && d.club && d.periodo && INDICADORES.every(x => d[x.id] !== '' && d[x.id] != null));

export function montar(el, ctx) {
  const d = Object.assign({ club: ctx.usuario.club || '' }, ctx.datos);
  const control = x => x.tipo === 'sino'
    ? `<label for="h_${x.id}">${esc(x.t)}<select id="h_${x.id}" data-campo="${x.id}">
        <option value="" ${!d[x.id] ? 'selected' : ''}>Sin dato</option>
        <option value="si" ${d[x.id] === 'si' ? 'selected' : ''}>Sí</option>
        <option value="no" ${d[x.id] === 'no' ? 'selected' : ''}>No</option></select></label>`
    : campo(x.id, `${esc(x.t)} · referencia ${x.ref} %`, d[x.id], { tipo: 'number', max: 5 });
  el.innerHTML = `<div class="herr">
    <form class="form" autocomplete="off" onsubmit="return false">
      ${campo('club', 'Club', d.club, { max: 80 })}
      <div class="pair">
        ${campo('periodo', 'Periodo', d.periodo, { max: 60, placeholder: 'Ej.: primer semestre de 2027' })}
        ${campo('quien', 'Quiénes evaluaron', d.quien, { max: 100, placeholder: 'Ej.: junta y coordinación deportiva' })}
      </div>
      <fieldset><legend>Los 10 indicadores</legend>${INDICADORES.map(control).join('')}</fieldset>
      <fieldset><legend>Para completar la lectura (opcional)</legend>
        <div class="pair">
          ${campo('becas', 'Jugadores con beca o descuento', d.becas, { tipo: 'number', max: 5 })}
          ${campo('antes', 'Cuántos cumplía en la evaluación anterior', d.antes, { max: 20, placeholder: 'Ej.: 5 de 10' })}
        </div>
        ${campo('o1', 'Entrenadores con registro al día (%)', d.o1, { tipo: 'number', max: 5 })}
        ${campo('o2', 'Permanencia de la rama femenina (%)', d.o2, { tipo: 'number', max: 5 })}
        ${campo('o3', 'Jugadores con afiliación a salud confirmada (%)', d.o3, { tipo: 'number', max: 5 })}
      </fieldset>
    </form>
    ${salida()}
  </div>`;
  const form = el.querySelector('form');
  const pintar = () => { el.querySelector('#hSalida').textContent = texto(d, ctx.usuario); };
  const cambio = () => {
    Object.assign(d, leerCampos(form));
    pintar();
    ctx.guardar(Object.assign({}, d));
  };
  form.addEventListener('input', cambio);
  form.addEventListener('change', cambio);
  montarCopiar(el, ctx);
  pintar();
}
