/**
 * Herramienta L4.1: registro de los adultos que tienen contacto con los jugadores y de la consulta
 * del registro de inhabilidades por delitos sexuales contra menores (Ley 1918 de 2018, modificada por la Ley 2375 de 2024).
 */
import { campo, leerCampos, salida, montarCopiar, v } from './base.js';

const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

/** Lee "Nombre; rol; fecha de consulta; COCED" (fecha dd/mm/aaaa o aaaa-mm-dd; COCED sí/no, solo para entrenadores). */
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
  const entrenador = /entren|prepar|t[eé]cnic|arquer|director t/i.test(rol);
  const coced = /^s[ií]$/i.test(p[3] || '');
  return { nombre, rol, textoFecha: f, fecha: valida ? fecha : null, errorFecha: Boolean(f) && !valida, entrenador, coced };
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
    const coced = a.entrenador && !a.coced ? '\n    ! Falta confirmar su inscripción en el COCED (Ley 2210 de 2022)' : '';
    if (a.estado === 'ok') return `[✓] ${quien}: consultado el ${fechaLarga(a.fecha)}. Próxima consulta: ${fechaLarga(a.proxima)}${coced}`;
    if (a.estado === 'vencida') return `[!] ${quien}: la última consulta fue el ${fechaLarga(a.fecha)}. Toca consultar de nuevo${coced}`;
    if (a.estado === 'error') return `[?] ${quien}: revisa la fecha “${a.textoFecha}”${coced}`;
    return `[ ] ${quien}: SIN CONSULTAR. No debe tener contacto con los jugadores hasta consultarlo${coced}`;
  };
  return `ADULTOS CON CONTACTO CON LOS JUGADORES
Club: ${v(d.club || (usuario && usuario.club))}
Responsable de protección: ${v(d.responsable)}
Regla: consultar el registro antes de empezar y actualizar la consulta cada ${r.meses} meses (Ley 1918 de 2018, art. 4).

${r.adultos.length ? r.adultos.map(linea).join('\n') : '[escribe la lista de adultos]'}

RESUMEN: ${ok} de ${r.adultos.length} adultos con consulta al día.
${d.autorizacion === 'si' ? '[✓]' : '[ ]'} Cada adulto firmó su autorización para la consulta.
${d.archivo === 'si' ? '[✓]' : '[ ]'} Las constancias se guardan con reserva, solo con acceso del responsable.
${d.conducta === 'si' ? '[✓]' : '[ ]'} Todos los adultos firmaron el compromiso de conducta.

────────────────────────────
COMPROMISO DE CONDUCTA (para que lo firme cada adulto)
Yo, ____________________, con documento ________, en mi rol de ____________ en ${v(d.club || (usuario && usuario.club), 'el club')}, me comprometo a:
1. No quedarme a solas con un jugador en un espacio cerrado.
2. Comunicarme con los jugadores solo por los canales del equipo, o con copia a su familia.
3. Transportar jugadores solo con autorización escrita de su familia y nunca a un solo niño.
4. Respetar las reglas de supervisión en vestuarios, viajes y alojamientos.
5. Tomar o publicar fotos y videos solo con autorización de las familias.
6. No usar castigos físicos ni tratos humillantes.
7. Denunciar en menos de 24 horas cualquier indicio de abuso, y avisar al responsable de protección.
Si incumplo, el club puede apartarme del contacto con los jugadores.
Firma: ____________________  Fecha: ____________

────────────────────────────
MODELO DE AUTORIZACIÓN PARA LA CONSULTA
Yo, ____________________, con documento ________, autorizo de manera libre, expresa e informada a ${v(d.club || (usuario && usuario.club), 'el club')} para consultar el registro de inhabilidades por delitos sexuales contra menores de la Policía Nacional (Ley 1918 de 2018), al vincularme y cada cuatro meses mientras tenga contacto con los jugadores. Entiendo que la finalidad es solo verificar si puedo trabajar con menores y que el resultado se guardará con reserva.
Firma: ____________________  Fecha: ____________`;
}

export const listo = d => {
  if (!d || !d.responsable) return false;
  const r = revisar(d);
  return r.adultos.length > 0 && r.adultos.every(a => a.estado === 'ok' && a.rol && (!a.entrenador || a.coced)) && d.autorizacion === 'si' && d.archivo === 'si' && d.conducta === 'si';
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
      ${campo('adultos', 'Adultos: uno por línea, con nombre, rol, fecha de la última consulta y, si es entrenador, “sí” o “no” según esté inscrito en el COCED, separados por punto y coma', d.adultos, { area: true, max: 3000, placeholder: 'Carlos Pérez; entrenador sub-13; 15/01/2026; sí\nLuisa Gómez; utilera voluntaria;\nJorge Díaz; conductor de la buseta; 2025-08-02' })}
      <p class="note">Si a alguien no lo han consultado, deja la fecha vacía. Incluye a quienes ayudan sin pago. La herramienta avisa cuando pasan 4 meses desde la última consulta.</p>
      <fieldset><legend>Autorización y reserva</legend>
        ${caja('autorizacion', 'Cada adulto firmó su autorización para la consulta')}
        ${caja('archivo', 'Guardamos las constancias con reserva, solo con acceso del responsable de protección')}
        ${caja('conducta', 'Todos los adultos firmaron el compromiso de conducta')}
      </fieldset>
    </form>
    ${salida()}
  </div>`;
  const form = el.querySelector('form');
  const pintar = () => { el.querySelector('#hSalida').textContent = texto(d, ctx.usuario); };
  const cambio = () => {
    Object.assign(d, leerCampos(form));
    ['autorizacion', 'archivo', 'conducta'].forEach(id => { d[id] = form.querySelector('#' + id).checked ? 'si' : ''; });
    pintar();
    ctx.guardar(Object.assign({}, d));
  };
  form.addEventListener('input', cambio);
  form.addEventListener('change', cambio);
  montarCopiar(el, ctx);
  pintar();
}
