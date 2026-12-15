/**
 * Herramienta A6.1: plan de la escuela de iniciación. Edades, horario, cupo y adultos, costo e inclusión,
 * cómo se trabaja, cómo se pasa a las categorías y cómo se da a conocer. Avisa de grupos muy grandes para
 * un solo adulto, de la falta de un segundo adulto y de una escuela pensada para competir.
 */
import { campo, leerCampos, salida, montarCopiar, v } from './base.js';
import { esc } from '../ui.js';
import { num } from './presupuesto.js';

export const DIFUSION = [
  { id: 'dColegios', t: 'Colegios y jardines del barrio' },
  { id: 'dJuntas', t: 'Juntas de acción comunal e iglesias' },
  { id: 'dFamilias', t: 'Las familias del club (hermanos, primos, vecinos)' },
  { id: 'dRedes', t: 'Redes del club y grupos del barrio' },
  { id: 'dFestival', t: 'Un festival abierto de iniciación' }
];

export function texto(d, usuario) {
  d = d || {};
  const ninos = num(d.cupo), adultos = num(d.adultos);
  const difusion = DIFUSION.filter(x => d[x.id] === 'si').map(x => '• ' + x.t);
  const a = [];
  if (ninos && adultos && ninos / adultos > 12) a.push(`Son ${Math.ceil(ninos / adultos)} niños por adulto. En iniciación, como referencia, un adulto no debería tener más de 10 a 12 niños: busca otro adulto verificado o baja el cupo.`);
  if (adultos === 1) a.push('Con un solo adulto, nadie puede atender una lesión sin dejar al grupo solo, y se rompe la regla de no quedar a solas con un niño (lección L4.1). Busca un segundo adulto.');
  if (/campeon|ganar|torneo|competir|resultado/i.test((d.objetivo || '') + (d.metodo || ''))) a.push('El plan habla de ganar o competir. En iniciación, el objetivo es que los niños disfruten, aprendan a moverse y quieran volver.');
  if (!d.inclusion) a.push('Falta cómo entra un niño cuya familia no puede pagar (lección A1.1).');
  if (!difusion.length) a.push('Elige al menos una forma de dar a conocer la escuela.');
  return `PLAN DE LA ESCUELA DE INICIACIÓN · ${v(d.club || (usuario && usuario.club))}

PARA QUÉ
${v(d.objetivo, '[Ej.: que niños y niñas de 5 a 8 años del barrio jueguen, aprendan a moverse y conozcan el club]')}

QUIÉNES Y CUÁNDO
• Edades: ${v(d.edades, '[ej.: 5 a 8 años, niñas y niños juntos]')}
• Días y horario: ${v(d.horario, '[ej.: sábados de 8 a 9:30 a. m.]')}
• Lugar: ${v(d.lugar, '[cancha]')}
• Cupo: ${ninos || '[número]'} niños con ${adultos || '[número]'} adultos verificados (lección L4.1)

CÓMO SE TRABAJA
${v(d.metodo, '[Juegos con balón, partidos reducidos, todos juegan el mismo tiempo, sin tablas de posiciones]')}

COSTO E INCLUSIÓN
${v(d.costo, '[Cuota, si la hay]')}
${v(d.inclusion, '[Cómo entra un niño cuya familia no puede pagar]')}

DE LA ESCUELA A LAS CATEGORÍAS
${v(d.paso, '[Cuándo y cómo pasa un niño a la primera categoría del club, y quién habla con la familia]')}

CÓMO LA DAMOS A CONOCER
${difusion.length ? difusion.join('\n') : '[Elige]'}

ANTES DE EMPEZAR
• Inscripción con los datos y autorizaciones de cada familia (lecciones L3.2, L6.2 y A3.1).
• Póliza que cubra a los niños de la escuela (lección L5.2) y botiquín (lección I4).
• Lista de quién recoge a cada niño (lección A2.3).
Responsable: ${v(d.responsable, '[quién coordina la escuela]')}${a.length ? '\n\nPARA REVISAR\n' + a.map(x => '! ' + x).join('\n') : ''}`;
}

export const listo = d => Boolean(d && d.objetivo && d.edades && d.horario && num(d.cupo) && num(d.adultos) >= 2 && d.metodo && d.inclusion && d.paso && d.responsable);

export function montar(el, ctx) {
  const d = Object.assign({ club: ctx.usuario.club || '' }, ctx.datos);
  const caja = x => `<label class="confirma"><input type="checkbox" id="${x.id}" ${d[x.id] === 'si' ? 'checked' : ''}><span>${esc(x.t)}</span></label>`;
  el.innerHTML = `<div class="herr">
    <form class="form" autocomplete="off" onsubmit="return false">
      <div class="pair">
        ${campo('club', 'Club', d.club, { max: 80 })}
        ${campo('responsable', 'Quién coordina la escuela', d.responsable, { max: 60 })}
      </div>
      ${campo('objetivo', 'Para qué es la escuela', d.objetivo, { area: true, max: 300 })}
      <div class="pair">
        ${campo('edades', 'Edades', d.edades, { max: 60 })}
        ${campo('horario', 'Días y horario', d.horario, { max: 80 })}
      </div>
      <div class="pair">
        ${campo('lugar', 'Lugar', d.lugar, { max: 80 })}
        ${campo('cupo', 'Cupo de niños', d.cupo, { tipo: 'number', max: 3 })}
      </div>
      ${campo('adultos', 'Adultos verificados en cada sesión', d.adultos, { tipo: 'number', max: 2 })}
      ${campo('metodo', 'Cómo se trabaja', d.metodo, { area: true, max: 400 })}
      <div class="pair">
        ${campo('costo', 'Costo', d.costo, { max: 120 })}
        ${campo('inclusion', 'Si la familia no puede pagar', d.inclusion, { max: 160 })}
      </div>
      ${campo('paso', 'De la escuela a las categorías', d.paso, { area: true, max: 300 })}
      <fieldset><legend>Cómo se da a conocer</legend>${DIFUSION.map(caja).join('')}</fieldset>
    </form>
    ${salida()}
  </div>`;
  const form = el.querySelector('form');
  const pintar = () => { el.querySelector('#hSalida').textContent = texto(d, ctx.usuario); };
  const cambio = () => {
    Object.assign(d, leerCampos(form));
    DIFUSION.forEach(x => { d[x.id] = form.querySelector('#' + x.id).checked ? 'si' : ''; });
    pintar();
    ctx.guardar(Object.assign({}, d));
  };
  form.addEventListener('input', cambio);
  form.addEventListener('change', cambio);
  montarCopiar(el, ctx);
  pintar();
}
