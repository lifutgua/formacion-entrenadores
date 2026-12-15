/**
 * Herramienta A8.2: plan de contenido mensual. Reparte los temas (pilares) del club en los días de publicación
 * del mes, pone las fechas clave en su día y propone qué revisar al final del mes.
 */
import { campo, leerCampos, salida, montarCopiar, v } from './base.js';
import { esc } from '../ui.js';

export const DIAS = [
  { id: 'd1', t: 'Lunes', n: 1 }, { id: 'd2', t: 'Martes', n: 2 }, { id: 'd3', t: 'Miércoles', n: 3 },
  { id: 'd4', t: 'Jueves', n: 4 }, { id: 'd5', t: 'Viernes', n: 5 }, { id: 'd6', t: 'Sábado', n: 6 }, { id: 'd0', t: 'Domingo', n: 0 }
];

export const PILARES = [
  { id: 'pEntreno', t: 'Entrenamientos: lo que aprenden', idea: 'video corto de un ejercicio o foto del grupo trabajando, con una frase sobre qué se entrena' },
  { id: 'pPartido', t: 'Partidos y resultados', idea: 'foto del equipo y resultado, publicado después del partido, sin burlas al rival ni críticas al árbitro' },
  { id: 'pValores', t: 'Valores e historias del club', idea: 'un entrenador, un voluntario, una familia o un valor del club (A1.1), contado en pocas líneas' },
  { id: 'pAvisos', t: 'Avisos para las familias', idea: 'calendario, cambios de horario o reunión; lo urgente lo envía además quien administra el grupo de familias; las listas de convocados van solo por ese grupo' },
  { id: 'pInscrip', t: 'Inscripciones, escuela o visoría', idea: 'requisitos, fechas y contacto del club (capítulo A6); recuerda que no se cobra por probar' },
  { id: 'pPatro', t: 'Agradecimiento a patrocinadores', idea: 'lo acordado con el patrocinador (A5.3), mostrando en qué ayudó: transporte, uniformes, hidratación' },
  { id: 'pLogros', t: 'Logros del club', idea: 'cifras totales del semestre, una mejora en la cancha o el material, la rendición de cuentas (A4.3), con cifras totales, sin deudas ni becas de nadie' }
];

const NOMBRE = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

export function leerFechas(t) {
  return String(t || '').split('\n').map(x => x.trim()).filter(Boolean).map(x => {
    const m = x.match(/^(\d{1,2})\s*[:.\-–)]\s*(.+)$/);
    return m ? { dia: Number(m[1]), que: m[2].trim() } : { dia: 0, que: x };
  });
}

export function plan(d) {
  const m = String(d.mes || '').match(/^(\d{4})-(\d{2})$/);
  if (!m) return null;
  const anio = Number(m[1]), mes = Number(m[2]) - 1;
  const total = new Date(anio, mes + 1, 0).getDate();
  const dias = DIAS.filter(x => d[x.id] === 'si').map(x => x.n);
  const pil = PILARES.filter(x => d[x.id] === 'si');
  const fechas = leerFechas(d.fechas);
  const filas = [];
  let k = 0, patro = 0, posts = 0;
  for (let i = 1; i <= total; i++) {
    const f = new Date(anio, mes, i);
    const clave = fechas.filter(x => x.dia === i);
    const pub = dias.includes(f.getDay());
    if (!clave.length && !pub) continue;
    const linea = { dia: i, nombre: NOMBRE[f.getDay()], items: [] };
    clave.forEach(x => linea.items.push('Fecha clave: ' + x.que + '. Fotos hoy; se publica después, no en vivo.'));
    if (pub && pil.length) {
      const p = pil[k % pil.length]; k++; posts++;
      if (p.id === 'pPatro') patro++;
      linea.items.push(p.t + '. ' + p.idea.charAt(0).toUpperCase() + p.idea.slice(1) + '.');
    }
    filas.push(linea);
  }
  const fuera = fechas.filter(x => !x.dia || x.dia > total);
  return { anio, mes, filas, posts, patro, fuera, porSemana: dias.length };
}

export function texto(d, usuario) {
  d = d || {};
  const p = plan(d);
  const pil = PILARES.filter(x => d[x.id] === 'si');
  const a = [];
  if (!p) a.push('Elige el mes.');
  if (!DIAS.some(x => d[x.id] === 'si')) a.push('Elige los días en que el club publica.');
  if (pil.length < 3) a.push('Elige al menos tres temas: si todo es resultados, las redes solo hablan del marcador.');
  if (p && p.porSemana > 4 && (!d.fotos || !d.publica || d.fotos === d.publica)) a.push(`Son ${p.porSemana} publicaciones por semana con una sola persona. Para un voluntario, tres por semana es una referencia más sostenible; reparte las fotos y la publicación.`);
  if (!d.aprueba) a.push('Escribe quién revisa antes de publicar lo que tiene jugadores (lección A8.1).');
  if (p && p.posts && p.patro / p.posts > 0.25) a.push('Más de una de cada cuatro publicaciones es para patrocinadores (referencia). Las redes del club son primero para sus familias y jugadores.');
  if (p && p.fuera.length) a.push('Estas fechas no tienen un día válido del mes (escríbelas como “12: partido contra…”): ' + p.fuera.map(x => x.que).join('; ') + '.');
  if (p && !leerFechas(d.fechas).length) a.push('Agrega las fechas clave del mes: partidos, reuniones, inscripciones. Son lo primero que va al calendario.');
  if (/sorteo|giveaway|concurso|rifa/i.test(d.fechas || '')) a.push('Hay un sorteo o concurso en las fechas. Un sorteo en redes es un juego de suerte y azar aunque sea gratis: necesita autorización y no se ofrece a menores. Mejor una dinámica sin azar.');
  if (/convocad/i.test(d.fechas || '')) a.push('Las listas de convocados van por el grupo de familias, no en las redes (lección A2.3).');
  const cab = p ? `${MESES[p.mes]} de ${p.anio}` : '[mes]';
  return `PLAN DE CONTENIDO · ${v(d.club || (usuario && usuario.club))} · ${cab}

Toma fotos y videos: ${v(d.fotos, '[nombre]')}
Publica: ${v(d.publica, '[nombre]')}
Revisa antes de publicar: ${v(d.aprueba, '[nombre]')}
Sesión semanal para elegir fotos y escribir los textos: ${v(d.sesion, '[día y hora]')}

CALENDARIO
${p && p.filas.length ? p.filas.map(f => `${f.nombre} ${f.dia}\n${f.items.map(x => '   - ' + x).join('\n')}`).join('\n') : '[Elige el mes, los días y los temas]'}
${p ? `\nPublicaciones planeadas: ${p.posts}${p.patro ? ` (${p.patro} de patrocinadores)` : ''}.` : ''}
Cada publicación pasa por la revisión antes de publicar (lección A8.1) y por las reglas de la lección L6.3.
Si un día no hay foto buena, no se publica: es mejor saltar un día que publicar cualquier cosa.

AL FINAL DEL MES
- ¿Cuántas publicaciones salieron de las planeadas?
- ¿Cuáles tuvieron más alcance y más mensajes? (estadísticas de la página o la cuenta profesional)
- ¿Cuántas familias escribieron preguntando por inscripciones o por el club?
- ¿Alguna publicación hubo que bajar? ¿Por qué?
- Qué se repite y qué se cambia el mes que viene.${a.length ? '\n\nPARA REVISAR\n' + a.map(x => '! ' + x).join('\n') : ''}`;
}

export const listo = d => Boolean(d && d.club && plan(d) && DIAS.some(x => d[x.id] === 'si') && PILARES.filter(x => d[x.id] === 'si').length >= 3 && d.publica && d.aprueba);

export function montar(el, ctx) {
  const d = Object.assign({ club: ctx.usuario.club || '' }, ctx.datos);
  const caja = x => `<label class="confirma"><input type="checkbox" id="${x.id}" ${d[x.id] === 'si' ? 'checked' : ''}><span>${esc(x.t)}</span></label>`;
  const ids = DIAS.concat(PILARES).map(x => x.id);
  el.innerHTML = `<div class="herr">
    <form class="form" autocomplete="off" onsubmit="return false">
      <div class="pair">
        ${campo('club', 'Club', d.club, { max: 80 })}
        ${campo('mes', 'Mes', d.mes, { tipo: 'month', max: 7 })}
      </div>
      <div class="pair">
        ${campo('fotos', 'Quién toma fotos y videos', d.fotos, { max: 60 })}
        ${campo('publica', 'Quién publica', d.publica, { max: 60 })}
      </div>
      <div class="pair">
        ${campo('aprueba', 'Quién revisa antes de publicar', d.aprueba, { max: 60 })}
        ${campo('sesion', 'Sesión semanal de contenido', d.sesion, { max: 60, placeholder: 'Ej.: domingos, 7 p. m.' })}
      </div>
      <fieldset><legend>Días en que el club publica</legend>${DIAS.map(caja).join('')}</fieldset>
      <fieldset><legend>Temas del mes</legend>${PILARES.map(caja).join('')}</fieldset>
      ${campo('fechas', 'Fechas clave del mes, del calendario de la temporada (lección A2.1). Una por línea: día y qué pasa', d.fechas, { area: true, max: 500, placeholder: '6: partido contra el club del barrio\n20: reunión de padres' })}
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
