/**
 * Herramienta A9.1: plan del club para mostrar a un jugador ante clubes profesionales. Es un protocolo del club
 * con un perfil deportivo en blanco: los datos del jugador no se escriben aquí.
 */
import { campo, leerCampos, salida, montarCopiar, v } from './base.js';
import { esc } from '../ui.js';

export const CONDICIONES = [
  { id: 'cQuiere', t: 'El jugador quiere intentarlo, y se le escuchó a él, no solo a su familia.', falta: 'Pregúntale al jugador si quiere. Mostrarlo sin que lo desee es presionarlo.' },
  { id: 'cAutoriz', t: 'La familia autoriza por escrito compartir su perfil y sus videos con clubes concretos.', falta: 'Sin autorización escrita de la familia, el perfil y los videos no salen del club (lecciones L6.2 y L6.3).' },
  { id: 'cEstudio', t: 'El jugador sigue estudiando, y el plan no le quita el colegio.', falta: 'El estudio no se negocia: muy pocos jugadores llegan a vivir del fútbol.' },
  { id: 'cSinCobro', t: 'El club no cobra, no pide porcentajes y no firma exclusividades.', falta: 'El club no cobra ni pide porcentajes: lo que le corresponde es la indemnización por formación (lecciones L9.1 y L9.3).' },
  { id: 'cExpediente', t: 'El expediente de formación del jugador está al día.', falta: 'Pon al día el expediente de formación antes de mostrarlo: es lo que respalda la indemnización (lección L9.2).' },
  { id: 'cAcompana', t: 'Un adulto de la familia, o del club con permiso de la familia, lo acompaña a cada prueba.', falta: 'El jugador nunca va solo a una prueba ni queda a solas con un ojeador (lección L4.1).' }
];

export const PERFIL = [
  { id: 'fVideo', t: 'Video de 5 a 8 minutos (referencia) con sus mejores acciones, y un partido completo si lo piden' },
  { id: 'fTrayectoria', t: 'Trayectoria: clubes, categorías y temporadas' },
  { id: 'fTorneos', t: 'Torneos oficiales y selecciones (liga, departamental)' },
  { id: 'fCarta', t: 'Carta corta del entrenador: cómo juega, cómo entrena, cómo es en el grupo' },
  { id: 'fEstudio', t: 'Grado escolar; el nombre del colegio, solo si lo piden (sin notas ni datos de salud)' }
];

const ALERTAS = [
  [/empresari|agente|representante/i, 'Aparece un empresario o agente. Solo es legítimo con licencia de la FIFA, en el momento que permite el reglamento y con autorización escrita de los padres. Verifícalo con la liga y sigue el protocolo ante ofertas (lección L9.3).'],
  [/sin licencia/i, 'Aparece un intermediario sin licencia. Con él no se trabaja (lección L9.3).'],
  [/(n[uú]mero|celular|whatsapp|tel[eé]fono) (personal )?del jugador/i, 'El contacto debe ser el del club y el del acudiente, nunca el del jugador.'],
  [/pag[ao]|cobr|cuesta|\$/i, 'Aparece un pago. Un club profesional serio no cobra por probar a un jugador: desconfía y averigua con la liga.'],
  [/europa|exterior|extranjer|españa|argentina|brasil|estados unidos/i, 'Aparece una opción en el exterior. Un menor no puede ir a prueba al exterior antes de la temporada en que cumple 16, ni ser transferido antes de los 18, salvo excepciones (lección L9.3).']
];

export function texto(d, usuario) {
  d = d || {};
  const per = PERFIL.filter(x => d[x.id] === 'si');
  const canales = String(d.canales || '').split('\n').map(x => x.trim()).filter(Boolean);
  const a = [];
  CONDICIONES.forEach(x => { if (d[x.id] !== 'si') a.push(x.falta); });
  const edad = Number(String(d.desde || '').match(/\d+/)?.[0] || 0);
  if (edad && edad < 15) a.push(`Mostrar jugadores desde los ${edad} años (o la sub-${edad}) es temprano. Antes de la sub-15 lo que más importa es formarse; un agente ni siquiera puede acercarse todavía (lección L9.3).`);
  if (!canales.length) a.push('Escribe los canales que usa el club: torneos de la liga, selección departamental, convocatorias de clubes profesionales.');
  const txt = canales.join(' ') + ' ' + (d.nota || '');
  ALERTAS.forEach(([re, m]) => { if (re.test(txt)) a.push(m); });
  if (per.length < 3) a.push('El perfil necesita al menos video, trayectoria y torneos.');
  return `PLAN PARA MOSTRAR JUGADORES · ${v(d.club || (usuario && usuario.club))}

Responsable en el club: ${v(d.responsable, '[nombre]')}
Desde qué edad o categoría: ${v(d.desde, '[por ejemplo, desde la sub-15]')}
Asesoría: ${v(d.asesor, '[liga, abogado deportivo]')}

ANTES DE MOSTRAR A UN JUGADOR
${CONDICIONES.map(x => `${d[x.id] === 'si' ? '[x]' : '[ ]'} ${x.t}`).join('\n')}

CANALES
${canales.length ? canales.map(x => '- ' + x).join('\n') : '[completar]'}
El club contacta por los canales oficiales del club profesional (su área de divisiones menores), nunca a través de intermediarios.

PERFIL DEPORTIVO (se llena para cada jugador, con autorización de la familia, y se guarda en la carpeta del club)
Nombre: ____________  Año de nacimiento: ____  Posición: ____  Pierna hábil: ____
${per.length ? per.map(x => '- ' + x.t).join('\n') : '[Elige qué lleva el perfil]'}
Contacto: el número del club y el acudiente. Nunca el número personal del jugador.

DESPUÉS DE CADA PRUEBA
- Se pide al club profesional una respuesta, aunque sea un “no”, y se le cuenta al jugador con cuidado.
- Si lo seleccionan, se revisan con la familia las condiciones: colegio, alojamiento, transporte, quién lo cuida y qué costos asume cada uno. Un abogado revisa cualquier documento antes de firmar; el contrato profesional de un menor necesita autorización del inspector de trabajo (lección L9.3).
- Cualquier acuerdo con el club profesional, por escrito y registrado ante la Federación, sin porcentajes de transferencias futuras (lecciones L9.2 y L9.3). El club conserva el expediente de formación.
- Si firma como profesional, el club pide la indemnización por formación (lección L9.1).
- El video se comparte por enlace privado, solo con ese club y para ese fin.
- Si no queda, sigue en el club con el mismo trato. Un “no” en una prueba no define a un jugador.${d.nota ? '\n\nNota del club: ' + d.nota : ''}${a.length ? '\n\nPARA REVISAR\n' + a.map(x => '! ' + x).join('\n') : ''}`;
}

export const listo = d => Boolean(d && d.club && d.responsable && String(d.canales || '').trim() && CONDICIONES.every(x => d[x.id] === 'si') && PERFIL.filter(x => d[x.id] === 'si').length >= 3);

export function montar(el, ctx) {
  const d = Object.assign({ club: ctx.usuario.club || '' }, ctx.datos);
  const caja = x => `<label class="confirma"><input type="checkbox" id="${x.id}" ${d[x.id] === 'si' ? 'checked' : ''}><span>${esc(x.t)}</span></label>`;
  const ids = CONDICIONES.concat(PERFIL).map(x => x.id);
  el.innerHTML = `<div class="herr">
    <form class="form" autocomplete="off" onsubmit="return false">
      <div class="pair">
        ${campo('club', 'Club', d.club, { max: 80 })}
        ${campo('responsable', 'Responsable en el club', d.responsable, { max: 60 })}
      </div>
      <div class="pair">
        ${campo('desde', 'Desde qué edad o categoría', d.desde, { max: 40, placeholder: 'Ej.: desde la sub-15' })}
        ${campo('asesor', 'Quién asesora al club', d.asesor, { max: 80, placeholder: 'Ej.: la liga, un abogado deportivo' })}
      </div>
      <fieldset><legend>Antes de mostrar a un jugador</legend>${CONDICIONES.map(caja).join('')}</fieldset>
      ${campo('canales', 'Canales que usa el club (uno por línea)', d.canales, { area: true, max: 400, placeholder: 'Torneos de la liga\nSelección de La Guajira\nConvocatorias abiertas de clubes profesionales' })}
      <fieldset><legend>Qué lleva el perfil deportivo</legend>${PERFIL.map(caja).join('')}</fieldset>
      ${campo('nota', 'Nota del club (opcional)', d.nota, { max: 200 })}
    </form>
    ${salida()}
  </div>`;
  const form = el.querySelector('form');
  const pintar = () => { el.querySelector('#hSalida').textContent = texto(d, ctx.usuario); };
  const cambio = () => {
    Object.assign(d, leerCampos(form));
    ids.forEach(id => { d[id] = form.querySelector('#' + id).checked ? 'si' : ''; });
    pintar();
    ctx.guardar(Object.assign({}, d));
  };
  form.addEventListener('input', cambio);
  form.addEventListener('change', cambio);
  montarCopiar(el, ctx);
  pintar();
}
