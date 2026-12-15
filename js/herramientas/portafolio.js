/**
 * Herramienta A5.2: portafolio de patrocinio. Quiénes somos (desde la hoja de identidad), el club en cifras,
 * para qué se necesita el apoyo, paquetes con aporte y contraprestaciones, y lo que el club no ofrece.
 */
import { campo, leerCampos, salida, montarCopiar, v } from './base.js';
import { esc } from '../ui.js';
import { pesos, num } from './presupuesto.js';

export const CONTRA = [
  { id: 'cUniforme', t: 'Logo en el uniforme de entrenamiento o de partido' },
  { id: 'cValla', t: 'Pendón o valla en la cancha durante los partidos de local' },
  { id: 'cRedes', t: 'Publicación mensual de agradecimiento en las redes del club' },
  { id: 'cEventos', t: 'Mención en los festivales y eventos del club' },
  { id: 'cInforme', t: 'Informe semestral de en qué se usó el aporte, con fotos autorizadas' },
  { id: 'cInvitacion', t: 'Invitación a la premiación o a la celebración de fin de año' },
  { id: 'cCertificado', t: 'Certificado de donación (solo para donaciones, y solo si el club está en el régimen especial)' }
];

export const NO_OFRECE = [
  'Fotos o videos de jugadores sin la autorización de su familia (lección L6.2).',
  'Datos de las familias o de los jugadores para publicidad.',
  'Por ley, las empresas de cigarrillo, vapeadores y demás productos de tabaco no pueden patrocinar eventos deportivos (Ley 1335 de 2009, art. 17; Ley 2354 de 2024, art. 4).',
  'Publicidad de licor o de apuestas en uniformes o actividades de jugadores menores de edad (criterio del club).',
  'Publicidad de candidatos, partidos o campañas políticas (criterio del club).',
  'Decisiones deportivas: el patrocinador no escoge quién juega.'
];

const PAQ = [1, 2, 3];

export function texto(d, usuario) {
  d = d || {};
  const club = v(d.club || (usuario && usuario.club));
  const contra = CONTRA.filter(c => d[c.id] === 'si').map(c => c.t);
  const paquetes = PAQ.filter(i => d['p' + i + 'Nombre'] || d['p' + i + 'Aporte']).map(i =>
    `• ${v(d['p' + i + 'Nombre'], 'Paquete ' + i)}: ${num(d['p' + i + 'Aporte']) ? pesos(num(d['p' + i + 'Aporte'])) : '[aporte]'}${d['p' + i + 'Periodo'] ? ` ${d['p' + i + 'Periodo']}` : ''}\n  Incluye: ${v(d['p' + i + 'Incluye'], '[contraprestaciones]')}`).join('\n');
  const a = [];
  if (!d.cifras) a.push('Faltan las cifras del club. Al patrocinador le interesa a cuántas familias llega.');
  if (!d.para) a.push('Di para qué se necesita el apoyo, con un ejemplo concreto: “con 500.000 pesos se compran 10 balones”.');
  if (d.cCertificado === 'si' && d.rte !== 'si') a.push('Ofreces certificado de donación, pero no marcaste que el club está en el régimen especial: sin eso no se puede dar (lección L7.2).');
  if (!paquetes) a.push('Arma al menos un paquete con aporte y contraprestaciones.');
  if (d.cUniforme === 'si') a.push('Antes de prometer el logo en la camiseta de juego, revisa cuánta publicidad permite el reglamento del torneo.');
  if (/tabac|cigarr|vape|vapead/i.test(JSON.stringify(d))) a.push('Mencionas cigarrillo o vapeadores: esas empresas no pueden patrocinar eventos deportivos (Ley 1335 de 2009, art. 17).');
  return `PORTAFOLIO DE PATROCINIO · ${club}

QUIÉNES SOMOS
${v(d.quienes, '[Propósito y valores, de la hoja de identidad (lección A1.1)]')}

EL CLUB EN CIFRAS
${v(d.cifras, '[Jugadores, categorías, familias, partidos al año, seguidores en redes]')}

PARA QUÉ NECESITAMOS SU APOYO
${v(d.para, '[Necesidad concreta y lo que se logra con cada aporte]')}

FORMAS DE APOYARNOS
${paquetes || '[Paquetes]'}

LO QUE OFRECEMOS A CAMBIO
${contra.length ? contra.map(x => '• ' + x).join('\n') : '[Elige las contraprestaciones]'}

LO QUE NO OFRECEMOS
${NO_OFRECE.map(x => '• ' + x).join('\n')}

Cada patrocinio se hace por escrito (lección L7.2). Un patrocinio es un pago por publicidad: si el club tiene personería, se factura según indique el contador. Las donaciones llevan recibo.
Contacto: ${v(d.contacto, '[nombre, cargo y teléfono del club]')}${a.length ? '\n\nANTES DE ENTREGARLO\n' + a.map(x => '! ' + x).join('\n') : ''}`;
}

export const listo = d => Boolean(d && d.quienes && d.cifras && d.para && d.p1Aporte && d.p1Incluye && d.contacto && CONTRA.some(c => d[c.id] === 'si'));

export function montar(el, ctx) {
  const d = Object.assign({ club: ctx.usuario.club || '' }, ctx.datos);
  const caja = (id, t) => `<label class="confirma"><input type="checkbox" id="${id}" ${d[id] === 'si' ? 'checked' : ''}><span>${esc(t)}</span></label>`;
  const paq = i => `<fieldset><legend>Paquete ${i}${i > 1 ? ' (opcional)' : ''}</legend>
      <div class="pair">
        ${campo('p' + i + 'Nombre', 'Nombre', d['p' + i + 'Nombre'], { max: 40, placeholder: ['Ej.: Amigo del club', 'Ej.: Patrocinador de categoría', 'Ej.: Patrocinador principal'][i - 1] })}
        ${campo('p' + i + 'Aporte', 'Aporte ($)', d['p' + i + 'Aporte'], { max: 12 })}
      </div>
      ${campo('p' + i + 'Periodo', 'Periodo', d['p' + i + 'Periodo'], { max: 40, placeholder: 'Ej.: por temporada' })}
      ${campo('p' + i + 'Incluye', 'Qué incluye', d['p' + i + 'Incluye'], { area: true, max: 300 })}
    </fieldset>`;
  el.innerHTML = `<div class="herr">
    <form class="form" autocomplete="off" onsubmit="return false">
      ${campo('club', 'Club', d.club, { max: 80 })}
      ${campo('quienes', 'Quiénes somos', d.quienes, { area: true, max: 500, placeholder: 'Copia el propósito y los valores de tu hoja de identidad (lección A1.1).' })}
      ${campo('cifras', 'El club en cifras', d.cifras, { area: true, max: 300, placeholder: 'Ej.: 85 jugadores, 5 categorías, 70 familias, 40 partidos al año, 1.200 seguidores en redes' })}
      ${campo('para', 'Para qué se necesita el apoyo', d.para, { area: true, max: 400, placeholder: 'Ej.: con 500.000 pesos se compran 10 balones; con 1.200.000, el transporte de una categoría a un torneo' })}
      ${PAQ.map(paq).join('')}
      <fieldset><legend>Contraprestaciones que el club puede cumplir</legend>
        ${CONTRA.map(c => caja(c.id, c.t)).join('')}
        ${caja('rte', 'El club está en el régimen tributario especial')}
      </fieldset>
      ${campo('contacto', 'Contacto', d.contacto, { max: 120 })}
    </form>
    ${salida()}
  </div>`;
  const form = el.querySelector('form');
  const pintar = () => { el.querySelector('#hSalida').textContent = texto(d, ctx.usuario); };
  const cambio = () => {
    Object.assign(d, leerCampos(form));
    CONTRA.map(c => c.id).concat('rte').forEach(id => { d[id] = form.querySelector('#' + id).checked ? 'si' : ''; });
    pintar();
    ctx.guardar(Object.assign({}, d));
  };
  form.addEventListener('input', cambio);
  form.addEventListener('change', cambio);
  montarCopiar(el, ctx);
  pintar();
}
