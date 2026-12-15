/**
 * Herramienta A4.1: presupuesto anual del club. Ingresos por cuotas (con cumplimiento esperado y becas),
 * otros ingresos y gastos por rubro, con reserva para imprevistos. Calcula el balance, el costo por jugador
 * y avisa de déficit, falta de reserva y dependencia de una sola fuente. No trae cifras por defecto: cada club
 * pone las suyas.
 */
import { campo, leerCampos, salida, montarCopiar, v } from './base.js';
import { esc } from '../ui.js';

export const pesos = n => '$' + Math.round(n).toLocaleString('es-CO');
export const num = x => { const n = parseInt(String(x || '').replace(/[^\d]/g, ''), 10); return isNaN(n) ? 0 : n; };

/** Lee líneas "concepto: valor". */
export function leerLineas(t) {
  return String(t || '').split('\n').map(l => l.trim()).filter(Boolean).map(l => {
    const m = /^(.*?)[:=]\s*\$?\s*([\d.,\s]+)$/.exec(l);
    return m ? { c: m[1].trim() || 'Sin nombre', v: num(m[2]) } : { c: l, v: 0, mala: true };
  });
}

export const RUBROS = [
  { id: 'gTorneos', t: 'Inscripciones a torneos y arbitrajes' },
  { id: 'gTransporte', t: 'Transporte a partidos' },
  { id: 'gMaterial', t: 'Balones, conos, petos y material' },
  { id: 'gUniformes', t: 'Uniformes del club' },
  { id: 'gPoliza', t: 'Póliza de accidentes' },
  { id: 'gSalud', t: 'Botiquín e hidratación' },
  { id: 'gCancha', t: 'Cancha (alquiler o mantenimiento)' },
  { id: 'gEntrenadores', t: 'Apoyo a entrenadores (transporte, formación)' },
  { id: 'gAdmin', t: 'Papelería, trámites, contador y comunicaciones' }
];

export function calcular(d) {
  const jugadores = num(d.jugadores), becas = Math.min(num(d.becas), jugadores), cuota = num(d.cuota);
  const meses = Math.min(num(d.meses) || 10, 12), cumpl = Math.min(num(d.cumplimiento) || 100, 100);
  const cuotas = (jugadores - becas) * cuota * meses * cumpl / 100;
  const inscripcion = num(d.inscripcion) * jugadores * cumpl / 100;
  const otros = leerLineas(d.otros);
  const ingresos = [{ c: `Mensualidades (${jugadores - becas} jugadores × ${pesos(cuota)} × ${meses} meses × ${cumpl}% de cumplimiento)`, v: cuotas }];
  if (inscripcion) ingresos.push({ c: `Inscripciones (${jugadores} × ${pesos(num(d.inscripcion))} × ${cumpl}%)`, v: inscripcion });
  ingresos.push(...otros.filter(o => !o.mala));
  const gastos = RUBROS.map(r => ({ c: r.t, v: num(d[r.id]) })).filter(g => g.v).concat(leerLineas(d.otrosGastos).filter(o => !o.mala));
  const totalI = ingresos.reduce((a, x) => a + x.v, 0);
  const subG = gastos.reduce((a, x) => a + x.v, 0);
  const pctRes = Math.min(num(d.reserva), 30);
  const reserva = subG * pctRes / 100;
  const totalG = subG + reserva;
  return { jugadores, becas, cuota, meses, cumpl, ingresos, gastos, totalI, subG, reserva, pctRes, totalG, balance: totalI - totalG,
    malas: leerLineas(d.otros).concat(leerLineas(d.otrosGastos)).filter(o => o.mala).map(o => o.c) };
}

export function alertas(d, r) {
  const a = [];
  if (!r.totalI && !r.totalG) return a;
  if (r.balance < 0) a.push(`Hay un déficit de ${pesos(-r.balance)}. Busca ingresos (capítulo A5) o recorta gastos antes de empezar la temporada, no a mitad de año.`);
  if (!r.pctRes) a.push('No hay reserva para imprevistos. Como ejemplo, un 5 a 10 % de los gastos cubre un viaje o una lesión no prevista.');
  const mayor = r.ingresos.reduce((m, x) => (x.v > m.v ? x : m), { v: 0 });
  if (r.totalI && mayor.v / r.totalI > 0.7 && r.ingresos.length > 0)
    a.push(`El ${Math.round(mayor.v / r.totalI * 100)} % de los ingresos viene de una sola fuente. Si falla, el club se queda sin plata: diversifica (capítulo A5).`);
  if (r.cumpl === 100 && r.cuota) a.push('Calculaste con el 100 % de las familias pagando cumplido. Es más realista usar lo que pasó el año pasado, por ejemplo un 70 u 80 %.');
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
  const lista = xs => xs.length ? xs.map(x => `• ${x.c}: ${pesos(x.v)}`).join('\n') : '[completar]';
  return `PRESUPUESTO DEL CLUB · TEMPORADA ${v(d.anio, '[año]')}
${v(d.club || (usuario && usuario.club))}
Cuota aprobada por la asamblea: ${r.cuota ? pesos(r.cuota) : '[valor]'} al mes${d.acta ? ` (${d.acta})` : ''}
Jugadores: ${r.jugadores || '[número]'}${r.becas ? `, de ellos ${r.becas} con beca` : ''}

INGRESOS ESPERADOS
${lista(r.ingresos)}
Total ingresos: ${pesos(r.totalI)}

GASTOS PREVISTOS
${lista(r.gastos)}
Subtotal: ${pesos(r.subG)}
Reserva para imprevistos (${r.pctRes} %): ${pesos(r.reserva)}
Total gastos: ${pesos(r.totalG)}

BALANCE: ${r.balance >= 0 ? 'superávit' : 'déficit'} de ${pesos(Math.abs(r.balance))}
${r.jugadores && r.meses ? `Costo por jugador: ${pesos(r.totalG / r.jugadores / r.meses)} al mes` : ''}${a.length ? '\n\nPARA REVISAR\n' + a.map(x => '! ' + x).join('\n') : ''}

Presenta este presupuesto a la junta y a la asamblea, y compáralo cada mes con lo que de verdad entró y salió.`;
}

export const listo = d => { if (!d) return false; const r = calcular(d); return Boolean(d.anio && r.jugadores && r.cuota && r.gastos.length >= 4); };

export function montar(el, ctx) {
  const d = Object.assign({ club: ctx.usuario.club || '', anio: String(new Date().getFullYear() + 1), meses: '10', cumplimiento: '80', reserva: '10' }, ctx.datos);
  el.innerHTML = `<div class="herr">
    <form class="form" autocomplete="off" onsubmit="return false">
      <div class="pair">
        ${campo('club', 'Club', d.club, { max: 80 })}
        ${campo('anio', 'Temporada', d.anio, { tipo: 'number', max: 4 })}
      </div>
      <fieldset><legend>Cuotas</legend>
        <div class="pair">
          ${campo('jugadores', 'Jugadores', d.jugadores, { tipo: 'number', max: 4 })}
          ${campo('becas', 'Con beca (no pagan)', d.becas, { tipo: 'number', max: 4 })}
        </div>
        <div class="pair">
          ${campo('cuota', 'Mensualidad aprobada ($)', d.cuota, { max: 12 })}
          ${campo('meses', 'Meses que se cobra', d.meses, { tipo: 'number', max: 2 })}
        </div>
        <div class="pair">
          ${campo('cumplimiento', '% de familias que pagan a tiempo', d.cumplimiento, { tipo: 'number', max: 3 })}
          ${campo('inscripcion', 'Inscripción anual por jugador ($, si hay)', d.inscripcion, { max: 12 })}
        </div>
        ${campo('acta', 'Acta de la asamblea que aprobó las cuotas', d.acta, { max: 80, placeholder: 'Ej.: Acta 3 de febrero de 2027' })}
      </fieldset>
      ${campo('otros', 'Otros ingresos (uno por línea: concepto: valor anual)', d.otros, { area: true, max: 1000, placeholder: 'Patrocinio ferretería: 1.200.000\nApoyo alcaldía: 2.000.000\nActividades (bingo, venta de comida): 800.000' })}
      <fieldset><legend>Gastos del año ($)</legend>
        ${RUBROS.map(g => campo(g.id, esc(g.t), d[g.id], { max: 12 })).join('')}
        ${campo('otrosGastos', 'Otros gastos (concepto: valor)', d.otrosGastos, { area: true, max: 1000 })}
        ${campo('reserva', 'Reserva para imprevistos (% de los gastos)', d.reserva, { tipo: 'number', max: 2 })}
      </fieldset>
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
