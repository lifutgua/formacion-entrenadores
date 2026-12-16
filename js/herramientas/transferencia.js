/**
 * Herramienta L5.2: borrador de la autorización de transferencia de un jugador aficionado (la expide el club
 * anterior; Resolución 410 de 2026, art. 8, num. 5) o de la solicitud de la familia, con las alertas del
 * Estatuto del Jugador de la FCF (art. 11 y anexo D). No guarda nombres: el documento deja los espacios en blanco.
 */
import { campo, leerCampos, salida, montarCopiar, v } from './base.js';
import { esc } from '../ui.js';

const CAUSAS = {
  acuerdo: 'Por acuerdo entre los dos clubes, con la aceptación escrita del jugador (Estatuto del Jugador, art. 11, num. 1).',
  noInscrito: 'Porque el jugador no fue inscrito en un campeonato oficial organizado por la liga (art. 11, caso 1).',
  noParticipa: 'Porque el club no participa en un campeonato de la categoría del jugador organizado por la liga (art. 11, caso 2).'
};

function alertas(d) {
  const a = [];
  if (d.campeonato === 'si') a.push(`Hay un campeonato oficial en curso: la solicitud no se puede presentar hasta que termine${d.finTorneo ? ' (' + d.finTorneo + ')' : ''}, salvo que el destino sea un club profesional (anexo D).`);
  else if (d.finTorneo && d.fecha && d.fecha <= d.finTorneo) a.push(`La fecha del documento (${d.fecha}) cae antes del fin del torneo (${d.finTorneo}). Si el jugador juega ese torneo, la solicitud espera (anexo D).`);
  if (d.convocado === 'si') a.push('El jugador está convocado a una selección: la solicitud espera a que termine la convocatoria (anexo D).');
  if (d.menor !== 'no') a.push('Si el jugador es menor de 18, la firma su representante legal (anexo D).');
  if (d.deudas === 'si') a.push('Las deudas de cuotas no impiden la transferencia (anexo D). Se cobran aparte, por las vías normales.');
  if (d.cobro === 'si') a.push('El club no puede condicionar la autorización a un pago: un aficionado solo debe las tres cuotas que aprobó la asamblea (anexo D).');
  if (d.causa === 'acuerdo' && d.modo === 'solicitud') a.push('Si el jugador fue inscrito en un torneo oficial y su club participa en su categoría, el Estatuto pide el acuerdo de los dos clubes. Si el club no responde en el plazo de sus estatutos, consulta a la liga.');
  if (!d.plazo) a.push('Anota el plazo de respuesta que fijan los estatutos del club (lección L3.1). Si no lo fijan, propón uno corto, por ejemplo cinco días hábiles.');
  return a;
}

export function texto(d, usuario) {
  d = d || {};
  const club = v(d.club || (usuario && usuario.club), '[club anterior]');
  const destino = v(d.destino, '[club de destino]');
  const causa = CAUSAS[d.causa] || CAUSAS.acuerdo;
  const firma = d.menor !== 'no'
    ? 'Firma del representante legal: ____________________  Documento: ____________\nAceptación del jugador: ____________________'
    : 'Firma del jugador: ____________________  Documento: ____________';
  const doc = d.modo === 'solicitud'
    ? `SOLICITUD DE TRANSFERENCIA · BORRADOR
${v(d.municipio, '[municipio]')}, ${v(d.fecha, '[fecha]')}

Señores
Órgano de administración
${club}

Yo, ______________________________, con documento ____________, ${d.menor !== 'no' ? 'como representante legal del jugador ______________________________, con documento ____________, ' : ''}solicito la autorización de transferencia (renuncia a la afiliación) para que el jugador se inscriba en ${destino}.

Causa: ${causa}

Pido que me respondan por escrito dentro del plazo de ${v(d.plazo, '[plazo de los estatutos]')}, contado desde la fecha de radicación. Les recuerdo que la autorización no se puede condicionar a ningún pago (Estatuto del Jugador, anexo D). Esta autorización es un requisito para afiliarse al nuevo club (Resolución 410 de 2026, art. 8, num. 5).

${firma}
Teléfono o correo para la respuesta: ____________________

Recibido por el club (fecha y firma): ____________________`
    : `AUTORIZACIÓN DE TRANSFERENCIA (RENUNCIA A LA AFILIACIÓN) No. ${v(d.numero, '____')} · BORRADOR
${v(d.municipio, '[municipio]')}, ${v(d.fecha, '[fecha]')}

El órgano de administración de ${club} autoriza la transferencia del jugador ______________________________, con documento ____________, categoría ${v(d.categoria, '[categoría]')}, para que se afilie e inscriba en ${destino}, y acepta su renuncia a la afiliación (Resolución 410 de 2026, art. 8, num. 5).

Causa: ${causa}

Esta autorización no tiene costo. ${d.deudas === 'si' ? 'Las cuotas pendientes con el club no impiden esta transferencia y se gestionan por separado. ' : ''}El club informará la transferencia a la liga para que actualice el registro del jugador.

Firma del presidente o representante legal: ____________________   Sello del club
${d.menor !== 'no' ? 'Recibido por el representante legal del jugador' : 'Recibido por el jugador'}: ____________________`;
  const al = alertas(d);
  return `${doc}

${al.length ? 'PARA REVISAR\n' + al.map(x => '! ' + x).join('\n') + '\n\n' : ''}DESPUÉS
[ ] Entregar copia firmada a la familia y guardar otra en el expediente del jugador (lección L5.3).
[ ] Informar a la liga, que reporta la transferencia a Difútbol para que se refleje en COMET (anexo D).`;
}

export const listo = d => Boolean(d && d.destino && d.fecha && d.plazo && d.campeonato !== 'si' && d.convocado !== 'si' && d.cobro !== 'si');

export function montar(el, ctx) {
  const d = Object.assign({ club: ctx.usuario.club || '', modo: 'autorizacion', causa: 'acuerdo', menor: 'si' }, ctx.datos);
  const radio = (name, val, t) => `<label class="confirma"><input type="radio" name="${name}" value="${val}" ${d[name] === val ? 'checked' : ''}><span>${esc(t)}</span></label>`;
  const caja = (id, t) => `<label class="confirma"><input type="checkbox" id="${id}" ${d[id] === 'si' ? 'checked' : ''}><span>${esc(t)}</span></label>`;
  el.innerHTML = `<div class="herr">
    <form class="form" autocomplete="off" onsubmit="return false">
      <fieldset><legend>¿Qué documento necesitas?</legend>
        ${radio('modo', 'autorizacion', 'La autorización que expide el club anterior')}
        ${radio('modo', 'solicitud', 'La solicitud que presenta la familia o el jugador')}
      </fieldset>
      <div class="pair">
        ${campo('club', 'Club anterior', d.club, { max: 80 })}
        ${campo('destino', 'Club de destino', d.destino, { max: 80 })}
      </div>
      <div class="pair">
        ${campo('municipio', 'Municipio', d.municipio, { max: 60 })}
        ${campo('fecha', 'Fecha', d.fecha, { tipo: 'date' })}
      </div>
      <div class="pair">
        ${campo('categoria', 'Categoría del jugador', d.categoria, { max: 20, placeholder: 'Ej.: Sub-15' })}
        ${campo('plazo', 'Plazo de respuesta que fijan los estatutos', d.plazo, { max: 40, placeholder: 'Ej.: cinco días hábiles' })}
      </div>
      <div class="pair">
        ${campo('numero', 'Número consecutivo de la autorización (club)', d.numero, { max: 12 })}
        ${campo('finTorneo', 'Fin del torneo oficial en curso, si lo hay', d.finTorneo, { tipo: 'date' })}
      </div>
      <fieldset><legend>Causa</legend>
        ${radio('causa', 'acuerdo', 'Acuerdo entre los clubes, con la aceptación del jugador')}
        ${radio('causa', 'noInscrito', 'El jugador no fue inscrito en un campeonato oficial de la liga')}
        ${radio('causa', 'noParticipa', 'El club no participa en un campeonato de su categoría')}
      </fieldset>
      <fieldset><legend>¿El jugador es menor de 18 años?</legend>
        ${radio('menor', 'si', 'Sí')}
        ${radio('menor', 'no', 'No')}
      </fieldset>
      <fieldset><legend>Situación</legend>
        ${caja('campeonato', 'Hay un campeonato oficial en curso en el que juega')}
        ${caja('convocado', 'Está convocado a una selección municipal, departamental o nacional')}
        ${caja('deudas', 'La familia debe cuotas al club')}
        ${caja('cobro', 'El club anterior pide un pago para dar la autorización')}
      </fieldset>
    </form>
    ${salida()}
  </div>`;
  const form = el.querySelector('form');
  const pintar = () => { el.querySelector('#hSalida').textContent = texto(d, ctx.usuario); };
  const cambio = () => {
    Object.assign(d, leerCampos(form));
    ['modo', 'causa', 'menor'].forEach(n => { const r = form.querySelector(`input[name="${n}"]:checked`); if (r) d[n] = r.value; });
    ['campeonato', 'convocado', 'deudas', 'cobro'].forEach(id => { d[id] = form.querySelector('#' + id).checked ? 'si' : ''; });
    pintar();
    ctx.guardar(Object.assign({}, d));
  };
  form.addEventListener('input', cambio);
  form.addEventListener('change', cambio);
  montarCopiar(el, ctx);
  pintar();
}
