/**
 * Herramienta A5.1: plan de ingresos propios. El club elige entre diez formas de generar ingresos, pone
 * responsable, mes y meta, y recibe el plan con los cuidados de cada una y las líneas listas para pegar en el
 * presupuesto (lección A4.1).
 */
import { campo, leerCampos, salida, montarCopiar, v } from './base.js';
import { esc } from '../ui.js';
import { pesos, num } from './presupuesto.js';

export const OPCIONES = [
  { id: 'festival', t: 'Festival o torneo propio', c: 'Inscripción por equipo, venta de comida y patrocinio del evento. Permiso del escenario y, según el público esperado, permiso de la alcaldía y plan de emergencias; botiquín y árbitros.' },
  { id: 'vacaciones', t: 'Escuela de vacaciones', c: 'Cupos para niños que no son del club en junio o diciembre. Inscripción y autorizaciones de cada familia, adultos verificados y suficientes (L4.1), póliza que los cubra (L5.2), protocolos de calor y salida (A2.3).' },
  { id: 'articulos', t: 'Venta de uniformes y artículos del club', c: 'Antes de vender, consulta con el contador el IVA, la factura y el impuesto municipal (lección L7.2).' },
  { id: 'comida', t: 'Venta de comida en partidos y eventos', c: 'Permisos de la alcaldía y personas con curso de manipulación de alimentos. Lo vendido entra con recibo.' },
  { id: 'rifas', t: 'Rifas y bingos', c: 'Son juegos de suerte y azar: necesitan autorización previa (lección L7.2). Pregunta en la alcaldía qué entidad la da. Las rifas permanentes están prohibidas.' },
  { id: 'social', t: 'Evento social de la comunidad', c: 'Un compartir, un bazar o una noche cultural. Si hay licor para adultos, en un espacio y horario sin jugadores menores y con permiso.' },
  { id: 'padrinos', t: 'Padrinos de cupos', c: 'Una persona o negocio cubre la cuota de un jugador. El padrino no necesita saber quién es el jugador (lección A4.2).' },
  { id: 'donaciones', t: 'Donaciones de personas y empresas', c: 'En dinero o en especie, con recibo; lo de especie va al inventario (A3.1). El certificado de donación solo es posible en el régimen especial (lección L7.2).' },
  { id: 'patrocinio', t: 'Patrocinio de comercios y empresas', c: 'Por escrito, con contraprestaciones claras (lecciones A5.2 y A5.3). No es una donación: si el club tiene personería, pregunta al contador si se factura con IVA (lección L7.2).' },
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
  if (d.rifas === 'si' && d.autorizacion !== 'si') a.push('Elegiste rifas o bingos, pero no marcaste que ya tienen la autorización. Sin ella no se vende ni una boleta.');
  if (d.vendedores === 'si') a.push('Marcaste que los jugadores venden en alguna actividad. Los jugadores menores no son vendedores del club: cambia el plan.');
  if (total) { const mayor = elegidas.reduce((m, o) => (num(d[o.id + 'Meta']) > num(d[m.id + 'Meta']) ? o : m), elegidas[0]); if (num(d[mayor.id + 'Meta']) / total > 0.5 && elegidas.length > 1) a.push(`Más de la mitad de la meta sale de “${mayor.t}”. Si falla, el plan se cae: reparte mejor (lección A4.1).`); }
  if (d.vacaciones === 'si') a.push('Escuela de vacaciones: autorizaciones de cada familia, adultos verificados, póliza que cubra a los participantes y protocolos de calor y salida.');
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
      <label class="confirma"><input type="checkbox" id="autorizacion" ${d.autorizacion === 'si' ? 'checked' : ''}><span>Si hay rifa o bingo: ya tenemos la autorización.</span></label>
      <label class="confirma"><input type="checkbox" id="vendedores" ${d.vendedores === 'si' ? 'checked' : ''}><span>En alguna actividad, los jugadores venden boletas o productos.</span></label>
      ${OPCIONES.map(opcion).join('')}
    </form>
    ${salida()}
  </div>`;
  const form = el.querySelector('form');
  const pintar = () => { el.querySelector('#hSalida').textContent = texto(d, ctx.usuario); };
  const cambio = () => {
    Object.assign(d, leerCampos(form));
    OPCIONES.map(o => o.id).concat('autorizacion', 'vendedores').forEach(id => { d[id] = form.querySelector('#' + id).checked ? 'si' : ''; });
    pintar();
    ctx.guardar(Object.assign({}, d));
  };
  form.addEventListener('input', cambio);
  form.addEventListener('change', cambio);
  montarCopiar(el, ctx);
  pintar();
}
