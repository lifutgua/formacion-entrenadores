/**
 * Herramienta A1.2: quién hace qué en el club. Para cada función del día a día, un responsable y un suplente,
 * con alertas: funciones sin responsable, personas con demasiadas tareas y manejo del dinero sin control.
 */
import { campo, leerCampos, salida, montarCopiar, v } from './base.js';

export const FUNCIONES = [
  { id: 'rep', t: 'Representación del club', d: 'Firma, trámites y relación con la liga y la alcaldía', clave: true },
  { id: 'tes', t: 'Tesorería', d: 'Recibe cuotas, paga, guarda soportes y rinde cuentas', clave: true },
  { id: 'sec', t: 'Secretaría y afiliaciones', d: 'Carpetas de jugadores, inscripciones, actas', clave: true },
  { id: 'coord', t: 'Coordinación deportiva', d: 'Categorías, horarios, entrenadores, plan de la temporada' },
  { id: 'prot', t: 'Protección de los jugadores', d: 'Recibe alertas y activa la ruta (lecciones I3 y L4.3)', clave: true },
  { id: 'datos', t: 'Datos personales', d: 'Atiende consultas y reclamos de las familias (lección L6.1)' },
  { id: 'emerg', t: 'Botiquín y emergencias', d: 'Botiquín completo y protocolo a mano (lección I4)', clave: true },
  { id: 'partido', t: 'Delegado de partido', d: 'Planillas, carnés, tarjetas y boletines (lección L10.1)' },
  { id: 'com', t: 'Comunicaciones', d: 'Grupo de familias y redes del club (lección L6.3)' },
  { id: 'mat', t: 'Material y uniformes', d: 'Inventario, préstamo y cuidado' }
];

const norm = x => String(x || '').trim().toLowerCase();

export function alertas(d) {
  const a = [];
  const cuenta = {};
  FUNCIONES.forEach(f => {
    const p = norm(d[f.id]);
    if (!p) { if (f.clave) a.push(`Nadie está a cargo de: ${f.t}.`); return; }
    cuenta[p] = (cuenta[p] || []).concat(f.t);
    if (f.clave && !norm(d[f.id + 'S'])) a.push(`${f.t} no tiene suplente.`);
  });
  Object.entries(cuenta).forEach(([p, fs]) => {
    if (fs.length >= 4) a.push(`Una misma persona tiene ${fs.length} funciones (${fs.join(', ')}). Reparte: si esa persona falta, el club se para.`);
  });
  if (norm(d.tes) && norm(d.tes) === norm(d.rep))
    a.push('La misma persona representa al club y maneja la plata. Pon un control: dos firmas para los pagos o un informe mensual revisado por otra persona.');
  return a;
}

export function texto(d, usuario) {
  d = d || {};
  const filas = FUNCIONES.map(f => `• ${f.t}: ${v(d[f.id], '[sin responsable]')}${d[f.id + 'S'] ? ` (suplente: ${d[f.id + 'S']})` : ''}\n  ${f.d}`).join('\n');
  const ent = String(d.entrenadores || '').split('\n').map(x => x.trim()).filter(Boolean);
  const a = alertas(d);
  return `QUIÉN HACE QUÉ EN EL CLUB
${v(d.club || (usuario && usuario.club))}

FUNCIONES DEL DÍA A DÍA
${filas}

ENTRENADORES POR CATEGORÍA
${ent.length ? ent.map(x => '• ' + x).join('\n') : '[completar]'}

Los órganos de gobierno (asamblea, administración, comisión disciplinaria y control) están en la estructura directiva (lección L2.3).${a.length ? '\n\nPARA REVISAR\n' + a.map(x => '! ' + x).join('\n') : '\n\nCada función clave tiene responsable y suplente.'}`;
}

export const listo = d => Boolean(d && FUNCIONES.filter(f => f.clave).every(f => norm(d[f.id])) && String(d.entrenadores || '').trim());

export function montar(el, ctx) {
  const d = Object.assign({ club: ctx.usuario.club || '' }, ctx.datos);
  const fila = f => `<fieldset><legend>${f.t}${f.clave ? ' *' : ''}</legend>
      <p class="note">${f.d}</p>
      <div class="pair">
        ${campo(f.id, 'Responsable', d[f.id], { max: 60, placeholder: 'Nombre' })}
        ${campo(f.id + 'S', 'Suplente', d[f.id + 'S'], { max: 60, placeholder: 'Nombre' })}
      </div>
    </fieldset>`;
  el.innerHTML = `<div class="herr">
    <form class="form" autocomplete="off" onsubmit="return false">
      ${campo('club', 'Club', d.club, { max: 80 })}
      <p class="note">* Funciones clave: necesitan responsable y suplente.</p>
      ${FUNCIONES.map(fila).join('')}
      ${campo('entrenadores', 'Entrenadores por categoría (uno por línea)', d.entrenadores, { area: true, max: 600, placeholder: 'Ej.: Sub-11: Ana Pérez\nSub-13: Luis Gómez' })}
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
