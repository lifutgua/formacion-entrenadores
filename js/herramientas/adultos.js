/**
 * Herramienta L4.1: registro de los adultos que tienen contacto con los jugadores y de la consulta
 * del registro de inhabilidades por delitos sexuales contra menores (Ley 1918 de 2018, modificada por la Ley 2375 de 2024).
 */
import { campo, leerCampos, salida, montarCopiar, v } from './base.js';

const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

/** Lee "Nombre; rol; fecha de consulta" (fecha dd/mm/aaaa o aaaa-mm-dd, opcional). */
export function leerAdulto(linea) {
  const p = linea.split(/[;\t]/).map(x => x.trim());
  const nombre = p[0] || '';
  const rol = p[1] || '';
  const f = p[2] || '';
  let fecha = null;
  let m;
  if ((m = f.match(/^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})$/))) fecha = new Date(Number(m[3]), Number(m[2]) - 1, Number(m[1]));
  else if ((m = f.match(/^(\d{4})[/.-](\d{1,2})[/.-](\d{1,2})$/))) fecha = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  const valida = fecha && !isNaN(fecha) && fecha.getFullYear() > 2000;
  return { nombre, rol, textoFecha: f, fecha: valida ? fecha : null, errorFecha: Boolean(f) && !valida };
}

const fechaLarga = d => `${d.getDate()} de ${MESES[d.getMonth()]} de ${d.getFullYear()}`;

function revisar(d, hoy = new Date()) {
  const meses = 4;
  const adultos = String(d.adultos || '').split('\n').map(x => x.trim()).filter(Boolean).map(leerAdulto);
  adultos.forEach(a => {
    if (!a.fecha) { a.estado = a.errorFecha ? 'error' : 'pendiente'; return; }
    if (a.fecha > hoy) { a.estado = 'error'; return; }
    const limite = new Date(a.fecha); limite.setMonth(limite.getMonth() + meses);
    a.proxima = limite;
    a.estado = limite < hoy ? 'vencida' : 'ok';
  });
  return { meses, adultos };
}

export function texto(d, usuario) {
  d = d || {};
  const r = revisar(d);
  const ok = r.adultos.filter(a => a.estado === 'ok').length;
  const linea = a => {
    const quien = `${v(a.nombre, '(sin nombre)')}${a.rol ? ' · ' + a.rol : ' · [rol]'}`;
    if (a.estado === 'ok') return `[✓] ${quien}: consultado el ${fechaLarga(a.fecha)}. Próxima consulta: ${fechaLarga(a.proxima)}`;
    if (a.estado === 'vencida') return `[!] ${quien}: la última consulta fue el ${fechaLarga(a.fecha)}. Toca consultar de nuevo`;
    if (a.estado === 'error') return `[?] ${quien}: revisa la fecha “${a.textoFecha}”`;
    return `[ ] ${quien}: SIN CONSULTAR. No debe tener contacto con los jugadores hasta consultarlo`;
  };
  return `ADULTOS CON CONTACTO CON LOS JUGADORES
Club: ${v(d.club || (usuario && usuario.club))}
Responsable de protección: ${v(d.responsable)}
Regla: consultar el registro antes de empezar y actualizar la consulta cada ${r.meses} meses (Ley 1918 de 2018, art. 4).

${r.adultos.length ? r.adultos.map(linea).join('\n') : '[escribe la lista de adultos]'}

RESUMEN: ${ok} de ${r.adultos.length} adultos con consulta al día.
${d.autorizacion === 'si' ? '[✓]' : '[ ]'} Cada adulto firmó su autorización para la consulta.
${d.archivo === 'si' ? '[✓]' : '[ ]'} Las constancias se guardan con reserva, solo con acceso del responsable.`;
}

export const listo = d => {
  if (!d || !d.responsable) return false;
  const r = revisar(d);
  return r.adultos.length > 0 && r.adultos.every(a => a.estado === 'ok' && a.rol) && d.autorizacion === 'si' && d.archivo === 'si';
};

export function montar(el, ctx) {
  const d = Object.assign({ club: ctx.usuario.club || '' }, ctx.datos);
  const caja = (id, t) => `<label class="confirma"><input type="checkbox" id="${id}" ${d[id] === 'si' ? 'checked' : ''}><span>${t}</span></label>`;
  el.innerHTML = `<div class="herr">
    <form class="form" autocomplete="off" onsubmit="return false">
      <div class="pair">
        ${campo('club', 'Club', d.club, { max: 80 })}
        ${campo('responsable', 'Responsable de protección del club', d.responsable, { max: 80 })}
      </div>
      ${campo('adultos', 'Adultos: uno por línea, con nombre, rol y fecha de la última consulta, separados por punto y coma', d.adultos, { area: true, max: 3000, placeholder: 'Carlos Pérez; entrenador sub-13; 15/01/2026\nLuisa Gómez; utilera voluntaria;\nJorge Díaz; conductor de la buseta; 2025-08-02' })}
      <p class="note">Si a alguien no lo han consultado, deja la fecha vacía. Incluye a quienes ayudan sin pago. La herramienta avisa cuando pasan 4 meses desde la última consulta.</p>
      <fieldset><legend>Autorización y reserva</legend>
        ${caja('autorizacion', 'Cada adulto firmó su autorización para la consulta')}
        ${caja('archivo', 'Guardamos las constancias con reserva, solo con acceso del responsable de protección')}
      </fieldset>
    </form>
    ${salida()}
  </div>`;
  const form = el.querySelector('form');
  const pintar = () => { el.querySelector('#hSalida').textContent = texto(d, ctx.usuario); };
  const cambio = () => {
    Object.assign(d, leerCampos(form));
    ['autorizacion', 'archivo'].forEach(id => { d[id] = form.querySelector('#' + id).checked ? 'si' : ''; });
    pintar();
    ctx.guardar(Object.assign({}, d));
  };
  form.addEventListener('input', cambio);
  form.addEventListener('change', cambio);
  montarCopiar(el, ctx);
  pintar();
}
