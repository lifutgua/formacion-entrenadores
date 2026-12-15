/**
 * Herramienta A4.3: rendición de cuentas a las familias en una página. Saldo inicial, ingresos y gastos por
 * concepto, saldo final calculado y comparado con lo que hay en caja y banco, en qué se usó la plata y qué viene.
 * Sin nombres de familias deudoras.
 */
import { campo, leerCampos, salida, montarCopiar, v } from './base.js';
import { pesos, num, leerLineas } from './presupuesto.js';

export function calcular(d) {
  const ing = leerLineas(d.ingresos, false), gas = leerLineas(d.gastos, false);
  const ti = ing.reduce((a, x) => a + x.v, 0), tg = gas.reduce((a, x) => a + x.v, 0);
  const inicial = num(d.inicial), final = inicial + ti - tg;
  const real = d.caja || d.banco ? num(d.caja) + num(d.banco) : null;
  return { ing, gas, ti, tg, inicial, final, real, malas: ing.concat(gas).filter(x => x.mala).map(x => x.c) };
}

export function texto(d, usuario) {
  d = d || {};
  const r = calcular(d);
  const lista = xs => xs.filter(x => !x.mala).length ? xs.filter(x => !x.mala).map(x => `• ${x.c}: ${pesos(x.v)}`).join('\n') : '[completar]';
  const a = [];
  if (r.real !== null && r.real !== r.final)
    a.push(`El saldo calculado (${pesos(r.final)}) no coincide con lo que hay en caja y banco (${pesos(r.real)}): diferencia de ${pesos(Math.abs(r.final - r.real))}. Revisa los soportes antes de presentar el informe.`);
  if (r.malas.length) a.push(`No pude leer el valor de: ${r.malas.join(', ')}. Escribe “concepto: valor”.`);
  if (/\b(debe|deben|moroso)/i.test((d.logros || '') + (d.pendientes || ''))) a.push('Revisa que el informe no señale a familias que deben: las deudas se informan solo en total.');
  return `RENDICIÓN DE CUENTAS A LAS FAMILIAS
${v(d.club || (usuario && usuario.club))} · Periodo: ${v(d.periodo, '[desde y hasta]')}

SALDO AL INICIO: ${pesos(r.inicial)}

LO QUE ENTRÓ
${lista(r.ing)}
Total: ${pesos(r.ti)}

LO QUE SALIÓ
${lista(r.gas)}
Total: ${pesos(r.tg)}

SALDO AL FINAL: ${pesos(r.final)}${r.real !== null ? `\nEn caja (arqueo firmado por dos personas): ${pesos(num(d.caja))} · En banco: ${pesos(num(d.banco))} · Total: ${pesos(r.real)}` : ''}${d.porCobrar ? `\nCuotas pendientes por cobrar (total): ${pesos(num(d.porCobrar))}` : ''}

EN QUÉ SE NOTÓ LA PLATA
${v(d.logros, '[Ej.: 20 balones nuevos, inscripción de 3 categorías al torneo, póliza para todos los jugadores]')}

LO QUE VIENE
${v(d.pendientes, '[Próximos gastos grandes y cómo se van a cubrir]')}

Los soportes (recibos, comprobantes y extractos) se pueden consultar con la tesorería, en persona y sin copias de los datos de otras familias: ${v(d.soportes, '[dónde y con quién]')}. Las becas y las deudas de cada familia son reservadas.

Presenta: ${v(d.tesorero, '[tesorería]')} · Revisó: ${v(d.reviso, '[otra persona de la junta o el control]')}${a.length ? '\n\nANTES DE PRESENTAR\n' + a.map(x => '! ' + x).join('\n') : ''}`;
}

export const listo = d => { if (!d) return false; const r = calcular(d); return Boolean(d.periodo && r.ing.length && r.gas.length && d.logros && d.soportes && d.reviso && (r.real === null || r.real === r.final)); };

export function montar(el, ctx) {
  const d = Object.assign({ club: ctx.usuario.club || '' }, ctx.datos);
  el.innerHTML = `<div class="herr">
    <form class="form" autocomplete="off" onsubmit="return false">
      <div class="pair">
        ${campo('club', 'Club', d.club, { max: 80 })}
        ${campo('periodo', 'Periodo', d.periodo, { max: 60, placeholder: 'Ej.: enero a junio de 2027' })}
      </div>
      ${campo('inicial', 'Saldo al inicio del periodo ($)', d.inicial, { max: 14 })}
      ${campo('ingresos', 'Lo que entró (uno por línea: concepto: valor)', d.ingresos, { area: true, max: 1000, placeholder: 'Mensualidades: 4.500.000\nPatrocinio: 600.000' })}
      ${campo('gastos', 'Lo que salió (concepto: valor)', d.gastos, { area: true, max: 1000, placeholder: 'Arbitrajes: 900.000\nBalones: 450.000' })}
      <div class="pair">
        ${campo('caja', 'Efectivo en caja hoy, según el arqueo ($)', d.caja, { max: 14 })}
        ${campo('banco', 'Saldo en el banco hoy ($)', d.banco, { max: 14 })}
      </div>
      <div class="pair">
        ${campo('porCobrar', 'Cuotas pendientes por cobrar, en total ($)', d.porCobrar, { max: 14 })}
      </div>
      ${campo('logros', 'En qué se notó la plata', d.logros, { area: true, max: 400 })}
      ${campo('pendientes', 'Lo que viene', d.pendientes, { area: true, max: 300 })}
      ${campo('soportes', 'Dónde pueden consultar los soportes', d.soportes, { max: 120, placeholder: 'Ej.: con la tesorera, en la sede, previa cita' })}
      <div class="pair">
        ${campo('tesorero', 'Presenta', d.tesorero, { max: 60 })}
        ${campo('reviso', 'Revisó', d.reviso, { max: 60 })}
      </div>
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
