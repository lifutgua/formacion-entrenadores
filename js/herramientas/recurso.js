/**
 * Herramienta L10.2: escrito de recurso contra una decisión del Comité Disciplinario de un campeonato
 * (Código Disciplinario Único de la FCF, arts. 171 a 175). Calcula el plazo de dos días hábiles
 * desde la notificación, sin contar sábados, domingos ni festivos nacionales de Colombia.
 */
import { campo, leerCampos, salida, montarCopiar, v } from './base.js';
import { esc } from '../ui.js';

const iso = d => d.toISOString().slice(0, 10);
const utc = (a, m, d) => new Date(Date.UTC(a, m - 1, d));
const masDias = (d, n) => { const x = new Date(d); x.setUTCDate(x.getUTCDate() + n); return x; };
/** Traslada una fecha al lunes siguiente si no cae en lunes (Ley 51 de 1983). */
const alLunes = d => { const dia = d.getUTCDay(); return dia === 1 ? d : masDias(d, (8 - dia) % 7); };

/** Domingo de Pascua (algoritmo de Meeus para el calendario gregoriano). */
function pascua(a) {
  const b = a % 19, c = Math.floor(a / 100), e = a % 100, f = Math.floor(c / 4), g = c % 4;
  const h = Math.floor((c + 8) / 25), i = Math.floor((c - h + 1) / 3);
  const k = (19 * b + c - f - i + 15) % 30, l = Math.floor(e / 4), m = e % 4;
  const n = (32 + 2 * g + 2 * l - k - m) % 7, o = Math.floor((b + 11 * k + 22 * n) / 451);
  const mes = Math.floor((k + n - 7 * o + 114) / 31), dia = ((k + n - 7 * o + 114) % 31) + 1;
  return utc(a, mes, dia);
}

const cache = {};
/** Festivos nacionales de Colombia de un año, como AAAA-MM-DD. */
export function festivos(a) {
  if (cache[a]) return cache[a];
  const fijos = [[1, 1], [5, 1], [7, 20], [8, 7], [12, 8], [12, 25]].map(([m, d]) => utc(a, m, d));
  const trasladables = [[1, 6], [3, 19], [6, 29], [8, 15], [10, 12], [11, 1], [11, 11]].map(([m, d]) => alLunes(utc(a, m, d)));
  const p = pascua(a);
  const religiosos = [masDias(p, -3), masDias(p, -2), masDias(p, 43), masDias(p, 64), masDias(p, 71)];
  cache[a] = new Set([...fijos, ...trasladables, ...religiosos].map(iso));
  return cache[a];
}

/** ¿Es día hábil? Ni sábado (Código Disciplinario Único, art. 151), ni domingo, ni festivo nacional. */
export const esHabil = d => d.getUTCDay() !== 0 && d.getUTCDay() !== 6 && !festivos(d.getUTCFullYear()).has(iso(d));

/** Suma n días hábiles a una fecha AAAA-MM-DD. Devuelve AAAA-MM-DD o ''. */
export function sumarHabiles(fecha, n) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(fecha || '');
  if (!m) return '';
  let d = utc(+m[1], +m[2], +m[3]);
  let quedan = n;
  while (quedan > 0) {
    d = masDias(d, 1);
    if (esHabil(d)) quedan--;
  }
  return iso(d);
}

const DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
const legible = f => {
  if (!f) return '';
  const [a, mm, dd] = f.split('-').map(Number);
  const d = new Date(Date.UTC(a, mm - 1, dd));
  return `${DIAS[d.getUTCDay()]} ${dd}/${mm}/${a}`;
};

const PETICION = {
  reposicion: 'RECURSO DE REPOSICIÓN',
  subsidio: 'RECURSO DE REPOSICIÓN Y, EN SUBSIDIO, DE APELACIÓN',
  apelacion: 'RECURSO DE APELACIÓN'
};

export function texto(d, usuario) {
  d = d || {};
  const tipo = PETICION[d.tipo] ? d.tipo : 'subsidio';
  const limite = sumarHabiles(d.notificacion, 2);
  const apela = tipo !== 'reposicion';
  return `Señores
${v(d.comite, '[Comité Disciplinario del Campeonato ...]')}
${v(d.torneo, '[nombre del torneo]')}

Asunto: ${PETICION[tipo]} contra ${v(d.decision, '[número y fecha de la resolución o boletín]')}

${v(d.representante, '[nombre]')}, representante legal de ${v(d.club || (usuario && usuario.club), '[club]')}, presento ${PETICION[tipo].toLowerCase()} contra la decisión citada, notificada el ${v(d.notificacion, '[fecha]')}, que sancionó a ${v(d.sancionado, '[jugador u oficial]')} con ${v(d.sancion, '[sanción]')}.

1. HECHOS
${v(d.hechos, '[Qué pasó, en orden y sin adjetivos.]')}

2. RAZONES
${v(d.razones, '[Por qué la decisión debe cambiar: el hecho no ocurrió como dice el informe, la sanción no corresponde a la falta, o no se respetó el derecho a ser oído.]')}
El informe del árbitro se presume veraz, pero admite prueba en contrario (Código Disciplinario Único, art. 159). Las partes tienen derecho a ser oídas y a que la decisión esté fundamentada (art. 157).

3. PRUEBAS
${v(d.pruebas, '[Videos, fotos, testimonios, planillas. Adjúntalas o indica dónde están.]')}

4. PETICIÓN
Que se revoque o modifique la decisión y, en su lugar, ${v(d.peticion, '[lo que pides, por ejemplo: se reduzca la sanción a una fecha]')}.${apela ? '\nSi la reposición no prospera, solicito que se conceda la apelación ante el Comité Disciplinario de Apelación.' : ''}

${d.conformidad === 'si' ? `${v(d.sancionado, 'La persona sancionada')} (o su representante legal, si es menor de edad) firma en señal de conformidad con este recurso (art. 172).` : '[Falta la conformidad expresa de la persona sancionada: sin ella el club no puede recurrir por ella (art. 172).]'}

Firma: __________________
${v(d.representante, '[nombre]')}, representante legal
Conformidad: __________________

────────────────────────
NOTAS PARA EL CLUB (no las envíes)
• Plazo: dos días hábiles desde la notificación (art. 173).${limite ? ` Si la notificación fue el ${legible(d.notificacion)}, el último día es el ${legible(limite)}, sin contar sábados, domingos ni festivos nacionales (art. 151). Si hay un festivo local, corre un día más.` : ' Escribe la fecha de notificación para calcularlo.'}
• La reposición procede siempre. La apelación solo contra las sanciones mayores, como suspensiones largas, pérdida del partido o deducción de puntos (art. 171).${apela ? '\n• Para apelar hay que consignar el depósito que exija el reglamento del torneo o el Código (art. 174) dentro del mismo plazo; si no, el recurso se declara desierto.' : ''}
• El recurso no suspende la sanción: el jugador no juega mientras se decide (art. 175).
• Revisa el reglamento del torneo: puede tener plazos o depósitos distintos.`;
}

export const listo = d => Boolean(d && d.representante && d.decision && d.notificacion && d.hechos && d.razones && d.peticion && d.conformidad === 'si');

export function montar(el, ctx) {
  const d = Object.assign({ club: ctx.usuario.club || '', tipo: 'subsidio' }, ctx.datos);
  const opcion = (val, t) => `<label><input type="radio" name="tipo" value="${val}" ${d.tipo === val ? 'checked' : ''}> ${esc(t)}</label>`;
  el.innerHTML = `<div class="herr">
    <form class="form" autocomplete="off" onsubmit="return false">
      <div class="pair">
        ${campo('club', 'Club', d.club, { max: 80 })}
        ${campo('representante', 'Representante legal', d.representante, { max: 80 })}
      </div>
      <div class="pair">
        ${campo('comite', 'Comité que decidió', d.comite, { max: 120, placeholder: 'Ej.: Comité Disciplinario del Campeonato' })}
        ${campo('torneo', 'Torneo', d.torneo, { max: 120 })}
      </div>
      <div class="pair">
        ${campo('decision', 'Decisión que recurres', d.decision, { max: 120, placeholder: 'Número y fecha de la resolución o boletín' })}
        ${campo('notificacion', 'Fecha de notificación', d.notificacion, { tipo: 'date', max: 10 })}
      </div>
      <div class="pair">
        ${campo('sancionado', 'Persona sancionada', d.sancionado, { max: 80, placeholder: 'Nombre o iniciales' })}
        ${campo('sancion', 'Sanción', d.sancion, { max: 120, placeholder: 'Ej.: 4 fechas de suspensión' })}
      </div>
      <fieldset><legend>Qué recurso presentas</legend>
        ${opcion('subsidio', 'Reposición y, en subsidio, apelación')}
        ${opcion('reposicion', 'Solo reposición')}
        ${opcion('apelacion', 'Solo apelación')}
      </fieldset>
      ${campo('hechos', 'Hechos', d.hechos, { area: true, max: 1500 })}
      ${campo('razones', 'Razones', d.razones, { area: true, max: 1500 })}
      ${campo('pruebas', 'Pruebas', d.pruebas, { area: true, max: 800 })}
      ${campo('peticion', 'Qué pides', d.peticion, { max: 200 })}
      <label class="confirma"><input type="checkbox" id="conformidad" ${d.conformidad === 'si' ? 'checked' : ''}><span>La persona sancionada (o su representante legal) está de acuerdo con el recurso y lo firmará.</span></label>
    </form>
    ${salida()}
  </div>`;
  const form = el.querySelector('form');
  const pintar = () => { el.querySelector('#hSalida').textContent = texto(d, ctx.usuario); };
  const cambio = () => {
    Object.assign(d, leerCampos(form));
    const t = form.querySelector('input[name="tipo"]:checked'); d.tipo = t ? t.value : 'subsidio';
    d.conformidad = form.querySelector('#conformidad').checked ? 'si' : '';
    pintar();
    ctx.guardar(Object.assign({}, d));
  };
  form.addEventListener('input', cambio);
  form.addEventListener('change', cambio);
  montarCopiar(el, ctx);
  pintar();
}
