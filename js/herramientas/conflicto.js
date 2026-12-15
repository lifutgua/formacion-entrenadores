/**
 * Herramienta A10.2: guion de mediación para un conflicto dentro del club. Si hay riesgo para un jugador, no hay
 * mediación: se muestra la ruta de protección.
 */
import { campo, leerCampos, salida, montarCopiar, v } from './base.js';
import { esc } from '../ui.js';

export const TIPOS = [
  { id: 'entrenadores', t: 'Entre entrenadores', nota: 'Los acuerdos del cuerpo técnico (lección A10.1) suelen resolver la mitad del problema: revisa cuál se incumplió.' },
  { id: 'directiva', t: 'Dentro de la junta directiva', nota: 'Lo que no se resuelva conversando se decide como dicen los estatutos: en la junta, por votación, o en la asamblea (lección L2.3).' },
  { id: 'mixto', t: 'Entre un entrenador y la directiva', nota: 'Separa lo personal de lo que dice el acuerdo de vinculación del entrenador (lecciones L8.1 y L8.2).' },
  { id: 'familias', t: 'Entre familias, o con una familia', nota: 'Las normas para las familias se firman en la inscripción, y nunca se sanciona al jugador por lo que hace su familia (lección A7.3). Si es una familia wayuu, pregúntale si prefiere que participe una autoridad tradicional o un palabrero.' },
  { id: 'club', t: 'Con otro club o con el torneo', nota: 'Si es un asunto del torneo, va por la vía de la justicia deportiva y en sus plazos (lecciones L10.1 y L10.2).' }
];

export const MARCAS = [
  { id: 'riesgo', t: 'Hay señales de maltrato, abuso o riesgo para un jugador.' },
  { id: 'dinero', t: 'Es un desacuerdo sobre la plata del club.' },
  { id: 'irregular', t: 'Falta plata o hay gastos sin soporte.' },
  { id: 'jugadores', t: 'Hay jugadores que cometieron una falta.' },
  { id: 'publico', t: 'Ya se discute en redes o en el grupo de familias.' }
];

export function texto(d, usuario) {
  d = d || {};
  const club = v(d.club || (usuario && usuario.club));
  if (d.riesgo === 'si') {
    return `CONFLICTO CON SEÑALES DE RIESGO PARA UN JUGADOR · ${club}

Esto no se media ni se “arregla internamente” (lección L2.3).
1. Primero el jugador: que esté seguro y acompañado.
2. Escribe los hechos tal como los viste o te los contaron, con fecha y hora, sin interpretar.
3. Informa al responsable de protección del club o a su suplente (lecciones I3 y L4.3).
4. No confrontes a la persona señalada ni investigues por tu cuenta.
5. Si hay riesgo, línea 141 del ICBF o 123 de la Policía. No prometas guardar el secreto.
6. Mientras actúan las autoridades, la persona señalada se aparta del contacto con los jugadores, como medida preventiva y no como sanción (lección L4.3).`;
  }
  if (d.irregular === 'si') {
    return `SOSPECHA SOBRE LA PLATA DEL CLUB · ${club}

Esto no se media: no es un desacuerdo, es algo que hay que revisar.
1. Reúne los soportes: extractos, recibos, facturas, actas (lección L7.2).
2. Lo revisa el órgano de control del club (fiscal o revisor fiscal), si lo tiene según los estatutos (lección L2.3).
3. Se informa a la junta y a la asamblea, con hechos y sin acusar antes de revisar.
4. Si hay indicios de un delito, se denuncia ante la Fiscalía.
5. A las familias se les rinde cuentas con cifras claras cuando termine la revisión (lección A4.3).
6. Mientras tanto, nadie discute el tema en el grupo de familias ni en redes (lección A8.1).`;
  }
  const tipo = TIPOS.find(x => x.id === d.tipo);
  const a = [];
  if (!d.tipo) a.push('Elige qué tipo de conflicto es.');
  if (d.mediador && d.partes && d.partes.toLowerCase().includes(d.mediador.trim().toLowerCase())) a.push('Quien media no puede ser una de las partes. Busca a alguien que no esté involucrado.');
  if (/siempre|nunca|es un|es una|mentiros|irrespetuos|grosero|ladr/i.test(d.hechos || '')) a.push('Los hechos tienen opiniones o adjetivos. Escribe qué pasó, cuándo y dónde, sin calificar a nadie.');
  if (d.acuerdo && !/\d|lunes|martes|miércoles|jueves|viernes|sábado|domingo|semana|mes|desde|hasta/i.test(d.acuerdo)) a.push('El acuerdo no dice cuándo. Ponle fecha o plazo para poder revisarlo.');
  if (!d.seguimiento) a.push('Pon fecha para revisar el acuerdo: sin seguimiento, el conflicto vuelve.');
  const extra = [];
  if (tipo) extra.push(tipo.nota);
  if (d.dinero === 'si') extra.push('Con la plata, las cuentas claras resuelven más que las palabras: soportes, dos firmas y rendición de cuentas (lecciones L7.2, A1.2 y A4.3). Para que no se repita, una regla de compras escrita: cuántas cotizaciones según el monto y quién aprueba una compra urgente.');
  if (d.jugadores === 'si') extra.push('Las faltas de los jugadores van por el reglamento disciplinario interno y su procedimiento, no por esta mediación (lección L10.3). Si hay acoso o violencia, además la ruta de protección; si comparten colegio, la familia informa al colegio para que active su ruta de convivencia (Ley 1620 de 2013).');
  if (d.publico === 'si') extra.push('No se responde en público. Se pide, con calma, llevar la conversación a privado, quien administra el grupo puede dejar por un tiempo que solo escriban los administradores, y la junta avisa en una línea que el tema se está tratando (lección A8.1).');
  return `GUION DE MEDIACIÓN · ${club}
Tipo: ${tipo ? tipo.t : '[elige el tipo]'}
Partes: ${v(d.partes, '[quiénes, por su función]')}
Media: ${v(d.mediador, '[alguien que no esté involucrado]')}

LOS HECHOS
${v(d.hechos, '[qué pasó, cuándo y dónde, sin opiniones]')}

1. ANTES
- Hablar con cada parte por separado: qué pasó y qué necesita.
- Un lugar neutral y tranquilo, a una hora sin prisa. Nunca en la cancha ni delante de jugadores.

2. AL EMPEZAR
“Estamos aquí para buscar una salida que sirva al club. Habla uno a la vez, sin interrumpir, con respeto. Lo que se diga aquí queda aquí, salvo una cosa: si aparece un riesgo para un jugador o un posible delito, paramos y seguimos la ruta de protección.”

3. CADA UNO CUENTA SU VERSIÓN
Quien media escucha y resume: “Lo que te molesta es… ¿es así?”.

4. DE LO QUE PIDEN A LO QUE NECESITAN
${v(d.intereses, '[lo que de verdad necesita cada parte: respeto, información, tiempo, reconocimiento]')}

5. OPCIONES
Se buscan entre todos, sin descartar ninguna al principio. Después se elige la que sirve a los dos y al club.

6. EL ACUERDO, POR ESCRITO
${v(d.acuerdo, '[quién hace qué y desde cuándo]')}
Lo firman las partes y quien media. Copia en la carpeta del club.

7. SEGUIMIENTO
Fecha para revisar: ${v(d.seguimiento, '[fecha]')}
Si no se cumple, se decide en la instancia que corresponda según los estatutos y el reglamento del club.${extra.length ? '\n\nTEN EN CUENTA\n' + extra.map(x => '- ' + x).join('\n') : ''}
Si la mediación interna no funciona, existen conciliadores en equidad y casas de justicia en muchos municipios; el acta de una conciliación tiene efectos legales (Ley 2220 de 2022).${a.length ? '\n\nPARA REVISAR\n' + a.map(x => '! ' + x).join('\n') : ''}`;
}

export const listo = d => Boolean(d && (d.riesgo === 'si' || d.irregular === 'si' || (d.tipo && d.partes && d.mediador && d.hechos && d.acuerdo && d.seguimiento)));

export function montar(el, ctx) {
  const d = Object.assign({ club: ctx.usuario.club || '' }, ctx.datos);
  const caja = x => `<label class="confirma"><input type="checkbox" id="${x.id}" ${d[x.id] === 'si' ? 'checked' : ''}><span>${esc(x.t)}</span></label>`;
  const radio = x => `<label class="confirma"><input type="radio" name="tipo" value="${x.id}" ${d.tipo === x.id ? 'checked' : ''}><span>${esc(x.t)}</span></label>`;
  el.innerHTML = `<div class="herr">
    <form class="form" autocomplete="off" onsubmit="return false">
      ${campo('club', 'Club', d.club, { max: 80 })}
      <fieldset><legend>Tipo de conflicto</legend>${TIPOS.map(radio).join('')}</fieldset>
      <fieldset><legend>Marca si aplica</legend>${MARCAS.map(caja).join('')}</fieldset>
      <div class="pair">
        ${campo('partes', 'Partes (por su función)', d.partes, { max: 120, placeholder: 'Ej.: entrenador de la sub-13 y tesorera' })}
        ${campo('mediador', 'Quién media', d.mediador, { max: 60, placeholder: 'Alguien que no esté involucrado' })}
      </div>
      ${campo('hechos', 'Los hechos: qué pasó, cuándo y dónde', d.hechos, { area: true, max: 500 })}
      ${campo('intereses', 'Lo que necesita cada parte', d.intereses, { area: true, max: 400 })}
      ${campo('acuerdo', 'Acuerdo: quién hace qué y desde cuándo', d.acuerdo, { area: true, max: 400 })}
      ${campo('seguimiento', 'Fecha para revisar el acuerdo', d.seguimiento, { max: 40 })}
    </form>
    ${salida()}
  </div>`;
  const form = el.querySelector('form');
  const pintar = () => { el.querySelector('#hSalida').textContent = texto(d, ctx.usuario); };
  const cambio = () => {
    Object.assign(d, leerCampos(form));
    MARCAS.forEach(x => { d[x.id] = form.querySelector('#' + x.id).checked ? 'si' : ''; });
    const t = form.querySelector('input[name="tipo"]:checked');
    d.tipo = t ? t.value : '';
    pintar();
    ctx.guardar(Object.assign({}, d));
  };
  form.addEventListener('input', cambio);
  form.addEventListener('change', cambio);
  montarCopiar(el, ctx);
  pintar();
}
