/**
 * Herramienta A7.3: guion de cinco pasos para la conversación con un padre o una madre en conflicto
 * (adaptado del piloto de la lección). Avisa si la reunión es a solas, si se citan cifras sin registro
 * o si el acuerdo no tiene nada medible.
 */
import { campo, leerCampos, salida, montarCopiar, v } from './base.js';

export function texto(d) {
  d = d || {};
  const p = v(d.padre, '[nombre del padre o la madre]'), j = v(d.jugador, '[jugador]');
  const a = [];
  if (d.acompana !== 'si') a.push('No marcaste que te acompaña alguien del club. Si hay tensión, nunca a solas: invita al coordinador o a un directivo, o reúnete en un lugar visible y avisa antes.');
  if (/\d/.test(d.datos || '') && d.registro !== 'si') a.push('Vas a citar cifras, pero no marcaste que llevas registro de asistencia. Lleva solo lo que puedas mostrar.');
  if (d.acuerdo && !/\d|cada|todos los|martes|lunes|miércoles|jueves|viernes|sábado|semana|mes/i.test(d.acuerdo)) a.push('El acuerdo no tiene nada que se pueda medir. Ejemplo: “si asiste martes y jueves este mes, juega al menos 30 minutos”.');
  if (/hijo de|el otro|compañero|fulano/i.test(d.datos || '')) a.push('No hables de otros jugadores. Habla solo del hijo o la hija de esta familia.');
  if (d.mayor === 'si') a.push('En sub-15 y sub-17, invita también al jugador: es su proceso.');
  return `GUION DE CONVERSACIÓN
Con: ${p}, familia de ${j}
Cuándo y dónde: ${v(d.cuando, '[día, hora y lugar; idealmente en las siguientes 24 a 48 horas]')}
Acompaña: ${v(d.quien, d.acompana === 'si' ? '[nombre]' : '[coordinador o directivo]')}${d.mayor === 'si' ? `\nTambién está ${j}.` : ''}

0. SI EL RECLAMO ES EN CALIENTE O EN PÚBLICO
"${p}, esto es importante y quiero escucharlo bien. Aquí no es el lugar. ¿Nos vemos ${v(d.cuando, '[día y hora]')}?"

1. ABRIR
"Gracias por venir. A los dos nos importa ${j}; por eso quería que habláramos con calma."

2. ESCUCHAR (sin interrumpir)
"Cuénteme qué le preocupa."
Al final: "Si entiendo bien, le preocupa ${v(d.motivo, '[su preocupación]')}."

3. EXPLICAR CON DATOS
${v(d.datos, '[asistencia, actitud, lo que observo y el criterio del club, si existe]')}
Si me equivoqué en algo: "Tiene razón en eso. Esto es lo que voy a cambiar."

4. ACORDAR
"Le propongo esto: ${v(d.acuerdo, '[un compromiso medible para el jugador, para mí y, si hace falta, para la familia]')} ¿Le parece?"

5. CERRAR
"Lo revisamos ${v(d.seguimiento, '[fecha]')}. Cualquier inquietud la hablamos en persona, no por el chat del grupo."
Ese mismo día le envío el acuerdo por mensaje desde el número del club (lección A3.2).

SI DICE "ME LO LLEVO": "Es su decisión y la respeto. Antes, déjeme contarle lo que le proponemos. Si decide irse, lo despedimos bien."
SI HAY INSULTOS O AMENAZAS: termino la reunión y paso el caso a la directiva, que aplica el reglamento del club (lección L10.3).
SI HAY MALTRATO AL JUGADOR: ya no es un conflicto deportivo. Ruta de protección del club (lección I3); si el jugador está en riesgo, ICBF (línea 141) o Policía (123).${a.length ? '\n\nPARA REVISAR\n' + a.map(x => '! ' + x).join('\n') : ''}`;
}

export const listo = d => Boolean(d && d.padre && d.jugador && d.cuando && d.motivo && d.datos && d.acuerdo && d.seguimiento && d.acompana === 'si');

export function montar(el, ctx) {
  const d = Object.assign({}, ctx.datos);
  const caja = (id, t) => `<label class="confirma"><input type="checkbox" id="${id}" ${d[id] === 'si' ? 'checked' : ''}><span>${t}</span></label>`;
  el.innerHTML = `<div class="herr">
    <form class="form" autocomplete="off" onsubmit="return false">
      <div class="pair">
        ${campo('padre', 'Nombre del padre o la madre', d.padre, { max: 60 })}
        ${campo('jugador', 'Nombre del jugador', d.jugador, { max: 60 })}
      </div>
      ${campo('cuando', 'Cuándo y dónde se reúnen', d.cuando, { max: 120, placeholder: 'Ej.: martes 5:30 p. m., en la cancha antes del entrenamiento' })}
      <div class="pair">
        ${campo('quien', 'Quién te acompaña', d.quien, { max: 60 })}
        ${campo('seguimiento', 'Cuándo revisan el acuerdo', d.seguimiento, { max: 60, placeholder: 'Ej.: en cuatro semanas' })}
      </div>
      ${caja('acompana', 'Me acompaña alguien del club, o la reunión es en un lugar visible y la directiva sabe.')}
      ${caja('registro', 'Llevo registro de asistencia para mostrar.')}
      ${caja('mayor', 'El jugador es de sub-15 o sub-17.')}
      ${campo('motivo', 'Lo que le preocupa, empezando con “que…”', d.motivo, { max: 200 })}
      ${campo('datos', 'Los datos que vas a llevar', d.datos, { area: true, max: 500 })}
      ${campo('acuerdo', 'El acuerdo que vas a proponer', d.acuerdo, { area: true, max: 400 })}
    </form>
    ${salida()}
  </div>`;
  const form = el.querySelector('form');
  const pintar = () => { el.querySelector('#hSalida').textContent = texto(d); };
  const cambio = () => {
    Object.assign(d, leerCampos(form));
    ['acompana', 'registro', 'mayor'].forEach(id => { d[id] = form.querySelector('#' + id).checked ? 'si' : ''; });
    pintar();
    ctx.guardar(Object.assign({}, d));
  };
  form.addEventListener('input', cambio);
  form.addEventListener('change', cambio);
  montarCopiar(el, ctx);
  pintar();
}
