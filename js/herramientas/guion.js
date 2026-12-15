/**
 * Herramienta A5.3: guion para presentarse ante un comerciante y carta de acuerdo de patrocinio.
 * Apertura, presentación en un minuto, petición concreta, respuestas a las objeciones típicas, cierre y
 * seguimiento; y el acuerdo por escrito con lo que da cada parte.
 */
import { campo, leerCampos, salida, montarCopiar, v } from './base.js';

export function texto(d, usuario) {
  d = d || {};
  const club = v(d.club || (usuario && usuario.club));
  const quien = v(d.persona, '[nombre del comerciante]');
  return `GUION PARA LA VISITA · ${v(d.negocio, '[negocio]')}
Quién va: ${v(d.van, '[dos personas adultas del club, con la camiseta del club; sin jugadores]')}
Llevar: portafolio impreso (lección A5.2), hoja de identidad y una foto autorizada del equipo.

1. SALUDO (10 segundos)
“Buenos días, ${quien}. Soy ${v(d.yo, '[nombre]')}, de ${club}. ¿Tiene cinco minutos ahora, o paso en otro momento que le quede mejor?”

2. POR QUÉ USTED (20 segundos)
“${v(d.porque, '[Lo que une al negocio con el club: es del barrio, sus hijos o sus clientes son familias del club, ya nos ha ayudado]')}”

3. QUIÉNES SOMOS (30 segundos)
“${v(d.pitch, '[Qué hace el club, con cuántos jugadores y familias, y un logro reciente]')}”

4. LA PETICIÓN CONCRETA
“Queremos invitarlo a ser ${v(d.paquete, '[nombre del paquete]')}: con ${v(d.aporte, '[aporte]')} ${v(d.logro, '[lo que se logra: ej., compramos los balones de la temporada]')}. A cambio, ${v(d.cambio, '[contraprestaciones]')}.”
Después de pedir, calla y escucha.

5. SI DICE…
• “No tengo plata ahora.” → “Lo entiendo. ¿Le serviría aportar en especie, ${v(d.especie, '[ej.: agua para los partidos, un descuento en materiales]')}, o lo buscamos para el próximo semestre?”
• “Ya ayudo a otro club.” → “Qué bueno que apoye el deporte. Si algún día quiere ampliar, aquí le dejo el portafolio.”
• “¿Y yo qué gano?” → “${v(d.gana, '[Llegar a las familias del club, que son sus vecinos y clientes, y que lo vean apoyando a los niños del barrio]')}. Y cada semestre le mostramos en qué se usó su aporte.”
• “Déjeme pensarlo.” → “Claro. ¿Le parece si paso o lo llamo el ${v(d.fechaSeguimiento, '[día]')}?”

6. CIERRE
Si dice que sí: acuerden por escrito lo que da cada parte (acuerdo de abajo) y entreguen el soporte: factura si el club tiene personería y así lo indica el contador; recibo si es una donación.
Si dice que no: agradezcan, dejen el portafolio y despídanse bien. La puerta queda abierta.

7. SEGUIMIENTO
Ese mismo día, mensaje de agradecimiento desde el número del club, con el portafolio en PDF. Anotar en el registro de visitas: fecha, respuesta y próximo paso. Agradecer en redes solo si el comerciante está de acuerdo.

────────────────────────

ACUERDO DE PATROCINIO
${v(d.lugar, '[Municipio]')}, ${v(d.fecha, '[fecha]')}

Entre ${club}${d.nit ? `, NIT ${d.nit}` : ''}, representado por ${v(d.representante, '[nombre]')}, y ${v(d.negocio, '[negocio]')}, representado por ${quien}, se acuerda:

1. Aporte: el patrocinador entrega ${v(d.aporte, '[dinero o especie, valor y fechas de entrega]')}.
2. Contraprestaciones: el club se compromete a ${v(d.cambio, '[contraprestaciones]')}, durante ${v(d.periodo, '[periodo]')}, y a entregar un informe de en qué se usó el aporte.
3. Soporte: el club entrega factura o recibo, según corresponda (lección L7.2).
4. Marcas: el club usa el logo del patrocinador solo en lo acordado, y el patrocinador usa el nombre y el escudo del club solo para informar de este apoyo.
5. Imagen de los jugadores: solo con la autorización de sus familias. El patrocinador no usa fotos o videos de jugadores en su publicidad sin una autorización expresa para ese fin (lección L6.2).
6. Límites: el patrocinador no recibe datos de jugadores ni de familias y no interviene en las decisiones deportivas.
7. Incumplimiento y terminación: si una parte no cumple, la otra puede terminar el acuerdo. Cualquiera puede terminarlo avisando por escrito con ${v(d.aviso, '[un mes]')} de anticipación.${d.exclusividad ? `\n8. Exclusividad: ${d.exclusividad}.` : ''}

Por el club: ____________________   Por el patrocinador: ____________________`;
}

export const listo = d => Boolean(d && d.negocio && d.persona && d.porque && d.pitch && d.paquete && d.aporte && d.cambio);

export function montar(el, ctx) {
  const d = Object.assign({ club: ctx.usuario.club || '', lugar: ctx.usuario.municipio || '' }, ctx.datos);
  el.innerHTML = `<div class="herr">
    <form class="form" autocomplete="off" onsubmit="return false">
      <div class="pair">
        ${campo('negocio', 'Negocio', d.negocio, { max: 80 })}
        ${campo('persona', 'Nombre del comerciante', d.persona, { max: 80 })}
      </div>
      <div class="pair">
        ${campo('club', 'Club', d.club, { max: 80 })}
        ${campo('yo', 'Quién habla', d.yo, { max: 60 })}
      </div>
      ${campo('van', 'Quiénes van a la visita', d.van, { max: 120 })}
      ${campo('porque', 'Por qué este negocio', d.porque, { area: true, max: 300 })}
      ${campo('pitch', 'El club en 30 segundos', d.pitch, { area: true, max: 400 })}
      <div class="pair">
        ${campo('paquete', 'Paquete que le propones', d.paquete, { max: 60 })}
        ${campo('aporte', 'Aporte', d.aporte, { max: 120, placeholder: 'Ej.: 600.000 pesos por temporada' })}
      </div>
      ${campo('logro', 'Qué se logra con ese aporte', d.logro, { max: 200 })}
      ${campo('cambio', 'Qué recibe a cambio', d.cambio, { area: true, max: 300 })}
      ${campo('especie', 'Qué podría aportar en especie', d.especie, { max: 160 })}
      ${campo('gana', 'Qué gana el negocio', d.gana, { area: true, max: 300 })}
      <div class="pair">
        ${campo('fechaSeguimiento', 'Fecha para volver a llamar', d.fechaSeguimiento, { max: 40 })}
        ${campo('periodo', 'Duración del acuerdo', d.periodo, { max: 60 })}
      </div>
      <div class="pair">
        ${campo('representante', 'Representante del club', d.representante, { max: 80 })}
        ${campo('aviso', 'Aviso para terminar', d.aviso, { max: 40 })}
      </div>
      <div class="pair">
        ${campo('nit', 'NIT del club (si tiene personería)', d.nit, { max: 20 })}
        ${campo('exclusividad', 'Exclusividad (opcional: alcance y duración)', d.exclusividad, { max: 160 })}
      </div>
      <div class="pair">
        ${campo('lugar', 'Municipio', d.lugar, { max: 60 })}
        ${campo('fecha', 'Fecha', d.fecha, { max: 40 })}
      </div>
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
