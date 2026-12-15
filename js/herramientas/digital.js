/**
 * Herramienta A3.2: plan digital del club. Para cada necesidad (comunicación, archivo, pagos, asistencia,
 * inscripciones, calendario) el club anota qué usa y quién administra; la herramienta agrega la estructura
 * de carpetas y avisa de los riesgos más comunes: un solo administrador, cuentas personales, sin verificación
 * en dos pasos, datos de jugadores en enlaces abiertos o sin copia de seguridad.
 */
import { campo, leerCampos, salida, montarCopiar, v } from './base.js';
import { esc } from '../ui.js';

export const NECESIDADES = [
  { id: 'com', t: 'Comunicación con las familias', ej: 'Ej.: un grupo de familias por categoría, solo administradores publican' },
  { id: 'arch', t: 'Archivo del club (carpetas, actas, soportes)', ej: 'Ej.: carpeta compartida en la nube con el correo del club' },
  { id: 'pagos', t: 'Registro de pagos', ej: 'Ej.: hoja de cálculo con los recibos numerados' },
  { id: 'asist', t: 'Asistencia', ej: 'Ej.: formato impreso y foto al final del mes' },
  { id: 'insc', t: 'Inscripciones', ej: 'Ej.: formulario en línea más la ficha firmada' },
  { id: 'cal', t: 'Calendario', ej: 'Ej.: imagen del calendario fijada en el grupo' }
];

export const SEGURIDAD = [
  { id: 'sCorreo', t: 'El club tiene un correo propio, y las cuentas (redes, nube, grupos) están a nombre de ese correo, no de una persona.' },
  { id: 'sDos', t: 'Cada cuenta del club tiene al menos dos administradores.' },
  { id: 'sVerif', t: 'El correo del club y el WhatsApp de quienes administran tienen la verificación en dos pasos activada.' },
  { id: 'sEnlaces', t: 'Ningún listado con datos de jugadores está en un enlace abierto ni en un grupo (lección L6.1).' },
  { id: 'sCopia', t: 'Una vez al mes se hace una copia de seguridad de lo importante, y hay respaldo en papel de lo esencial.' },
  { id: 'sClaves', t: 'Las claves se cambian cuando alguien deja su función, y se entregan con acta (lección A1.2).' }
];

const CARPETAS = `📁 ${'{club}'} (en la cuenta del club)
  📁 1. Club: estatutos, reconocimiento, RUT, actas
  📁 2. Jugadores: por categoría (acceso solo para secretaría y coordinación)
  📁 3. Dinero: recibos, soportes, informes mensuales
  📁 4. Deportivo: calendario, planes de entrenamiento, asistencia
  📁 5. Comunicaciones: logos, fotos autorizadas, piezas para redes`;

export function alertas(d) {
  const a = SEGURIDAD.filter(s => d[s.id] !== 'si').map(s => s.t);
  const admins = String(d.admins || '').split(/[,\n]/).map(x => x.trim()).filter(Boolean);
  if (d.admins && admins.length < 2) a.unshift('Solo hay un administrador anotado. Si esa persona se va o pierde el celular, el club pierde el acceso.');
  return a;
}

export function texto(d, usuario) {
  d = d || {};
  const club = v(d.club || (usuario && usuario.club));
  const filas = NECESIDADES.map(n => `• ${n.t}: ${v(d[n.id], '[qué usa el club]')}${d[n.id + 'R'] ? ` · Responsable: ${d[n.id + 'R']}` : ''}`).join('\n');
  const a = alertas(d);
  return `PLAN DIGITAL DEL CLUB
${club}
Correo del club: ${v(d.correo)}
Administradores de las cuentas: ${v(d.admins, '[al menos dos nombres]')}

QUÉ USAMOS PARA CADA COSA
${filas}

ESTRUCTURA DE CARPETAS
${CARPETAS.replace('{club}', club)}

REGLAS DE LOS GRUPOS DE FAMILIAS
• Los grupos son con las familias, no con los jugadores (lección L4.1).
• Avisos, horarios y cambios: sin datos personales de los jugadores ni fotos sin autorización (lecciones L6.2 y L6.3).
• Los temas de un solo jugador se hablan en privado con su familia, no en el grupo.
${d.reglas ? '• ' + d.reglas + '\n' : ''}${a.length ? '\nPARA MEJORAR\n' + a.map(x => '! ' + x).join('\n') : '\nLas cuentas del club están protegidas.'}`;
}

export const listo = d => Boolean(d && d.correo && d.admins && NECESIDADES.every(n => d[n.id]));

export function montar(el, ctx) {
  const d = Object.assign({ club: ctx.usuario.club || '' }, ctx.datos);
  const fila = n => `<div class="pair">
        ${campo(n.id, esc(n.t), d[n.id], { max: 160, placeholder: n.ej })}
        ${campo(n.id + 'R', 'Responsable', d[n.id + 'R'], { max: 60 })}
      </div>`;
  const caja = s => `<label class="confirma"><input type="checkbox" id="${s.id}" ${d[s.id] === 'si' ? 'checked' : ''}><span>${esc(s.t)}</span></label>`;
  el.innerHTML = `<div class="herr">
    <form class="form" autocomplete="off" onsubmit="return false">
      ${campo('club', 'Club', d.club, { max: 80 })}
      <div class="pair">
        ${campo('correo', 'Correo del club', d.correo, { max: 120, placeholder: 'Un correo usado solo para el club' })}
        ${campo('admins', 'Administradores de las cuentas', d.admins, { max: 160, placeholder: 'Dos nombres, separados por coma' })}
      </div>
      <fieldset><legend>Qué usa el club para cada cosa</legend>${NECESIDADES.map(fila).join('')}</fieldset>
      <fieldset><legend>Seguridad de las cuentas</legend>${SEGURIDAD.map(caja).join('')}</fieldset>
      ${campo('reglas', 'Otra regla para los grupos (opcional)', d.reglas, { max: 200 })}
    </form>
    ${salida()}
  </div>`;
  const form = el.querySelector('form');
  const pintar = () => { el.querySelector('#hSalida').textContent = texto(d, ctx.usuario); };
  const cambio = () => {
    Object.assign(d, leerCampos(form));
    SEGURIDAD.forEach(s => { d[s.id] = form.querySelector('#' + s.id).checked ? 'si' : ''; });
    pintar();
    ctx.guardar(Object.assign({}, d));
  };
  form.addEventListener('input', cambio);
  form.addEventListener('change', cambio);
  montarCopiar(el, ctx);
  pintar();
}
