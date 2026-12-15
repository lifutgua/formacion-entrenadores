/**
 * Herramienta A1.2: quién hace qué en el club. Para cada función del día a día, un responsable y un suplente,
 * con alertas: funciones sin responsable, suplentes repetidos, personas con demasiadas tareas, manejo del dinero
 * sin control, protección en manos de un entrenador y funciones con contacto sin verificación. Incluye el
 * calendario de vencimientos que lleva la función de cumplimiento.
 */
import { campo, leerCampos, salida, montarCopiar, v } from './base.js';
import { esc } from '../ui.js';

export const FUNCIONES = [
  { id: 'rep', t: 'Representación del club', d: 'Firma, trámites y relación con la liga, la alcaldía y quien presta la cancha', clave: true },
  { id: 'tes', t: 'Tesorería', d: 'Recibe cuotas, paga, guarda soportes y rinde cuentas. Sin efectivo en manos de entrenadores ni cuentas personales', clave: true },
  { id: 'sec', t: 'Secretaría, afiliaciones y datos', d: 'Carpetas de jugadores, inscripciones, actas; atiende las consultas sobre datos (lección L6.1)', clave: true },
  { id: 'cumpl', t: 'Cumplimiento', d: 'Calendario de vencimientos del club (ver abajo). Puede ser la misma persona de la secretaría', clave: true },
  { id: 'coord', t: 'Coordinación deportiva', d: 'Categorías, horarios, entrenadores, plan de la temporada' },
  { id: 'prot', t: 'Protección de los jugadores', d: 'Recibe alertas y activa la ruta (lecciones I3 y L4.3). Mejor que no sea un entrenador', clave: true },
  { id: 'emerg', t: 'Botiquín y emergencias', d: 'Botiquín completo y protocolo a mano (lección I4)', clave: true, contacto: true },
  { id: 'partido', t: 'Delegado de partido', d: 'Planillas, carnés, tarjetas y boletines (lección L10.1)', contacto: true },
  { id: 'com', t: 'Comunicaciones', d: 'Grupo de familias y redes del club, con dos administradores (lección L6.3)' },
  { id: 'mat', t: 'Material y uniformes', d: 'Inventario, préstamo y cuidado' }
];

export const VENCIMIENTOS = [
  'Consulta de inhabilidades de todos los adultos: al vincularlos y cada 4 meses (lección L4.1).',
  'Reconocimiento deportivo: actualizarlo cuando cambie la junta y renovarlo antes de que venza a los 5 años (lección L2.2).',
  'Afiliación de cada jugador nuevo: informarla a la entidad de deportes del municipio dentro de 5 días (lección L3.2).',
  'Inscripciones y fechas de los torneos de la liga: cada temporada (lecciones L3.1 y L3.3).',
  'Póliza de accidentes: vigente durante toda la temporada (lección L5.2).',
  'RUT y obligaciones con la DIAN; si el club está en el régimen especial, actualización anual (lección L7.1).',
  'Si hay contratistas: ARL y planilla de seguridad social cada mes (lección L8.3).'
];

const norm = x => String(x || '').trim().toLowerCase();
const lineas = t => String(t || '').split('\n').map(x => x.trim()).filter(Boolean);

export function alertas(d) {
  const a = [];
  const cuenta = {};
  FUNCIONES.forEach(f => {
    const p = norm(d[f.id]);
    if (!p) { if (f.clave) a.push(`Nadie está a cargo de: ${f.t}.`); return; }
    cuenta[p] = (cuenta[p] || []).concat(f.t);
    const s = norm(d[f.id + 'S']);
    if (f.clave && !s) a.push(`${f.t} no tiene suplente.`);
    if (s && s === p) a.push(`En ${f.t}, el suplente es la misma persona que el responsable.`);
    if (f.contacto && d['verif_' + f.id] !== 'si')
      a.push(`${f.t} tiene contacto con los jugadores: registra a quien lo hace como voluntario y haz la consulta de inhabilidades (lecciones L4.1 y L8.1).`);
  });
  Object.values(cuenta).forEach(fs => {
    if (fs.length > 3) a.push(`Una misma persona tiene ${fs.length} funciones (${fs.join(', ')}). Reparte: si esa persona falta, el club se para.`);
  });
  if (norm(d.tes) && norm(d.tes) === norm(d.rep))
    a.push('La misma persona representa al club y maneja la plata. Pon un control: dos firmas para los pagos o un informe mensual revisado por otra persona.');
  const prot = norm(d.prot);
  if (prot && lineas(d.entrenadores).some(l => norm(l).includes(prot)))
    a.push('El responsable de protección también es entrenador. Mejor que sea otra persona, respetada por las familias.');
  return a;
}

export function texto(d, usuario) {
  d = d || {};
  const filas = FUNCIONES.map(f => `• ${f.t}: ${v(d[f.id], '[sin responsable]')}${d[f.id + 'S'] ? ` (suplente: ${d[f.id + 'S']})` : ''}\n  ${f.d}`).join('\n');
  const ent = lineas(d.entrenadores);
  const a = alertas(d);
  return `QUIÉN HACE QUÉ EN EL CLUB
${v(d.club || (usuario && usuario.club))}

FUNCIONES DEL DÍA A DÍA
${filas}

ENTRENADORES POR CATEGORÍA
${ent.length ? ent.map(x => '• ' + x).join('\n') : '[completar]'}

Los órganos de gobierno (asamblea, administración, comisión disciplinaria y control) están en la estructura directiva (lección L2.3).${a.length ? '\n\nPARA REVISAR\n' + a.map(x => '! ' + x).join('\n') : '\n\nCada función clave tiene responsable y suplente.'}

────────────────────────
CALENDARIO DE VENCIMIENTOS (a cargo de: ${v(d.cumpl, '[cumplimiento]')})
${VENCIMIENTOS.map(x => '[ ] ' + x).join('\n')}

Cuando alguien deje una función, entrega con un acta: carpetas, claves, plata y pendientes.`;
}

export const listo = d => Boolean(d && FUNCIONES.filter(f => f.clave).every(f => norm(d[f.id])) && String(d.entrenadores || '').trim());

export function montar(el, ctx) {
  const d = Object.assign({ club: ctx.usuario.club || '' }, ctx.datos);
  const fila = f => `<fieldset><legend>${esc(f.t)}${f.clave ? ' *' : ''}</legend>
      <p class="note">${esc(f.d)}</p>
      <div class="pair">
        ${campo(f.id, 'Responsable', d[f.id], { max: 60, placeholder: 'Nombre' })}
        ${campo(f.id + 'S', 'Suplente', d[f.id + 'S'], { max: 60, placeholder: 'Nombre' })}
      </div>
      ${f.contacto ? `<label class="confirma"><input type="checkbox" id="verif_${f.id}" ${d['verif_' + f.id] === 'si' ? 'checked' : ''}><span>Están registrados como voluntarios y con la consulta de inhabilidades al día.</span></label>` : ''}
    </fieldset>`;
  el.innerHTML = `<div class="herr">
    <form class="form" autocomplete="off" onsubmit="return false">
      ${campo('club', 'Club', d.club, { max: 80 })}
      <p class="note">* Funciones clave: necesitan responsable y suplente.</p>
      ${FUNCIONES.map(fila).join('')}
      ${campo('entrenadores', 'Entrenadores por categoría (uno por línea)', d.entrenadores, { area: true, max: 600, placeholder: 'Ej.: Sub-11: Ana Pérez' })}
    </form>
    ${salida()}
  </div>`;
  const form = el.querySelector('form');
  const pintar = () => { el.querySelector('#hSalida').textContent = texto(d, ctx.usuario); };
  const cambio = () => {
    Object.assign(d, leerCampos(form));
    FUNCIONES.filter(f => f.contacto).forEach(f => { d['verif_' + f.id] = form.querySelector('#verif_' + f.id).checked ? 'si' : ''; });
    pintar();
    ctx.guardar(Object.assign({}, d));
  };
  form.addEventListener('input', cambio);
  form.addEventListener('change', cambio);
  montarCopiar(el, ctx);
  pintar();
}
