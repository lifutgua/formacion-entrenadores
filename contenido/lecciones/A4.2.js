/** Bloque Administrativo · A4. Finanzas · Lección 2: Mensualidades y morosidad sin perder jugadores. */
export default {
  id: 'A4.2',
  lead: 'En los clubes de la región, muchas familias se atrasan con las cuotas, y no siempre por descuido: a veces no alcanza. Si el club cobra mal, pierde jugadores; si no cobra, pierde el club. Aquí armas una política de pagos clara, que cobre con respeto y que no deje a ningún jugador por fuera.',
  momentos: { situacion: 1, clave: 6, herramienta: 4, comprueba: 2 },

  situacion: {
    titulo: 'La lista en el grupo',
    nota: 'Caso ilustrativo; los nombres son ficticios.',
    parrafos: [
      'Cansado de los atrasos, el tesorero de un club de Riohacha publicó en el grupo de familias la lista de “morosos”, con nombres y valores. Y anunció que quien debiera dos meses no podría jugar el torneo.',
      'Esa semana se fueron cuatro jugadores. Una mamá le contó al entrenador que había perdido el trabajo y que le daba vergüenza volver. El club no recuperó la plata y perdió a los jugadores.'
    ],
    pregunta: {
      titulo: '¿Qué hizo mal el club, y qué podía hacer?',
      texto: 'Piensa en la privacidad de las familias, en el jugador y en cómo cobrar.'
    }
  },

  tituloClave: 'Cobrar sin expulsar',
  ideas: [
    {
      titulo: 'Reglas claras desde el principio',
      html: `<ol class="ladder">
          <li><div><h4>Cuotas aprobadas</h4><p>Solo las que aprobó la asamblea, en su monto exacto (lección L3.1).</p></div></li>
          <li><div><h4>Fecha y canal</h4><p>Cuándo se paga y dónde: la cuenta del club o la tesorería con recibo numerado (lección A3.1). Nunca al entrenador. Si las familias pagan por una billetera digital o una transferencia inmediata, que llegue a una cuenta a nombre del club, nunca a la cuenta personal de un directivo (lección L2.3). Si la asamblea lo aprueba, un descuento por pago semestral o anual anticipado ayuda en los meses difíciles (lección A4.1).</p></div></li>
          <li><div><h4>Apoyos</h4><p>Qué ofrece el club a quien no puede pagar: becas, cuota social, descuento por hermanos, trabajo voluntario de la familia o un padrino (lección A1.1). Las becas se dan con criterios escritos, por ejemplo la situación económica de la familia (el grupo del Sisbén es un dato objetivo), hermanos en el club o una situación especial. Que no dependan del rendimiento deportivo, que se revisen cada semestre y que los nombres de los becados no se publiquen.</p></div></li>
          <li><div><h4>Por escrito</h4><p>La política se entrega en la inscripción y se explica en la primera reunión con las familias.</p></div></li>
        </ol>`
    },
    {
      titulo: 'Cuando hay atraso',
      html: `<div class="cards">
          <div><h4>1. Recordatorio privado</h4><p>Un mensaje amable y en privado al acudiente, nunca en el grupo.</p></div>
          <div><h4>2. Conversación</h4><p>Si sigue el atraso, una conversación para entender qué pasa. Muchas veces aparece una dificultad real y se puede ofrecer un apoyo.</p></div>
          <div><h4>3. Acuerdo de pago</h4><p>Por escrito, con cuotas que la familia pueda cumplir y sin intereses ni recargos que la asamblea no haya aprobado. Mejor recuperar algo que perder al jugador y la plata.</p></div>
        </div>
        <p class="tip">Mientras tanto, el jugador sigue entrenando y jugando. La deuda es de la familia, no del jugador: se cobra por las vías normales, pero no se usa para impedir que juegue (lección L4.2).</p>`
    },
    {
      titulo: 'Lo que el club nunca hace',
      html: `<ul>
          <li>Publicar listas de deudores o hablar de deudas en el grupo de familias: son datos personales (lección L4.2).</li>
          <li>Hablarle al jugador de la deuda de su familia o hacerlo sentir mal frente a sus compañeros.</li>
          <li>Dejarlo sin entrenar, sin jugar o sin uniforme por una deuda.</li>
          <li>Que el entrenador cobre o sepa quién debe: su relación con el jugador es deportiva (lección L4.2).</li>
        </ul>
        <p>La Resolución 410 de 2026 hace <b>automática</b> la desafiliación por no pagar, y el afiliado la recupera al pagar (art. 7; lección L2.1). Afecta derechos como votar en la asamblea o competir con el club, no los entrenamientos. Por eso conviene que los estatutos digan desde cuándo se considera que alguien no pagó, por ejemplo después de un plazo o de un acuerdo de pago incumplido (lección L3.1), y que el club ofrezca antes apoyos y un acuerdo de pago, con aviso por escrito.</p>
        <p>El trabajo voluntario de la familia funciona si es ocasional (una jornada de mantenimiento, apoyo en un evento): si se vuelve un trabajo fijo, con horario y bajo órdenes, se parece a una relación laboral. Si implica estar con los jugadores, regístrala como voluntaria y haz la consulta de inhabilidades (lección L3.2). Y si un comerciante apadrina un cupo, no necesita saber el nombre del jugador ni su situación familiar; el certificado de donación solo es posible si el club está en el régimen especial (lección L2.3).</p>
        <p class="tip">Para que la política sea sostenible, el presupuesto debe contar con el cumplimiento real y con el costo de las becas (lección A4.1).</p>`
    }
  ],

  herramienta: {
    tipo: 'pagos',
    titulo: 'Escribe la política de pagos del club',
    intro: 'Complétala con la junta y llévala a la asamblea si cambia algo de las cuotas. La herramienta te avisa si la política deja a alguien por fuera.'
  },

  quiz: [
    {
      q: 'Una familia debe tres meses. El jugador es titular en la sub-13 y el sábado hay partido. ¿Qué hace el club?',
      o: [
        ['No lo convoca hasta que la familia se ponga al día.', 0, 'La deuda es de la familia: no se usa para impedir que el jugador juegue (lección L4.2).'],
        ['Lo convoca normalmente, y la tesorería habla en privado con el acudiente para entender la situación y ofrecer un apoyo o un acuerdo de pago.', 1, 'Correcto: el jugador sigue y el club cobra con respeto.'],
        ['El entrenador le recuerda al jugador, en el entrenamiento, que su familia debe.', 0, 'Al jugador no se le habla de la deuda, y menos frente a sus compañeros.']
      ]
    },
    {
      q: 'Para presionar los pagos, un directivo propone publicar cada mes en el grupo de familias cuánto debe cada una. ¿Qué respondes?',
      o: [
        ['Está bien, así hay transparencia.', 0, 'La transparencia es con las cuentas del club (lección A4.3), no con las deudas de cada familia.'],
        ['No: las deudas son datos personales y se manejan en privado. En el grupo se puede informar el total por cobrar, sin nombres.', 1, 'Así es (lección L4.2).'],
        ['Solo si las familias están de acuerdo en el grupo.', 0, 'Un acuerdo en el grupo no reemplaza la autorización de cada familia, y expone a las que están pasando un mal momento.']
      ]
    },
    {
      q: 'El club da tres becas por año, pero nunca escribió cómo se eligen. ¿Cuál es el riesgo?',
      o: [
        ['Ninguno: la junta conoce a las familias.', 0, 'Sin criterios, otras familias pueden pensar que son favores personales.'],
        ['Que parezcan favores, y que familias que las necesitan no las pidan por no saber que existen.', 1, 'Correcto: criterios escritos y públicos, y solicitudes en privado.'],
        ['Que la DIAN las cuestione.', 0, 'El problema principal es de confianza dentro del club.']
      ]
    }
  ],

  reto: {
    titulo: 'Cobrar con respeto',
    texto: 'Una buena política de pagos sostiene al club sin perder jugadores.',
    tareas: [
      'Escribe la política de pagos con la junta.',
      'Revisa que nadie cobre en efectivo fuera de la tesorería y que no haya listas de deudores en los grupos.',
      'Entrégala a las familias en la próxima inscripción o reunión.'
    ]
  }
};
