/**
 * Herramienta L5.3: calculadora de la indemnización por formación nacional (Estatuto del Jugador FCF,
 * arts. 34 y 35, modificados por la Resolución 3600 de 2017). Cuenta solo las temporadas en que el jugador
 * estuvo inscrito con el club en una competición oficial y estima el valor en salarios mínimos.
 */
import { campo, leerCampos, salida, montarCopiar, v } from './base.js';
import { esc } from '../ui.js';

export const EDADES = [12, 13, 14, 15, 16, 17, 18, 19, 20, 21];
export const SMMLV_2026 = 1750905;

const anioDe = (d, edad) => {
  const n = parseInt(d.nacimiento, 10);
  return n >= 1990 && n <= 2030 ? n + edad : null;
};

export function calcular(d) {
  d = d || {};
  const marcadas = EDADES.filter(e => d['t' + e] === 'si');
  const menores = marcadas.filter(e => e <= 15).length;
  const mayores = marcadas.filter(e => e >= 16).length;
  let salarios = menores * 6 + mayores * 12;
  if (d.seleccion === 'si') salarios *= 2;
  const smmlv = parseInt(String(d.smmlv || '').replace(/\D/g, ''), 10) || SMMLV_2026;
  return { marcadas, menores, mayores, salarios, smmlv, pesos: salarios * smmlv };
}

const pesos = n => '$' + n.toLocaleString('es-CO');

export function texto(d, usuario) {
  d = d || {};
  const r = calcular(d);
  const temporadas = EDADES.map(e => {
    const a = anioDe(d, e);
    return `${d['t' + e] === 'si' ? '[x]' : '[ ]'} Temporada de sus ${e} años${a ? ` (${a})` : ''}${d['t' + e] === 'si' ? '' : ' · no cuenta: sin inscripción oficial con el club'}`;
  }).join('\n');
  return `CÁLCULO DE LA INDEMNIZACIÓN POR FORMACIÓN (estimado)
Club formador: ${v(d.club || (usuario && usuario.club))}
Jugador (código): ${v(d.jugador)}
Año de nacimiento: ${v(d.nacimiento)}

TEMPORADAS INSCRITO CON EL CLUB EN UNA COMPETICIÓN OFICIAL
${temporadas}

CÁLCULO
• De 12 a 15 años: ${r.menores} temporada(s) × 6 salarios mínimos = ${r.menores * 6}
• De 16 a 21 años: ${r.mayores} temporada(s) × 12 salarios mínimos = ${r.mayores * 12}${d.seleccion === 'si' ? '\n• Jugó con una selección Colombia en competición oficial de la CONMEBOL o la FIFA: el valor se duplica.' : ''}
• Total: ${r.salarios} salarios mínimos × ${pesos(r.smmlv)} = ${pesos(r.pesos)}
(Se usa el salario mínimo del año en que firme y se inscriba como profesional; aquí, ${pesos(r.smmlv)}. Actualízalo cada año: el valor final depende de ese momento.)${d.reconocimiento === 'si' ? '' : '\n\nOJO: no marcaste que el club tuvo reconocimiento deportivo vigente en todas esas temporadas. Las temporadas sin reconocimiento vigente pueden no contar (art. 34, num. 1.3): quítalas del cálculo o verifica con la liga.'}${d.pruebas === 'si' ? '' : '\nOJO: no marcaste que tienes las constancias de inscripción de cada temporada. Sin ellas, la temporada no se puede probar (lección L5.3).'}

CUÁNDO SE COBRA
• Solo si el jugador firma su primer contrato como profesional y se inscribe como tal en el Sistema Comet antes de terminar la temporada en que cumple 23 años (Estatuto del Jugador FCF, Res. 2798 de 2011 con modificaciones hasta la Res. 4251 de 2021, art. 34).
• La paga el club que lo contrata, dentro de los 30 días siguientes, y solo en una cuenta a nombre del club formador (art. 35).
• Los clubes pueden pactar otra cosa por escrito; el acuerdo se registra ante la Federación (art. 34, num. 2).
• Hay dos años para reclamar ante la Federación (art. 36).

REQUISITOS DEL CLUB
• Afiliado a la liga, inscrito en el Sistema Comet y con reconocimiento deportivo vigente durante esas temporadas y al reclamar (art. 34, num. 1.3).
• Las temporadas sin inscripción en una competición oficial no cuentan (art. 34, num. 1.4). Guarda las pruebas (lección L5.3).
• No aplica al fútbol femenino ni al fútbol sala (art. 34, parágrafo). Si el primer contrato es en otro país, aplican las reglas de la FIFA.

Este cálculo es una estimación para planear; no reemplaza la asesoría de un abogado deportivo.`;
}

export const listo = d => Boolean(d && d.jugador && calcular(d).marcadas.length > 0);

export function montar(el, ctx) {
  const d = Object.assign({ club: ctx.usuario.club || '', smmlv: String(SMMLV_2026) }, ctx.datos);
  const caja = (id, t) => `<label class="confirma"><input type="checkbox" id="${id}" ${d[id] === 'si' ? 'checked' : ''}><span>${esc(t)}</span></label>`;
  el.innerHTML = `<div class="herr">
    <form class="form" autocomplete="off" onsubmit="return false">
      <div class="pair">
        ${campo('club', 'Club', d.club, { max: 80 })}
        ${campo('jugador', 'Código del jugador (dorsal o iniciales, no el nombre)', d.jugador, { max: 20, placeholder: 'Ej.: Dorsal 9' })}
      </div>
      <div class="pair">
        ${campo('nacimiento', 'Año de nacimiento', d.nacimiento, { tipo: 'number', max: 4, placeholder: 'Ej.: 2011' })}
        ${campo('smmlv', 'Salario mínimo que usas para el cálculo', d.smmlv, { max: 12 })}
      </div>
      <fieldset><legend>Marca las temporadas en que estuvo inscrito con tu club en una competición oficial</legend>
        ${EDADES.map(e => caja('t' + e, `Temporada de sus ${e} años`)).join('')}
      </fieldset>
      ${caja('seleccion', 'Ha jugado con una selección Colombia en una competición oficial de la CONMEBOL o la FIFA')}
      ${caja('reconocimiento', 'El club tuvo reconocimiento deportivo vigente en todas las temporadas marcadas')}
      ${caja('pruebas', 'Tengo las constancias de inscripción en competición oficial de cada temporada marcada')}
    </form>
    ${salida()}
  </div>`;
  const form = el.querySelector('form');
  const pintar = () => { el.querySelector('#hSalida').textContent = texto(d, ctx.usuario); };
  const cambio = () => {
    Object.assign(d, leerCampos(form));
    EDADES.forEach(e => { d['t' + e] = form.querySelector('#t' + e).checked ? 'si' : ''; });
    ['seleccion', 'reconocimiento', 'pruebas'].forEach(id => { d[id] = form.querySelector('#' + id).checked ? 'si' : ''; });
    pintar();
    ctx.guardar(Object.assign({}, d));
  };
  form.addEventListener('input', cambio);
  form.addEventListener('change', cambio);
  montarCopiar(el, ctx);
  pintar();
}
