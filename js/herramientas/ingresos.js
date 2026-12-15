/**
 * Herramienta A5.1: plan de ingresos propios. El club elige entre diez formas de generar ingresos, pone
 * responsable, mes y meta, y recibe el plan con los cuidados de cada una y las líneas listas para pegar en el
 * presupuesto (lección A4.1).
 */
import { campo, leerCampos, salida, montarCopiar, v } from './base.js';
import { esc } from '../ui.js';
import { pesos, num } from './presupuesto.js';

export const OPCIONES = [
  { id: 'festival', t: 'Festival o torneo propio', c: 'Inscripción por equipo, venta de comida y patrocinio del evento. Necesita permiso del escenario, botiquín y árbitros.' },
  { id: 'vacaciones', t: 'Escuela de vacaciones', c: 'Cupos para niños que no son del club en junio o diciembre. Mismos cuidados de protección, salud y datos que con los jugadores.' },
  { id: 'articulos', t: 'Venta de uniformes y artículos del club', c: 'Antes de vender, consulta con el contador el IVA, la factura y el impuesto municipal (lección L7.2).' },
  { id: 'comida', t: 'Venta de comida en partidos y eventos', c: 'Pregunta en la alcaldía qué permisos piden y cuida la manipulación de alimentos. Lo vendido entra con recibo.' },
  { id: 'rifas', t: 'Rifas y bingos', c: 'Son juegos de suerte y azar: necesitan autorización previa (lección L7.2). Pregunta en la alcaldía qué entidad la da. Las rifas permanentes están prohibidas.' },
  { id: 'social', t: 'Evento social de la comunidad', c: 'Un compartir, un bazar o una noche cultural. Sin licor en actividades con jugadores menores.' },
  { id: 'padrinos', t: 'Padrinos de cupos', c: 'Una persona o negocio cubre la cuota de un jugador. El padrino no necesita saber quién es el jugador (lección A4.2).' },
  { id: 'donaciones', t: 'Donaciones de personas y empresas', c: 'En dinero o en especie, con recibo. El certificado de donación solo es posible en el régimen especial (lección L7.2).' },
  { id: 'patrocinio', t: 'Patrocinio de comercios y empresas', c: 'Por escrito, con contraprestaciones claras (lecciones A5.2 y A5.3).' },
  { id: 'convocatorias', t: 'Convocatorias públicas y de fundaciones', c: 'Casi siempre piden personería, RUT, reconocimiento vigente y cuenta del club (lección A5.4).' }
];

export function texto(d, usuario) {
  d = d || {};
  const elegidas = OPCIONES.filter(o => d[o.id] === 'si');
  const total = elegidas.reduce((a, o) => a + num(d[o.id + 'Meta']), 0);
  const a = [];
  if (elegidas.length && elegidas.length < 3) a.push('Con menos de tres fuentes, el club depende demasiado de una sola. Suma al menos otra.');
  if (elegidas.length > 6) a.push('Son muchas actividades para un club pequeño. Mejor pocas y bien hechas: cada una necesita personas y tiempo.');
  elegidas.filter(o => !d[o.id + 'R']).forEach(o => a.push(`“${o.t}” no tiene responsable.`));
  if (d.rifas === 'si') a.push('Antes de vender una sola boleta, consigue la autorización de la rifa o el bingo.');
  const plan = elegidas.map(o => `• ${o.t}\n  Responsable: ${v(d[o.id + 'R'], '[quién]')} · Mes: ${v(d[o.id + 'Mes'], '[cuándo]')} · Meta: ${num(d[o.id + 'Meta']) ? pesos(num(d[o.id + 'Meta'])) : '[valor]'}\n  Cuidado: ${o.c}`).join('\n\n');
  const lineas = elegidas.filter(o => num(d[o.id + 'Meta'])).map(o => `${num(d[o.id + 'Mes']) >= 1 && num(d[o.id + 'Mes']) <= 12 ? num(d[o.id + 'Mes']) + ' ' : ''}${o.t}: ${num(d[o.id + 'Meta'])}${o.id === 'patrocinio' || o.id === 'convocatorias' ? ' ?' : ''}`).join('\n');
  return `PLAN DE INGRESOS PROPIOS · ${v(d.club || (usuario && usuario.club))}
Para qué es la plata: ${v(d.para, '[ej.: cubrir el déficit del presupuesto y el viaje si clasificamos]')}

${plan || '[Elige las formas de generar ingresos]'}

Meta total: ${pesos(total)}${lineas ? `\n\nPARA PEGAR EN EL PRESUPUESTO (lección A4.1; “?” = aún no confirmado)\n${lineas}` : ''}${a.length ? '\n\nPARA REVISAR\n' + a.map(x => '! ' + x).join('\n') : ''}

Cada actividad termina con un informe de lo recogido, con soportes, a la junta y a las familias (lección A4.3).`;
}

export const listo = d => Boolean(d && OPCIONES.filter(o => d[o.id] === 'si').length >= 3 && OPCIONES.filter(o => d[o.id] === 'si').every(o => d[o.id + 'R']));

export function montar(el, ctx) {
  const d = Object.assign({ club: ctx.usuario.club || '' }, ctx.datos);
  const opcion = o => `<fieldset><legend><label class="confirma"><input type="checkbox" id="${o.id}" ${d[o.id] === 'si' ? 'checked' : ''}><span>${esc(o.t)}</span></label></legend>
      <p class="note">${esc(o.c)}</p>
      <div class="pair">
        ${campo(o.id + 'R', 'Responsable', d[o.id + 'R'], { max: 60 })}
        ${campo(o.id + 'Mes', 'Mes (1 a 12)', d[o.id + 'Mes'], { tipo: 'number', max: 2 })}
      </div>
      ${campo(o.id + 'Meta', 'Meta ($)', d[o.id + 'Meta'], { max: 12 })}
    </fieldset>`;
  el.innerHTML = `<div class="herr">
    <form class="form" autocomplete="off" onsubmit="return false">
      ${campo('club', 'Club', d.club, { max: 80 })}
      ${campo('para', 'Para qué se necesita la plata', d.para, { max: 200 })}
      ${OPCIONES.map(opcion).join('')}
    </form>
    ${salida()}
  </div>`;
  const form = el.querySelector('form');
  const pintar = () => { el.querySelector('#hSalida').textContent = texto(d, ctx.usuario); };
  const cambio = () => {
    Object.assign(d, leerCampos(form));
    OPCIONES.forEach(o => { d[o.id] = form.querySelector('#' + o.id).checked ? 'si' : ''; });
    pintar();
    ctx.guardar(Object.assign({}, d));
  };
  form.addEventListener('input', cambio);
  form.addEventListener('change', cambio);
  montarCopiar(el, ctx);
  pintar();
}
