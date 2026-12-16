/**
 * Herramienta A4.1: presupuesto anual del club con flujo de caja mes a mes. Ingresos por cuotas (con becas y el
 * recaudo real), otros ingresos (confirmados o no), gastos por rubro (repartidos o en un mes), reserva para
 * imprevistos y escenario de clasificación. Calcula el balance, el costo por jugador y el saldo de cada mes, y
 * avisa de déficit, meses en rojo, dependencia de una sola fuente, ingresos no confirmados y apoyos públicos sin
 * personería. No trae cifras por defecto: cada club pone las suyas.
 */
import { campo, leerCampos, salida, montarCopiar, v } from './base.js';
import { esc } from '../ui.js';

export const pesos = n => (n < 0 ? '-$' : '$') + Math.abs(Math.round(n)).toLocaleString('es-CO');
export const num = x => { const n = parseInt(String(x || '').replace(/[^\d]/g, ''), 10); return isNaN(n) ? 0 : n; };
const MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const PUBLICO = /alcald|gobernaci|municip|indeport|instituto de deporte|ente deportivo|p[uú]blic/i;

/** Lee líneas "[MM] concepto: valor [?]". MM (1 a 12) es opcional; “?” o “(no confirmado)” marca un ingreso no seguro. */
export function leerLineas(t, conMes = true) {
  return String(t || '').split('\n').map(l => l.trim()).filter(Boolean).map(l => {
    const dudoso = /\?\s*$|\(no confirmad[oa]\)/i.test(l);
    const limpia = l.replace(/\(no confirmad[oa]\)/i, '').replace(/\?\s*$/, '').trim();
    const mm = conMes ? /^(\d{1,2})\s+(.*)$/.exec(limpia) : null;
    const mes = mm && +mm[1] >= 1 && +mm[1] <= 12 ? +mm[1] : 0;
    const resto = mes ? mm[2] : limpia;
    const m = /^(.*?)[:=]\s*\$?\s*([\d.,\s]+)$/.exec(resto);
    return m ? { c: m[1].trim() || 'Sin nombre', v: num(m[2]), mes, dudoso } : { c: l, v: 0, mala: true };
  });
}

export const RUBROS = [
  { id: 'gEntrenadores', t: 'Pago a entrenadores, con su seguridad social o ARL según el vínculo (consúltalo con un contador)' },
  { id: 'gTorneos', t: 'Inscripciones a torneos y arbitrajes' },
  { id: 'gTransporte', t: 'Transporte a partidos' },
  { id: 'gMaterial', t: 'Balones, conos, petos y material' },
  { id: 'gUniformes', t: 'Uniformes del club' },
  { id: 'gPoliza', t: 'Póliza de accidentes' },
  { id: 'gSalud', t: 'Botiquín e hidratación' },
  { id: 'gCancha', t: 'Cancha (alquiler o mantenimiento)' },
  { id: 'gAdmin', t: 'Papelería, trámites, contador, costos bancarios y 4 × 1.000' },
  { id: 'gFormacion', t: 'Formación de entrenadores y directivos' },
  { id: 'gClasif', t: 'Escenario de clasificación: viaje si el equipo avanza (ahorro repartido en el año)' }
];

export function calcular(d) {
  const jugadores = num(d.jugadores), becas = Math.min(num(d.becas), jugadores), cuota = num(d.cuota);
  const meses = Math.min(num(d.meses) || 10, 12), recaudo = Math.min(num(d.cumplimiento) || 100, 100);
  const inicio = Math.min(Math.max(num(d.mesInicio) || 2, 1), 12);
  const cobro = Array.from({ length: meses }, (_, i) => ((inicio - 1 + i) % 12) + 1);
  const cuotaMes = (jugadores - becas) * cuota * recaudo / 100;
  const cuotas = cuotaMes * meses;
  const inscripcion = num(d.inscripcion) * (jugadores - becas) * recaudo / 100;
  const lineasI = leerLineas(d.otros), lineasG = leerLineas(d.otrosGastos);
  const otros = lineasI.filter(o => !o.mala && !o.dudoso);
  const dudosos = lineasI.filter(o => !o.mala && o.dudoso);
  const ingresos = [{ c: `Mensualidades (${jugadores - becas} jugadores que pagan × ${pesos(cuota)} × ${meses} meses × ${recaudo} % de recaudo)`, v: cuotas, meses: cobro }];
  if (inscripcion) ingresos.push({ c: `Inscripciones (${jugadores - becas} × ${pesos(num(d.inscripcion))} × ${recaudo} %)`, v: inscripcion, mes: inicio });
  ingresos.push(...otros);
  const gastos = RUBROS.map(r => ({ c: r.t.replace(/ \(.*\)$/, ''), v: num(d[r.id]), mes: Math.min(num(d[r.id + 'M']), 12) || 0, id: r.id })).filter(g => g.v)
    .concat(lineasG.filter(o => !o.mala));
  const totalI = ingresos.reduce((a, x) => a + x.v, 0);
  const subG = gastos.reduce((a, x) => a + x.v, 0);
  const pctRes = Math.min(num(d.reserva), 30);
  const reserva = subG * pctRes / 100;
  const totalG = subG + reserva;

  // Flujo mes a mes, desde enero. Lo que no tiene mes se reparte en los 12 meses.
  const flujo = Array.from({ length: 12 }, () => ({ e: 0, s: 0 }));
  ingresos.forEach(x => {
    if (x.meses) x.meses.forEach(m => { flujo[m - 1].e += x.v / x.meses.length; });
    else if (x.mes) flujo[x.mes - 1].e += x.v; else flujo.forEach(f => { f.e += x.v / 12; });
  });
  gastos.concat([{ v: reserva }]).forEach(x => { if (x.mes) flujo[x.mes - 1].s += x.v; else flujo.forEach(f => { f.s += x.v / 12; }); });
  let saldo = num(d.saldoInicial);
  flujo.forEach(f => { saldo += f.e - f.s; f.saldo = saldo; });

  return { jugadores, becas, cuota, meses, recaudo, ingresos, dudosos, gastos, totalI, subG, reserva, pctRes, totalG, balance: totalI - totalG, flujo,
    malas: lineasI.concat(lineasG).filter(o => o.mala).map(o => o.c) };
}

export function alertas(d, r) {
  const a = [];
  if (!r.totalI && !r.totalG) return a;
  if (r.balance < 0) a.push(`Hay un déficit de ${pesos(-r.balance)}. Busca ingresos (capítulo A5) o recorta gastos antes de empezar la temporada, no a mitad de año.`);
  const rojos = r.flujo.map((f, i) => (f.saldo < 0 ? MESES[i] : null)).filter(Boolean);
  if (rojos.length) a.push(`La caja queda en rojo en: ${rojos.join(', ')}. Planea desde enero cómo cubrirlo: una actividad antes, un pago anticipado de cuotas aprobado por la asamblea o un ahorro de los meses buenos.`);
  if (!r.pctRes) a.push('No hay reserva para imprevistos. Como ejemplo, un 5 a 10 % de los gastos cubre un viaje o una lesión no prevista.');
  if (!num(d.gClasif)) a.push('No hay escenario de clasificación. Si el equipo avanza, ¿con qué se paga el viaje, también el de los becados?');
  if (!num(d.gEntrenadores) && d.entrenadoresVol !== 'si') a.push('No hay pago a entrenadores. Si son voluntarios, márcalo; si se les paga algo, inclúyelo con su seguridad social o ARL.');
  const mayor = r.ingresos.reduce((m, x) => (x.v > m.v ? x : m), { v: 0 });
  if (r.totalI && mayor.v / r.totalI > 0.7) a.push(`El ${Math.round(mayor.v / r.totalI * 100)} % de los ingresos viene de una sola fuente. Si falla, el club se queda sin plata: diversifica (capítulo A5).`);
  if (r.recaudo === 100 && r.cuota) a.push('Calculaste con el 100 % de recaudo. Es más realista usar lo que se recaudó el año pasado, por ejemplo un 70 u 80 %.');
  if (r.dudosos.length) a.push(`No sumé lo que marcaste como no confirmado (${r.dudosos.map(x => x.c).join(', ')}): cuéntalo cuando esté por escrito.`);
  if (d.personeria !== 'si' && r.ingresos.some(x => PUBLICO.test(x.c)))
    a.push('Presupuestaste un apoyo público, pero el club no tiene personería jurídica: sin ella no puede recibir recursos públicos (lección L1.2).');
  if (r.jugadores && r.cuota && r.meses) {
    const costo = r.totalG / r.jugadores / r.meses;
    if (costo > r.cuota) a.push(`Cada jugador le cuesta al club unos ${pesos(costo)} al mes y la cuota es de ${pesos(r.cuota)}. La diferencia debe salir de otros ingresos.`);
  }
  if (r.malas.length) a.push(`No pude leer el valor de: ${r.malas.join(', ')}. Escribe “concepto: valor”.`);
  return a;
}

export function texto(d, usuario) {
  d = d || {};
  const r = calcular(d);
  const a = alertas(d, r);
  const lista = xs => xs.length ? xs.map(x => `• ${x.c}: ${pesos(x.v)}${x.mes ? ` (${MESES[x.mes - 1]})` : ''}`).join('\n') : '[completar]';
  const flujo = r.totalI || r.totalG
    ? r.flujo.map((f, i) => `${MESES[i]}: entra ${pesos(f.e)} · sale ${pesos(f.s)} · saldo ${pesos(f.saldo)}${f.saldo < 0 ? '  ← en rojo' : ''}`).join('\n')
    : '[completa ingresos y gastos]';
  return `PRESUPUESTO DEL CLUB · TEMPORADA ${v(d.anio, '[año]')}
${v(d.club || (usuario && usuario.club))}${d.personeria === 'si' ? ' (con personería jurídica)' : ''}
Cuota aprobada por la asamblea: ${r.cuota ? pesos(r.cuota) : '[valor]'} al mes${d.acta ? ` (${d.acta})` : ''}
Jugadores: ${r.jugadores || '[número]'}${r.becas ? `, de ellos ${r.becas} con beca` : ''}${d.entrenadoresVol === 'si' ? '\nLos entrenadores son voluntarios.' : ''}

INGRESOS ESPERADOS
${lista(r.ingresos)}
Total ingresos: ${pesos(r.totalI)}${r.dudosos.length ? `\nNo confirmados (no se suman): ${r.dudosos.map(x => `${x.c} ${pesos(x.v)}`).join('; ')}` : ''}

GASTOS PREVISTOS
${lista(r.gastos)}
Subtotal: ${pesos(r.subG)}
Reserva para imprevistos (${r.pctRes} %): ${pesos(r.reserva)}
Total gastos: ${pesos(r.totalG)}

BALANCE: ${r.balance >= 0 ? 'superávit' : 'déficit'} de ${pesos(Math.abs(r.balance))}
${r.jugadores && r.meses ? `Costo por jugador (contando a todos, también los becados): ${pesos(r.totalG / r.jugadores / r.meses)} al mes` : ''}${d.especie ? `\n\nAPORTES EN ESPECIE (no se suman; sirven para mostrar el apoyo de la comunidad)\n${d.especie}` : ''}

MES A MES (saldo inicial ${pesos(num(d.saldoInicial))})
${flujo}${a.length ? '\n\nPARA REVISAR\n' + a.map(x => '! ' + x).join('\n') : ''}

Presenta el presupuesto a la asamblea junto con las cuotas, y compáralo cada mes con lo que de verdad entró y salió.`;
}

export const listo = d => { if (!d) return false; const r = calcular(d); return Boolean(d.anio && r.jugadores && r.cuota && r.gastos.length >= 4); };

export function montar(el, ctx) {
  const d = Object.assign({ club: ctx.usuario.club || '', anio: String(new Date().getFullYear() + 1), meses: '10', mesInicio: '2', cumplimiento: '80', reserva: '10' }, ctx.datos);
  const caja = (id, t) => `<label class="confirma"><input type="checkbox" id="${id}" ${d[id] === 'si' ? 'checked' : ''}><span>${esc(t)}</span></label>`;
  const rubro = g => `<div class="pair">
          ${campo(g.id, esc(g.t), d[g.id], { max: 12 })}
          ${campo(g.id + 'M', 'Mes en que se paga (vacío: repartido)', d[g.id + 'M'], { tipo: 'number', max: 2 })}
        </div>`;
  el.innerHTML = `<div class="herr">
    <form class="form" autocomplete="off" onsubmit="return false">
      <div class="pair">
        ${campo('club', 'Club', d.club, { max: 80 })}
        ${campo('anio', 'Temporada', d.anio, { tipo: 'number', max: 4 })}
      </div>
      ${caja('personeria', 'El club tiene personería jurídica')}
      ${caja('entrenadoresVol', 'Los entrenadores son voluntarios (no se les paga)')}
      ${campo('saldoInicial', 'Plata con la que empieza el año ($)', d.saldoInicial, { max: 14 })}
      <fieldset><legend>Cuotas</legend>
        <div class="pair">
          ${campo('jugadores', 'Jugadores', d.jugadores, { tipo: 'number', max: 4 })}
          ${campo('becas', 'Con beca (no pagan)', d.becas, { tipo: 'number', max: 4 })}
        </div>
        <div class="pair">
          ${campo('cuota', 'Mensualidad aprobada ($)', d.cuota, { max: 12 })}
          ${campo('cumplimiento', '% recaudado el año pasado', d.cumplimiento, { tipo: 'number', max: 3 })}
        </div>
        <div class="pair">
          ${campo('meses', 'Meses que se cobra', d.meses, { tipo: 'number', max: 2 })}
          ${campo('mesInicio', 'Mes en que empieza el cobro (1 a 12)', d.mesInicio, { tipo: 'number', max: 2 })}
        </div>
        ${campo('inscripcion', 'Inscripción anual por jugador ($, si hay)', d.inscripcion, { max: 12 })}
        ${campo('acta', 'Acta de la asamblea que aprobó las cuotas', d.acta, { max: 80, placeholder: 'Ej.: Acta 3 de febrero de 2027' })}
      </fieldset>
      ${campo('otros', 'Otros ingresos (uno por línea: [mes] concepto: valor; “?” al final si no está confirmado)', d.otros, { area: true, max: 1000, placeholder: '3 Patrocinio ferretería: 1.200.000\n6 Bingo: 800.000\nApoyo de un comerciante: 500.000 ?' })}
      <fieldset><legend>Gastos del año ($)</legend>
        ${RUBROS.map(rubro).join('')}
        ${campo('otrosGastos', 'Otros gastos ([mes] concepto: valor)', d.otrosGastos, { area: true, max: 1000 })}
        ${campo('reserva', 'Reserva para imprevistos (% de los gastos)', d.reserva, { tipo: 'number', max: 2 })}
      </fieldset>
      ${campo('especie', 'Aportes en especie (opcional: cancha prestada, transporte, voluntarios, con un valor aproximado)', d.especie, { area: true, max: 400 })}
    </form>
    ${salida()}
  </div>`;
  const form = el.querySelector('form');
  const pintar = () => { el.querySelector('#hSalida').textContent = texto(d, ctx.usuario); };
  const cambio = () => {
    Object.assign(d, leerCampos(form));
    ['personeria', 'entrenadoresVol'].forEach(id => { d[id] = form.querySelector('#' + id).checked ? 'si' : ''; });
    pintar();
    ctx.guardar(Object.assign({}, d));
  };
  form.addEventListener('input', cambio);
  form.addEventListener('change', cambio);
  montarCopiar(el, ctx);
  pintar();
}
