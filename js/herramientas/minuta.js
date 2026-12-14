/**
 * Herramienta L8.2: genera una minuta de contrato de prestación de servicios o de acuerdo de voluntariado,
 * con las cláusulas de protección de los jugadores que vienen de los capítulos L4 y L6.
 * Es un modelo para revisar con un abogado, no un contrato cerrado.
 */
import { esc } from '../ui.js';
import { campo, leerCampos, salida, montarCopiar, v } from './base.js';

const fechaLarga = iso => {
  const m = String(iso || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return '[fecha]';
  const meses = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  return `${Number(m[3])} de ${meses[Number(m[2]) - 1]} de ${m[1]}`;
};

function proteccion(club, n) {
  return [
    `${n++}. PROTECCIÓN DE LOS JUGADORES. Quien firma autoriza la consulta del registro de inhabilidades por delitos sexuales contra menores al vincularse y cada cuatro meses (Ley 1918 de 2018), y el tratamiento de sus datos solo con ese fin (Ley 1581 de 2012), firma el compromiso de conducta del club y se obliga a cumplirlo: no quedarse a solas con un jugador en un espacio cerrado, comunicarse con los jugadores solo por los canales del equipo, no usar castigos físicos ni tratos humillantes (Ley 2089 de 2021) y avisar en menos de 24 horas al responsable de protección cualquier indicio de abuso, sin perjuicio de su propio deber de denunciar.`,
    `${n++}. SEPARACIÓN PREVENTIVA. Si se presenta una denuncia de violencia contra un menor que involucre a quien firma, ${club} podrá apartarlo de inmediato del contacto con los jugadores mientras actúan las autoridades. Esta medida es preventiva, no es una sanción, y no implica un juicio sobre los hechos.`,
    `${n++}. DATOS E IMAGEN. Quien firma guardará reserva sobre los datos personales de los jugadores y sus familias, los usará solo para su labor y no publicará fotos ni videos de los jugadores fuera de los canales del club (Ley 1581 de 2012).`
  ];
}

export function texto(d, usuario) {
  d = d || {};
  const club = v(d.club || (usuario && usuario.club), '[nombre del club]');
  const quien = v(d.persona, '[nombre]');
  const doc = v(d.documento, '[documento]');
  const rep = v(d.representante, '[representante legal]');
  const periodo = `desde el ${fechaLarga(d.inicio)} hasta el ${fechaLarga(d.fin)}`;
  if (d.tipo === 'voluntario') {
    let n = 1;
    const cl = [
      `${n++}. LABOR. ${quien} colaborará de manera libre y voluntaria con ${club} como ${v(d.rol, '[labor]')}, en actividades deportivas de interés general (Ley 720 de 2001, arts. 3 y 4).`,
      `${n++}. SIN REMUNERACIÓN. Esta colaboración no tiene remuneración, y ${quien} renuncia expresamente a recibirla. Si ${club} reembolsa gastos, lo hará solo contra soportes y nunca como una suma fija o periódica.`,
      `${n++}. DISPONIBILIDAD. La colaboración será ${periodo}, en los momentos que acuerden las partes. ${quien} puede retirarse cuando quiera, avisando con anticipación.`,
      `${n++}. REGLAMENTO. ${quien} conoce el reglamento de voluntariado del club, con sus derechos y deberes (Decreto 4290 de 2005, art. 2), y podrá pedir una certificación de los servicios prestados (Ley 720 de 2001, art. 7).`
    ].concat(proteccion(club, n));
    n += 3;
    cl.push(`${n++}. COBERTURA. ${club} ${d.poliza === 'si' ? 'incluye a ' + quien + ' en su póliza de accidentes' : 'informará a ' + quien + ' si cuenta o no con póliza de accidentes que lo cubra'}.`);
    return `ACUERDO DE VOLUNTARIADO (modelo para revisar con un abogado)

Entre ${club}, representado por ${rep}, y ${quien}, con documento ${doc}, se acuerda:

${cl.join('\n\n')}

Firmas:
Por ${club}: ____________________        ${quien}: ____________________
Fecha: ____________`;
  }
  let n = 1;
  const entrena = d.entrena === 'si';
  const cl = [
    `${n++}. OBJETO. ${quien} prestará a ${club} el servicio de ${v(d.rol, '[descripción del servicio]')}, con autonomía técnica y directiva. Entregables: ${v(d.entregables, '[por ejemplo, planificación mensual e informe de cada categoría]')}.`,
    `${n++}. PLAZO. ${periodo.charAt(0).toUpperCase() + periodo.slice(1)}.`,
    `${n++}. VALOR Y PAGO. ${v(d.valor, '[valor]')}, pagadero ${v(d.formaPago, '[forma de pago]')}, contra cuenta de cobro o factura, documento soporte cuando corresponda, y la planilla que pruebe el pago de sus aportes a seguridad social.`,
    `${n++}. SEGURIDAD SOCIAL. ${quien} cotiza a salud y pensión según la ley; si el valor mensual es de un salario mínimo o más, sobre una base mínima del 40% de ese valor (Ley 2277 de 2022, art. 89). Si el contrato dura más de un mes, ${club} afiliará a ${quien} a la ARL (Ley 1562 de 2012, art. 2).`
  ];
  if (entrena) cl.push(`${n++}. REGISTRO DE ENTRENADOR. ${quien} declara que tiene inscripción vigente en el Registro de Entrenadores Deportivos (Ley 2210 de 2022, art. 7) y entrega copia de su tarjeta o registro.`);
  proteccion(club, n).forEach(x => cl.push(x)); n += 3;
  cl.push(`${n++}. TERMINACIÓN. Cualquiera de las partes puede terminar el contrato avisando con ${v(d.preaviso, '[número]')} días de anticipación. ${club} puede terminarlo de inmediato si ${quien} incumple las cláusulas de protección de los jugadores.`);
  cl.push(`${n++}. NATURALEZA. Este es un contrato de prestación de servicios. ${quien} no cumple horario impuesto ni recibe órdenes sobre cómo hacer su trabajo; si en la práctica eso cambia, la relación puede ser laboral (Código Sustantivo del Trabajo, art. 23).`);
  return `CONTRATO DE PRESTACIÓN DE SERVICIOS (modelo para revisar con un abogado)

Entre ${club}, representado por ${rep}, y ${quien}, con documento ${doc}, se celebra este contrato:

${cl.join('\n\n')}

Firmas:
Por ${club}: ____________________        ${quien}: ____________________
Fecha: ____________`;
}

export const listo = d => Boolean(d && d.tipo && d.persona && d.documento && d.rol && d.representante && d.inicio && d.fin && (d.tipo === 'voluntario' || (d.valor && d.formaPago && d.preaviso)));

export function montar(el, ctx) {
  const d = Object.assign({ club: ctx.usuario.club || '', tipo: 'servicios' }, ctx.datos);
  const caja = (id, t) => `<label class="confirma"><input type="checkbox" id="${id}" ${d[id] === 'si' ? 'checked' : ''}><span>${esc(t)}</span></label>`;
  el.innerHTML = `<div class="herr">
    <form class="form" autocomplete="off" onsubmit="return false">
      <fieldset><legend>Tipo de documento</legend>
        <label><input type="radio" name="tipo" value="servicios" ${d.tipo !== 'voluntario' ? 'checked' : ''}> Contrato de prestación de servicios</label>
        <label><input type="radio" name="tipo" value="voluntario" ${d.tipo === 'voluntario' ? 'checked' : ''}> Acuerdo de voluntariado</label>
      </fieldset>
      <p class="note">Si la ficha de la lección L8.1 te dio “contrato de trabajo”, no uses esta minuta: el contrato de trabajo hazlo con un abogado o contador laboral.</p>
      <div class="pair">
        ${campo('club', 'Club', d.club, { max: 80 })}
        ${campo('representante', 'Representante legal del club', d.representante, { max: 80 })}
      </div>
      <div class="pair">
        ${campo('persona', 'Persona', d.persona, { max: 80 })}
        ${campo('documento', 'Documento de identidad', d.documento, { max: 30 })}
      </div>
      ${campo('rol', 'Labor o servicio', d.rol, { max: 160, placeholder: 'Ej.: entrenamiento de la categoría sub-13' })}
      <div class="pair">
        ${campo('inicio', 'Fecha de inicio', d.inicio, { tipo: 'date' })}
        ${campo('fin', 'Fecha de terminación', d.fin, { tipo: 'date' })}
      </div>
      <fieldset class="solo-servicios"><legend>Solo para prestación de servicios</legend>
        ${campo('entregables', 'Entregables', d.entregables, { max: 200, placeholder: 'Ej.: planificación mensual e informe de cada categoría' })}
        <div class="pair">
          ${campo('valor', 'Valor', d.valor, { max: 80, placeholder: 'Ej.: $800.000 mensuales' })}
          ${campo('formaPago', 'Forma de pago', d.formaPago, { max: 80, placeholder: 'Ej.: por transferencia, mes vencido' })}
        </div>
        ${campo('preaviso', 'Días de preaviso para terminar', d.preaviso, { max: 3, placeholder: 'Ej.: 15' })}
        ${caja('entrena', 'La persona entrena a los jugadores')}
      </fieldset>
      <fieldset class="solo-voluntario"><legend>Solo para voluntariado</legend>
        ${caja('poliza', 'El club tiene póliza de accidentes que cubre a los voluntarios')}
      </fieldset>
    </form>
    ${salida()}
  </div>`;
  const form = el.querySelector('form');
  const ver = () => {
    form.querySelector('.solo-servicios').hidden = d.tipo === 'voluntario';
    form.querySelector('.solo-voluntario').hidden = d.tipo !== 'voluntario';
  };
  const pintar = () => { ver(); el.querySelector('#hSalida').textContent = texto(d, ctx.usuario); };
  const cambio = () => {
    Object.assign(d, leerCampos(form));
    const t = form.querySelector('input[name="tipo"]:checked'); d.tipo = t ? t.value : 'servicios';
    ['entrena', 'poliza'].forEach(id => { d[id] = form.querySelector('#' + id).checked ? 'si' : ''; });
    pintar();
    ctx.guardar(Object.assign({}, d));
  };
  form.addEventListener('input', cambio);
  form.addEventListener('change', cambio);
  montarCopiar(el, ctx);
  pintar();
}
