/**
 * Herramienta A2.1: calendario de la temporada. El usuario escribe una fecha y un evento por línea;
 * la herramienta los ordena por mes, agrega los festivos nacionales del año y avisa qué falta planear.
 */
import { campo, leerCampos, salida, montarCopiar, v } from './base.js';
import { festivos } from './recurso.js';

const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

/** Lee líneas "AAAA-MM-DD evento" o "DD/MM evento". */
export function leerEventos(t, anio) {
  const ok = [], malas = [];
  String(t || '').split('\n').map(x => x.trim()).filter(Boolean).forEach(l => {
    let m = /^(\d{4})-(\d{1,2})-(\d{1,2})\s+(.+)$/.exec(l);
    if (m) { ok.push({ a: +m[1], m: +m[2], d: +m[3], t: m[4] }); return; }
    m = /^(\d{1,2})\/(\d{1,2})(?:\/(\d{4}))?\s+(.+)$/.exec(l);
    if (m && anio) { ok.push({ a: m[3] ? +m[3] : anio, m: +m[2], d: +m[1], t: m[4] }); return; }
    malas.push(l);
  });
  return { ok: ok.filter(e => e.m >= 1 && e.m <= 12 && e.d >= 1 && e.d <= 31), malas };
}

const TEMAS = [
  { re: /inscrip/i, t: 'las inscripciones en la liga y en los torneos' },
  { re: /reuni[oó]n/i, t: 'al menos una reunión con las familias' },
  { re: /descanso|vacaciones|receso/i, t: 'un periodo de descanso para los jugadores' },
  { re: /p[oó]liza/i, t: 'la renovación de la póliza de accidentes' },
  { re: /inhabilidad/i, t: 'las consultas de inhabilidades cada 4 meses' },
  { re: /evaluaci[oó]n|pruebas f/i, t: 'las evaluaciones de los jugadores' }
];

export function texto(d, usuario) {
  d = d || {};
  const anio = parseInt(d.anio, 10) || null;
  const { ok, malas } = leerEventos(d.eventos, anio);
  const fest = anio && anio > 1999 && anio < 2100 ? [...festivos(anio)].sort() : [];
  const todos = ok.map(e => ({ ...e, clave: `${e.a}-${String(e.m).padStart(2, '0')}-${String(e.d).padStart(2, '0')}` }))
    .concat(fest.map(f => ({ clave: f, a: +f.slice(0, 4), m: +f.slice(5, 7), d: +f.slice(8, 10), t: 'Festivo', festivo: true })))
    .sort((x, y) => x.clave.localeCompare(y.clave));
  const porMes = {};
  todos.forEach(e => { const k = `${MESES[e.m - 1]} ${e.a}`; (porMes[k] = porMes[k] || []).push(e); });
  const cuerpo = Object.entries(porMes).map(([mes, es]) =>
    `${mes.toUpperCase()}\n` + es.map(e => `  ${String(e.d).padStart(2, '0')}  ${e.festivo ? '(festivo)' : e.t}`).join('\n')).join('\n\n');
  const falta = TEMAS.filter(x => !ok.some(e => x.re.test(e.t))).map(x => x.t);
  return `CALENDARIO DE LA TEMPORADA ${v(d.anio, '[año]')}
${v(d.club || (usuario && usuario.club))}
Entrenamientos: ${v(d.horario, '[días, horas y cancha]')}

${cuerpo || '[Escribe los eventos, uno por línea]'}${malas.length ? `\n\nNO PUDE LEER ESTAS LÍNEAS (escribe la fecha como 2027-02-15 o 15/02):\n${malas.map(x => '• ' + x).join('\n')}` : ''}${falta.length && ok.length ? `\n\nTE FALTA PLANEAR\n${falta.map(x => '! ' + x).join('\n')}` : ''}

Revisa el calendario con los entrenadores y compártelo con las familias al inicio de la temporada.`;
}

export const listo = d => Boolean(d && d.anio && leerEventos(d.eventos, parseInt(d.anio, 10)).ok.length >= 6);

export function montar(el, ctx) {
  const d = Object.assign({ club: ctx.usuario.club || '', anio: String(new Date().getFullYear() + 1) }, ctx.datos);
  el.innerHTML = `<div class="herr">
    <form class="form" autocomplete="off" onsubmit="return false">
      <div class="pair">
        ${campo('club', 'Club', d.club, { max: 80 })}
        ${campo('anio', 'Año de la temporada', d.anio, { tipo: 'number', max: 4 })}
      </div>
      ${campo('horario', 'Días, horas y cancha de entrenamiento', d.horario, { max: 200, placeholder: 'Ej.: lunes, miércoles y viernes, 3:30 a 5:30 p. m., cancha del barrio' })}
      ${campo('eventos', 'Eventos de la temporada (uno por línea: fecha y evento)', d.eventos, { area: true, max: 4000, placeholder: '2027-01-20 Inicio de la pretemporada\n15/02 Inscripciones en la liga\n01/03 Primera fecha del torneo' })}
      <p class="note">La herramienta agrega sola los festivos nacionales del año.</p>
    </form>
    ${salida()}
  </div>`;
  const form = el.querySelector('form');
  const pintar = () => { el.querySelector('#hSalida').textContent = texto(d, ctx.usuario); };
  form.addEventListener('input', () => {
    Object.assign(d, leerCampos(form));
    pintar();
    ctx.guardar(Object.assign({}, d));
  });
  montarCopiar(el, ctx);
  pintar();
}
