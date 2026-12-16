/**
 * Herramienta L2.3: ¿necesita el club personería jurídica? Ruta Gobernación → RUT → cuenta bancaria,
 * con lo que el club debe tener listo y las obligaciones que nacen. Sin cifras de dinero.
 */
import { campo, leerCampos, salida, montarCopiar, v } from './base.js';
import { esc } from '../ui.js';

const NECESIDADES = [
  { id: 'nPublicos', t: 'Queremos recibir apoyos o recursos públicos (alcaldía, Gobernación, convocatorias).', obligatoria: true },
  { id: 'nCuenta', t: 'Necesitamos una cuenta bancaria a nombre del club.' },
  { id: 'nContratos', t: 'Vamos a firmar contratos o acuerdos con patrocinadores, proveedores o entrenadores.' },
  { id: 'nPlata', t: 'Manejamos cada año una cantidad de plata que ya no debería estar a nombre de una persona.' },
  { id: 'nDonaciones', t: 'Nos interesa recibir donaciones de empresas que piden certificado.' }
];

const URGENTE = { id: 'uCuentaPersonal', t: 'Hoy las mensualidades o los patrocinios se consignan en la cuenta de una persona.' };

const LISTOS = [
  { id: 'lReconocimiento', t: 'El club tiene reconocimiento deportivo vigente (lección L2.2).' },
  { id: 'lEstatutos', t: 'Los estatutos prevén un órgano de control con revisor fiscal (lección L3.2).' },
  { id: 'lRevisor', t: 'Tenemos un contador público dispuesto a ser revisor fiscal.' },
  { id: 'lContador', t: 'Tenemos quién lleve la contabilidad y las declaraciones (puede ser otro contador).' },
  { id: 'lRequisitos', t: 'Pedimos por escrito a la Gobernación la lista de requisitos para la personería.' }
];

function analisis(d) {
  const nec = NECESIDADES.filter(x => d[x.id] === 'si');
  const obligatoria = nec.some(x => x.obligatoria);
  const falta = LISTOS.filter(x => d[x.id] !== 'si');
  let veredicto;
  if (obligatoria) veredicto = 'El club NECESITA personería jurídica: es obligatoria para recibir recursos públicos (Resolución 410 de 2026, art. 37).';
  else if (nec.length) veredicto = 'La personería no es obligatoria para tu club, pero en la práctica la necesitan para lo que marcaron. Evalúen sacarla.';
  else veredicto = 'Por ahora el club puede funcionar sin personería jurídica. Manejen la plata con libro de caja, recibos y actas, y revisen esta decisión cada año.';
  const avisos = [];
  if (d.uCuentaPersonal === 'si') avisos.push('URGENTE: la plata del club está en la cuenta de una persona. Mientras sale la personería, libro de caja, recibos, carta de la junta al tesorero e informe en cada asamblea.');
  if (nec.length && d.lRevisor !== 'si' && d.lContador !== 'si') avisos.push('Sin un contador identificado no hay revisor fiscal ni declaraciones: búsquenlo antes de ir a la Gobernación (liga, municipio o consultorio contable de una universidad).');
  if (d.nDonaciones === 'si') avisos.push('Para expedir certificados de donación el club debe estar en el Régimen Tributario Especial, que se actualiza cada año ante la DIAN.');
  return { nec, obligatoria, falta, veredicto, avisos };
}

export function texto(d, usuario) {
  d = d || {};
  const r = analisis(d);
  const necesita = r.nec.length > 0 || d.uCuentaPersonal === 'si';
  const ruta = necesita ? `
RUTA
1. Gobernación de La Guajira → personería jurídica. Responsable: ${v(d.respGob)}
2. DIAN → inscripción en el RUT y NIT del club (es gratis). Responsable: ${v(d.respRut)}
3. Banco → cuenta a nombre del club, con firmas conjuntas. Responsable: ${v(d.respBanco)}
4. Calendario de obligaciones: actualizar el RUT, declaración de renta cada año, revisor fiscal, certificado de existencia al día.

LO QUE FALTA ANTES DE IR A LA GOBERNACIÓN
${r.falta.length ? r.falta.map(x => '[ ] ' + x.t).join('\n') : '[✓] Todo listo.'}` : `
MIENTRAS NO HAYA PERSONERÍA
• Libro de caja y recibos numerados de todo lo que entra y sale.
• Informe de cuentas en cada asamblea y a las familias (bloque Administrativo, A4.3).
• Ninguna plata del club mezclada con plata personal.
• Recuerden: sin personería, ante una deuda o una demanda responden los directivos.`;
  return `¿NECESITA EL CLUB PERSONERÍA JURÍDICA?
Club: ${v(d.club || (usuario && usuario.club))}

LO QUE EL CLUB NECESITA
${r.nec.length ? r.nec.map(x => '• ' + x.t).join('\n') : '• Nada de lo anterior por ahora.'}

RESULTADO
${r.veredicto}
${ruta}${r.avisos.length ? '\n\nPARA REVISAR\n' + r.avisos.map(x => '! ' + x).join('\n') : ''}${d.banco ? `\n\nBanco consultado: ${d.banco}` : ''}`;
}

export const listo = d => Boolean(d && (NECESIDADES.some(x => d[x.id] === 'si') ? (d.respGob && d.lRequisitos === 'si') : d.decision === 'si'));

export function montar(el, ctx) {
  const d = Object.assign({ club: ctx.usuario.club || '' }, ctx.datos);
  const caja = x => `<label class="confirma"><input type="checkbox" id="${x.id}" ${d[x.id] === 'si' ? 'checked' : ''}><span>${esc(x.t)}</span></label>`;
  el.innerHTML = `<div class="herr">
    <form class="form" autocomplete="off" onsubmit="return false">
      ${campo('club', 'Club', d.club, { max: 80 })}
      <fieldset><legend>¿Para qué la necesitaría el club?</legend>${NECESIDADES.map(caja).join('')}
        ${caja({ id: 'decision', t: 'Ninguna aplica: la junta decidió conscientemente seguir sin personería por ahora.' })}</fieldset>
      <fieldset><legend>Hoy</legend>${caja(URGENTE)}</fieldset>
      <fieldset><legend>Lo que el club tiene listo</legend>${LISTOS.map(caja).join('')}</fieldset>
      <fieldset><legend>Responsables (por cargo, no por nombre)</legend>
        <div class="pair">
          ${campo('respGob', 'Trámite en la Gobernación', d.respGob, { max: 60, placeholder: 'Ej.: presidente' })}
          ${campo('respRut', 'RUT ante la DIAN', d.respRut, { max: 60, placeholder: 'Ej.: tesorero con el contador' })}
        </div>
        ${campo('respBanco', 'Apertura de la cuenta', d.respBanco, { max: 60, placeholder: 'Ej.: presidente y tesorero' })}
        ${campo('banco', 'Banco o cooperativa donde preguntaron los requisitos (opcional)', d.banco, { max: 80 })}
      </fieldset>
    </form>
    ${salida()}
  </div>`;
  const form = el.querySelector('form');
  const pintar = () => { el.querySelector('#hSalida').textContent = texto(d, ctx.usuario); };
  const cambio = () => {
    Object.assign(d, leerCampos(form));
    [...NECESIDADES, ...LISTOS, URGENTE, { id: 'decision' }].forEach(x => { d[x.id] = form.querySelector('#' + x.id).checked ? 'si' : ''; });
    pintar();
    ctx.guardar(Object.assign({}, d));
  };
  form.addEventListener('input', cambio);
  form.addEventListener('change', cambio);
  montarCopiar(el, ctx);
  pintar();
}
