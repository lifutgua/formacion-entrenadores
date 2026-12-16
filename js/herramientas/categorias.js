/**
 * Herramienta L4.3: planilla de inscripción por categoría. No pide nombres: cada jugador va con un código (dorsal o iniciales).
 * Revisa, con la regla de los reglamentos de Difútbol (Sub-N: nacidos a partir del 1 de enero del año temporada − N),
 * qué jugadores de una lista pueden inscribirse en la categoría, y deja la lista de documentos por revisar.
 */
import { campo, leerCampos, salida, montarCopiar, v } from './base.js';

const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

/** Lee "Nombre; fecha" con fecha dd/mm/aaaa, aaaa-mm-dd o solo el año. */
export function leerJugador(linea) {
  const partes = linea.split(/[;,\t]/);
  if (partes.length < 2) return { nombre: linea.trim(), error: 'falta la fecha de nacimiento' };
  const fecha = partes.pop().trim();
  const nombre = partes.join(' ').trim();
  let a = null;
  let m;
  if ((m = fecha.match(/^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})$/))) a = Number(m[3]);
  else if ((m = fecha.match(/^(\d{4})[/.-](\d{1,2})[/.-](\d{1,2})$/))) a = Number(m[1]);
  else if (/^\d{4}$/.test(fecha)) a = Number(fecha);
  if (!nombre) return { nombre: '(sin nombre)', error: 'falta el nombre' };
  if (!a || a < 1950 || a > 2100) return { nombre, error: `no entiendo la fecha “${fecha}”` };
  return { nombre, fecha, ano: a };
}

function revisar(d) {
  const temporada = Number(d.temporada);
  const cat = Number(d.categoria);
  const desde = temporada - cat;
  const jugadores = String(d.jugadores || '').split('\n').map(x => x.trim()).filter(Boolean).map(leerJugador);
  jugadores.forEach(j => {
    if (j.error || !temporada || !cat) return;
    if (j.ano < desde) j.estado = 'no';
    else if (j.ano >= desde + 2) j.estado = 'menor';
    else j.estado = 'si';
  });
  return { temporada, cat, desde, jugadores };
}

const DOCS = [
  ['docRegistro', 'Registro civil original de cada jugador, verificado en la fuente (la registraduría o notaría que lo expidió)'],
  ['docIdentidad', 'Copia del documento de identidad (tarjeta de identidad o cédula) de cada jugador'],
  ['docAfiliacion', 'Cada jugador está afiliado al club (lección L4.2) y tiene certificado médico'],
  ['docPlanilla', 'Planilla o autorización firmada por uno de los padres o el representante legal de cada menor'],
  ['docExtranjero', 'Si hay jugadores extranjeros: la liga confirmó si necesitan aprobación de la Federación o de la FIFA, y la tenemos'],
  ['docCarnes', 'Los carnés quedan con el delegado y se revisan antes de cada partido']
];

export function texto(d, usuario) {
  d = d || {};
  const r = revisar(d);
  const ok = r.jugadores.filter(j => j.estado === 'si' || j.estado === 'menor');
  const cupo = Number(d.cupo) || 0;
  const minimo = Number(d.minimo) || 0;
  const linea = j => {
    if (j.error) return `[?] ${j.nombre}: ${j.error}`;
    if (!r.temporada || !r.cat) return `[?] ${j.nombre} (${j.ano})`;
    if (j.estado === 'no') return `[✗] ${j.nombre} (${j.ano}): NO puede jugar Sub-${r.cat}; nació antes de ${r.desde}`;
    if (j.estado === 'menor') return `[✓] ${j.nombre} (${j.ano}): puede jugar; es de una categoría menor, revisa si el reglamento lo permite`;
    return `[✓] ${j.nombre} (${j.ano})`;
  };
  const docs = DOCS.map(([id, t]) => `${d[id] === 'si' ? '[✓]' : '[ ]'} ${t}`);
  return `PLANILLA DE INSCRIPCIÓN POR CATEGORÍA
Club: ${v(d.club || (usuario && usuario.club))}
Torneo: ${v(d.torneo)}
Categoría: ${r.cat ? 'Sub-' + r.cat : '[completar]'} · Temporada ${r.temporada || '[completar]'}
${r.cat && r.temporada ? `Pueden jugar los nacidos a partir del 1 de ${MESES[0]} de ${r.desde}.` : ''}

JUGADORES (${ok.length} pueden inscribirse${cupo ? ` de un cupo de ${cupo}` : ''})
${r.jugadores.length ? r.jugadores.map(linea).join('\n') : '[escribe la lista de jugadores]'}
${cupo && ok.length > cupo ? `\n! Hay ${ok.length} jugadores habilitados y el cupo es de ${cupo}: escoge a quiénes inscribes.` : ''}${minimo && ok.length < minimo ? `\n! Hay ${ok.length} jugadores habilitados y el reglamento pide mínimo ${minimo}: el equipo no se puede inscribir así.` : ''}${minimo && ok.length >= minimo && ok.length < minimo + 3 ? `\n! Llegas al mínimo justo: con dos lesiones o ausencias el equipo se queda corto.` : ''}
DOCUMENTOS
${docs.join('\n')}

Recuerda: la regla de cada torneo la fija su reglamento. Pide el de la liga y confírmala.`;
}

export const listo = d => {
  if (!d) return false;
  const r = revisar(d);
  return Boolean(r.temporada && r.cat && r.jugadores.length && r.jugadores.every(j => !j.error) && DOCS.every(([id]) => d[id] === 'si'));
};

export function montar(el, ctx) {
  const d = Object.assign({ club: ctx.usuario.club || '', temporada: String(new Date().getFullYear() + (new Date().getMonth() >= 10 ? 1 : 0)), categoria: '13', cupo: '' }, ctx.datos);
  const cats = [7, 9, 11, 13, 15, 17, 20];
  el.innerHTML = `<div class="herr">
    <form class="form" autocomplete="off" onsubmit="return false">
      <div class="pair">
        ${campo('club', 'Club', d.club, { max: 80 })}
        ${campo('torneo', 'Torneo', d.torneo, { max: 80, placeholder: 'Ej.: Torneo departamental de la liga' })}
      </div>
      <div class="pair">
        ${campo('temporada', 'Año de la temporada', d.temporada, { tipo: 'number', max: 4 })}
        <label for="h_categoria">Categoría<select id="h_categoria" data-campo="categoria">${cats.map(c => `<option value="${c}" ${String(d.categoria) === String(c) ? 'selected' : ''}>Sub-${c}</option>`).join('')}</select></label>
      </div>
      <div class="pair">
        ${campo('minimo', 'Mínimo de jugadores inscritos que pide el reglamento', d.minimo, { tipo: 'number', max: 3 })}
        ${campo('cupo', 'Cupo máximo de jugadores por equipo (si el reglamento lo fija)', d.cupo, { tipo: 'number', max: 3 })}
      </div>
      ${campo('jugadores', 'Jugadores: uno por línea, con un código (dorsal o iniciales, no el nombre) y la fecha de nacimiento separados por punto y coma', d.jugadores, { area: true, max: 3000, placeholder: 'Dorsal 7; 14/03/2013\nDorsal 10; 2012-11-02' })}
      <fieldset><legend>Documentos</legend>
        ${DOCS.map(([id, t]) => `<label class="confirma"><input type="checkbox" id="${id}" ${d[id] === 'si' ? 'checked' : ''}><span>${t}</span></label>`).join('')}
      </fieldset>
    </form>
    ${salida()}
  </div>`;
  const form = el.querySelector('form');
  const pintar = () => { el.querySelector('#hSalida').textContent = texto(d, ctx.usuario); };
  const cambio = () => {
    Object.assign(d, leerCampos(form));
    DOCS.forEach(([id]) => { d[id] = form.querySelector('#' + id).checked ? 'si' : ''; });
    pintar();
    ctx.guardar(Object.assign({}, d));
  };
  form.addEventListener('input', cambio);
  form.addEventListener('change', cambio);
  montarCopiar(el, ctx);
  pintar();
}
