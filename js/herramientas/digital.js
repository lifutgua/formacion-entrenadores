/**
 * Herramienta A3.2: plan digital del club. Para cada necesidad (comunicación, archivo, pagos, asistencia,
 * inscripciones, calendario) el club anota qué usa y quién administra; la herramienta agrega la estructura
 * de carpetas y avisa de los riesgos más comunes: un solo administrador, cuentas personales, sin verificación
 * en dos pasos, datos de jugadores en enlaces abiertos o sin copia de seguridad.
 */
import { campo, leerCampos, salida, montarCopiar, v } from './base.js';
import { esc } from '../ui.js';

export const NECESIDADES = [
  { id: 'com', t: 'Comunicación con las familias', ej: 'Ej.: número del club y una comunidad con un grupo por categoría' },
  { id: 'arch', t: 'Archivo del club (carpetas, actas, soportes)', ej: 'Ej.: carpeta compartida en la nube con el correo del club' },
  { id: 'pagos', t: 'Registro de pagos (solo tesorería)', ej: 'Ej.: hoja de cálculo con los recibos y comprobantes' },
  { id: 'asist', t: 'Asistencia (coordinación y entrenadores)', ej: 'Ej.: formato impreso y foto al final del mes' },
  { id: 'insc', t: 'Inscripciones', ej: 'Ej.: formulario para datos básicos; documentos en persona' },
  { id: 'cal', t: 'Calendario', ej: 'Ej.: imagen del calendario fijada en el grupo' }
];

export const SEGURIDAD = [
  { id: 'sDos', t: 'Cada cuenta del club (correo, nube, grupos, redes) tiene al menos dos administradores.', p: 1 },
  { id: 'sCelular', t: 'No hay documentos de jugadores en celulares personales: están en la carpeta del club.', p: 1 },
  { id: 'sCorreo', t: 'Las cuentas del club están a nombre de un correo del club, no del correo personal de alguien.', p: 1 },
  { id: 'sBloqueo', t: 'Los celulares de quienes manejan datos tienen bloqueo de pantalla, borrado a distancia y sin descarga automática de fotos de WhatsApp.', p: 2 },
  { id: 'sVerif', t: 'El correo del club y el WhatsApp de quienes administran tienen la verificación en dos pasos activada.', p: 2 },
  { id: 'sEnlaces', t: 'Ningún listado con datos de jugadores está en un enlace abierto ni en un grupo (lección L6.1).', p: 2 },
  { id: 'sNumero', t: 'El club tiene un número propio de WhatsApp, administrado por dos personas.', p: 3 },
  { id: 'sCopia', t: 'La copia de seguridad mensual tiene responsable y lugar fijo, y hay respaldo en papel de los contactos de emergencia.', p: 3 },
  { id: 'sClaves', t: 'Las claves se cambian cuando alguien deja su función, y se entregan con acta (lección A1.2).', p: 3 }
];

const CARPETAS = `📁 {club} (en la cuenta del club)
  📁 01 Club: estatutos, reconocimiento, actas, contratos · acceso: junta
  📁 02 Jugadores: por temporada; documentos y autorizaciones · acceso: secretaría y responsable de datos
  📁 03 Tesorería: recibos, comprobantes, informes · acceso: tesorería y quien revisa
  📁 04 Deportivo: calendario, asistencia, planillas · acceso: coordinación y entrenadores
  📁 05 Comunicaciones: fotos autorizadas, piezas para redes · acceso: comunicaciones`;

const PERDIDA = `SI SE PIERDE O ROBAN UN CELULAR CON INFORMACIÓN DEL CLUB
1. Llamar al operador para bloquear la línea.
2. Desde otro equipo, cambiar las claves del correo y la nube, y borrar el celular a distancia.
3. El otro administrador saca ese número del grupo, la comunidad y las redes.
4. Si había datos de jugadores, avisar a las familias y evaluar el aviso a la Superintendencia de Industria y Comercio (lección L6.1).`;

export function alertas(d) {
  const a = SEGURIDAD.filter(s => d[s.id] !== 'si').sort((x, y) => x.p - y.p).map(s => (s.p === 1 ? '[Prioridad] ' : '') + s.t);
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

${PERDIDA}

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
