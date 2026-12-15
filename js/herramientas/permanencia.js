/**
 * Herramienta A7.1: diagnóstico de permanencia. Con cifras totales (sin nombres) calcula cuántos jugadores
 * siguen en cada categoría, ordena los motivos de salida y propone acciones, más las señales de alerta y el
 * guion de la llamada a las familias que se fueron.
 */
import { campo, leerCampos, salida, montarCopiar, v } from './base.js';
import { num } from './presupuesto.js';

export const MOTIVOS = [
  { id: 'mMinutos', t: 'Pocos minutos o no ser tenido en cuenta', a: 'Escribir un criterio de minutos para las categorías formativas (mínimo por jugador convocado, según la edad, y qué se tiene en cuenta) y explicarlo a las familias al inicio de la temporada.' },
  { id: 'mTrato', t: 'Trato del entrenador o de los compañeros', a: 'Revisar con el entrenador cómo corrige (lección L10.3) y atender las burlas. Si hubo maltrato, ruta de protección (lección I3).' },
  { id: 'mCosto', t: 'Costo: cuota, uniformes, viajes', a: 'Apoyos y cuota social (lección A4.2); que nadie se vaya solo por plata.' },
  { id: 'mHorario', t: 'Horario, distancia o transporte', a: 'Revisar horarios con las familias y organizar viajes compartidos (lección L5.2).' },
  { id: 'mEstudio', t: 'El colegio o las tareas', a: 'Calendario que respete los exámenes (lección A2.1) y conversación con la familia antes de que decida.' },
  { id: 'mOtroClub', t: 'Se fue a otro club', a: 'Preguntar qué encontró allá. Despedirlo bien: puede volver.' },
  { id: 'mInteres', t: 'Perdió el interés o se aburrió', a: 'Entrenamientos con más juego y menos filas; metas personales y reconocimiento.' },
  { id: 'mMudanza', t: 'Mudanza u otra razón que el club no controla', a: 'Nada que corregir; que se vaya con su carta de libertad sin trabas (lección L3.2).', fuera: true }
];

const leerCategorias = t => String(t || '').split('\n').map(l => l.trim()).filter(Boolean).map(l => {
  const m = l.match(/^(.+?)\s*[:\-]\s*(\d+)\s*(?:\/|,|\s)\s*(\d+)/);
  return m ? { nombre: m[1].trim(), inicio: Number(m[2]), hoy: Number(m[3]) } : null;
}).filter(Boolean);

export function texto(d, usuario) {
  d = d || {};
  const cats = leerCategorias(d.categorias);
  const umbral = num(d.umbral) || 80;
  const motivos = MOTIVOS.map(m => ({ ...m, n: num(d[m.id]) })).filter(m => m.n).sort((x, y) => y.n - x.n);
  const mudanzas = num(d.mMudanza);
  const controlables = motivos.filter(m => !m.fuera);
  const totalMotivos = motivos.reduce((s, m) => s + m.n, 0);
  const ini = cats.reduce((s, c) => s + c.inicio, 0), hoy = cats.reduce((s, c) => s + c.hoy, 0);
  const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
  const a = [];
  cats.filter(c => c.inicio && pct(c.hoy, c.inicio) < umbral).forEach(c => a.push(`${c.nombre}: siguen ${pct(c.hoy, c.inicio)} % de los que empezaron. Habla con el entrenador y con las familias de esa categoría.`));
  if (cats.some(c => c.hoy > c.inicio)) a.push('En alguna categoría hay más jugadores hoy que al inicio: cuenta también a los que entraron después, pero los que se fueron siguen contando como salidas.');
  if (!cats.length) a.push('Escribe cada categoría con los jugadores al inicio y hoy, por ejemplo “Sub-11: 22 / 18”.');
  if (cats.length && !totalMotivos && ini > hoy) a.push('Se fueron jugadores y no sabes por qué. Llama a las familias (guion de abajo) antes de decidir qué cambiar.');
  if (totalMotivos && ini > hoy && totalMotivos < (ini - hoy) / 2) a.push(`Conoces el motivo de ${totalMotivos} de unas ${ini - hoy} salidas. Con tan pocas respuestas, las conclusiones son débiles.`);
  if (controlables[0] && ['mMinutos', 'mTrato'].includes(controlables[0].id)) a.push('El motivo principal depende del club, no de la familia. Es lo primero que se puede cambiar.');
  return `DIAGNÓSTICO DE PERMANENCIA · ${v(d.club || (usuario && usuario.club))}
Periodo: ${v(d.periodo, '[de qué fecha a qué fecha]')}

CUÁNTOS SIGUEN
${cats.length ? cats.map(c => `• ${c.nombre}: ${c.inicio} al inicio, ${c.hoy} hoy · siguen ${pct(c.hoy, c.inicio)} %${pct(c.hoy, c.inicio) < umbral ? ' ← revisar' : ''}`).join('\n') + `\n• Todo el club: ${ini} → ${hoy} · siguen ${pct(hoy, ini)} %` + (mudanzas && ini ? `\n• Sin contar ${mudanzas} mudanza${mudanzas > 1 ? 's' : ''}: siguen ${pct(Math.min(ini, hoy + mudanzas), ini)} %` : '') : '[Categorías]'}
(Los que pasaron a otra categoría del club no se cuentan como salidas.)
(Referencia que puso el club: revisar por debajo del ${umbral} %.)

POR QUÉ SE FUERON
${motivos.length ? motivos.map(m => `• ${m.t}: ${m.n} (${pct(m.n, totalMotivos)} %)`).join('\n') : '[Cuántos por cada motivo]'}

QUÉ VAMOS A HACER
${controlables.length ? controlables.slice(0, 3).map(m => `• ${m.t} → ${m.a}`).join('\n') : '[Se arma con los motivos que dependen del club]'}
• Actualizar el listado de afiliados (lección L3.2) y suprimir los datos que ya no se necesitan (lección L6.1).
• Una vez al año, encuesta corta y anónima a las familias que se quedan.
${d.acciones ? '• ' + d.acciones : ''}
Responsable: ${v(d.responsable, '[quién]')} · Revisión: ${v(d.revision, '[fecha]')}

SEÑALES DE ALERTA (antes de que se vaya)
• Dos faltas seguidas sin aviso (lección A3.1).
• Llega tarde, no quiere jugar o está aislado del grupo.
• La familia deja de responder o se atrasa en la cuota sin decir nada.
• Comentarios como “ya no me gusta” o “el profe no me tiene en cuenta”.
Ante una señal: el entrenador habla con el jugador y llama a la familia esa misma semana.

LLAMADA A LAS FAMILIAS QUE SE FUERON (poco después de la salida, antes de suprimir sus datos)
“Buenas, le habla ${v(d.quienLlama, '[nombre]')}, del club. ¿Tiene unos minutos? Extrañamos a [jugador]. No llamamos para convencerlo, sino para aprender: ¿qué fue lo que más pesó para que se fuera? ¿Qué podríamos haber hecho distinto? Las puertas quedan abiertas.”
Si no quieren hablar, se agradece y no se insiste. Se anota solo el motivo, sin juicios, y se cuentan los motivos sin nombres para este diagnóstico.${a.length ? '\n\nPARA REVISAR\n' + a.map(x => '! ' + x).join('\n') : ''}`;
}

export const listo = d => Boolean(d && leerCategorias(d.categorias).length && MOTIVOS.some(m => num(d[m.id])) && d.responsable && d.revision);

export function montar(el, ctx) {
  const d = Object.assign({ club: ctx.usuario.club || '', umbral: '80' }, ctx.datos);
  el.innerHTML = `<div class="herr">
    <form class="form" autocomplete="off" onsubmit="return false">
      <div class="pair">
        ${campo('club', 'Club', d.club, { max: 80 })}
        ${campo('periodo', 'Periodo', d.periodo, { max: 60, placeholder: 'Ej.: febrero a noviembre de 2026' })}
      </div>
      ${campo('categorias', 'Jugadores por categoría: al inicio / hoy (una por línea)', d.categorias, { area: true, max: 600, placeholder: 'Sub-11: 22 / 18\nSub-13: 25 / 16\nSub-15: 20 / 17' })}
      ${campo('umbral', 'Revisar cuando sigan menos del (%)', d.umbral, { tipo: 'number', max: 3 })}
      <fieldset><legend>Cuántos se fueron por cada motivo</legend>
        <div class="pair">${MOTIVOS.map(m => campo(m.id, m.t, d[m.id], { tipo: 'number', max: 3 })).join('')}</div>
      </fieldset>
      ${campo('acciones', 'Otra acción del club (opcional)', d.acciones, { max: 200 })}
      <div class="pair">
        ${campo('responsable', 'Responsable', d.responsable, { max: 60 })}
        ${campo('revision', 'Fecha de revisión', d.revision, { max: 40 })}
      </div>
      ${campo('quienLlama', 'Quién llama a las familias', d.quienLlama, { max: 60 })}
    </form>
    ${salida()}
  </div>`;
  const form = el.querySelector('form');
  const pintar = () => { el.querySelector('#hSalida').textContent = texto(d, ctx.usuario); };
  form.addEventListener('input', () => { Object.assign(d, leerCampos(form)); pintar(); ctx.guardar(Object.assign({}, d)); });
  montarCopiar(el, ctx);
  pintar();
}
