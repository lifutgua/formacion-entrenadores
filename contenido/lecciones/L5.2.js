/** Bloque Legal · L5. Derechos deportivos · Lección 2: La transferencia de un jugador aficionado (carta de libertad). */
export default {
  id: 'L5.2',
  lead: 'La “carta de libertad” es el documento que más conflictos causa entre clubes y familias. Aquí ves qué dice hoy la norma sobre la transferencia de un jugador aficionado: cuándo se puede pedir, quién la firma, cuándo no se puede presentar y qué no se puede cobrar. Al final te llevas el borrador de la autorización o de la solicitud.',
  momentos: { situacion: 1, clave: 7, herramienta: 3, comprueba: 2 },

  situacion: {
    titulo: 'La carta que no llegaba',
    nota: 'Caso ilustrativo; los nombres son ficticios.',
    parrafos: [
      'La familia de Jhon se mudó de Albania a Riohacha. En marzo, la mamá pidió al club de Albania la carta para que Jhon jugara en un club de Riohacha. El presidente le dijo que primero pagara las cuotas atrasadas y $300.000 “por la carta”.',
      'En abril, con el torneo departamental ya empezado, la mamá volvió con la plata. El club de Riohacha le explicó que, aunque le dieran la carta, ya no se podía presentar la transferencia hasta que terminara el torneo.'
    ],
    pregunta: {
      titulo: '¿Qué salió mal?',
      texto: 'Piensa en tres cosas: lo que el club podía cobrar, cuándo se puede presentar una transferencia y qué debió hacer la familia en marzo.'
    }
  },

  tituloClave: 'La transferencia, paso a paso',
  ideas: [
    {
      titulo: 'Dos normas que se complementan',
      html: `<div class="cards">
          <div><h4>La afiliación al nuevo club</h4><p>Para afiliarse a otro club, el jugador presenta la <b>autorización de transferencia (renuncia a la afiliación)</b> que expide el órgano de administración del club anterior (Resolución 410 de 2026 del Ministerio del Deporte, art. 8, num. 5). La Resolución no le pone condiciones ni precio.</p></div>
          <div><h4>La inscripción en el fútbol</h4><p>El Estatuto del Jugador de la Federación Colombiana de Fútbol (Resolución 2798 de 2011, con modificaciones hasta la Resolución 4251 de 2021) dice cuándo se transfiere un aficionado (art. 11) y fija reglas generales en su anexo D. La liga reporta cada transferencia a Difútbol para que se refleje en COMET.</p></div>
        </div>
        <p>Un aficionado pasa de un club a otro en estos casos (art. 11):</p>
        <ol class="docs">
          <li><b>Por acuerdo entre los clubes</b>, con la aceptación escrita del jugador.</li>
          <li><b>Por solicitud escrita del jugador</b>, si no fue inscrito en un campeonato oficial organizado por su liga, o si su club no participa en un campeonato de su categoría organizado por la liga.</li>
        </ol>
        <p class="tip">Si el jugador está inscrito y su club sí compite en su categoría, el Estatuto pide el acuerdo de los dos clubes. Por eso el club anterior debe responder rápido y de buena fe: retener sin motivo a un menor va contra su interés superior (Ley 1098 de 2006, art. 8).</p>
        <p class="tip"><b>La política de tu club.</b> Escribe en los estatutos o en el reglamento que el club responde cada solicitud de transferencia en un plazo corto (por ejemplo, cinco días hábiles) y que <b>la autoriza siempre</b>, salvo un impedimento del Estatuto, como un campeonato en curso o una convocatoria a una selección. Así el acuerdo de los clubes no funciona como un veto. Un club que deja ir bien a sus jugadores es un club al que las familias quieren llegar.</p>`
    },
    {
      titulo: 'Cuándo no se puede presentar, quién firma y qué no se cobra',
      html: `<ul>
          <li><b>No durante un campeonato oficial</b>, ni mientras el jugador esté convocado a una selección municipal, departamental o nacional, salvo que el destino sea un club profesional (anexo D). Pide la transferencia entre torneos.</li>
          <li><b>La firma el representante legal</b> si el jugador es menor de 18 años (anexo D).</li>
          <li><b>No se cobra.</b> Un aficionado solo puede estar obligado a pagarle a su club la cuota de afiliación, la de sostenimiento y la proporcional a la inscripción en torneos, y solo si la asamblea las aprobó con su valor exacto. Las deudas de esas cuotas <b>no impiden en modo alguno la transferencia</b> (anexo D).</li>
          <li><b>Máximo dos clubes por temporada.</b> Un jugador puede estar inscrito en un solo club a la vez y en máximo dos en una temporada (Estatuto del Jugador, art. 6). Si ya pasó por dos este año, tendrá que esperar a la siguiente.</li>
          <li><b>Si el nuevo club es de otro departamento</b>, la transferencia pasa por las dos ligas. Pregunta en la liga si cobra algún trámite propio y cuánto demora: el club anterior no puede cobrar, pero la liga tiene sus reglas.</li>
        </ul>
        <p class="tip">Ninguna norma vigente dice con la palabra “gratis” que la carta no tiene costo, pero el resultado es ese: el club no puede exigirle a la familia nada distinto de esas tres cuotas, y las deudas no frenan la transferencia. El Estatuto tampoco fija un precio entre clubes por un aficionado: lo que compensa la formación es la indemnización, si el jugador firma como profesional (lección L5.3). Si un club pide plata por una carta, consulta a la liga.</p>
        <p class="tip"><b>La ventana de transferencias.</b> Publica en el calendario del club las semanas entre el fin de un torneo de la liga y el inicio del siguiente, y avísalas a las familias en la reunión de inicio de temporada (bloque Administrativo, A2.1). Así nadie descubre en abril que debió pedir la carta en febrero.</p>`
    },
    {
      titulo: 'Si el club anterior no responde o se niega',
      html: `<ol class="ladder">
          <li><div><h4>Por escrito y con fecha</h4><p>La familia presenta la solicitud por escrito, guarda copia con sello o la envía por un medio que deje prueba.</p></div></li>
          <li><div><h4>El plazo de los estatutos</h4><p>Si los estatutos fijan un plazo para responder (lección L3.1), se cuenta desde la radicación. Si no lo fijan, conviene que el club los reforme.</p></div></li>
          <li><div><h4>La liga</h4><p>Si el plazo se vence o la negativa no tiene un motivo del Estatuto, la familia o el nuevo club consultan a la liga. Los conflictos entre jugadores y clubes los resuelven los órganos de la Federación, como la Comisión del Estatuto del Jugador, que no atiende casos con más de dos años (Estatuto del Jugador, art. 36).</p></div></li>
        </ol>
        <p>La autorización es un documento del club: con número consecutivo, fecha, firma del presidente y sello. Guarda copia en el expediente del jugador (lección L5.3). Así el club puede probar cuándo y a quién dejó ir a cada jugador.</p>
        <p class="tip">Si tu club es el que recibe al jugador, no lo inscribas hasta tener la autorización: el equipo puede perder los puntos. Mientras tanto puede entrenar con ustedes.</p>`
    }
  ],

  herramienta: {
    tipo: 'transferencia',
    titulo: 'Arma la autorización o la solicitud de transferencia',
    intro: 'Escoge si eres el club que autoriza o la familia que solicita. El documento deja en blanco los nombres para llenarlos a mano, y la herramienta te avisa lo que debes revisar.'
  },

  quiz: [
    {
      q: 'El club de Albania condiciona la carta de Jhon a que la familia pague las cuotas atrasadas y $300.000. ¿Qué es correcto?',
      o: [
        ['Puede exigir las cuotas atrasadas, pero no los $300.000.', 0, 'Puede cobrar las cuotas por las vías normales, pero las deudas no impiden la transferencia (anexo D).'],
        ['No puede condicionar la transferencia a ningún pago: las cuotas se cobran aparte y no frenan la transferencia, y el cobro “por la carta” no tiene respaldo.', 1, 'Correcto (Estatuto del Jugador, anexo D).'],
        ['Puede exigir ambas cosas, porque la Resolución 410 no fija un precio.', 0, 'Que la Resolución no fije un precio no autoriza a cobrar. El Estatuto limita lo que puede deber un aficionado a tres cuotas.']
      ]
    },
    {
      q: 'Una familia pide la transferencia de su hija cuando el torneo departamental ya empezó y ella está inscrita. ¿Qué pasa?',
      o: [
        ['La liga la tramita de inmediato si el club anterior firma.', 0, 'Durante un campeonato oficial no se puede presentar la solicitud, aunque el club anterior esté de acuerdo (anexo D).'],
        ['La solicitud tiene que esperar a que termine el campeonato, salvo que el destino sea un club profesional.', 1, 'Así es. Por eso conviene pedir la transferencia entre torneos.'],
        ['Puede presentarla si la jugadora es mayor de 16 años.', 0, 'La edad no cambia la regla del campeonato en curso.']
      ]
    },
    {
      q: 'Un jugador de 15 años está inscrito en el torneo de la liga y su club compite en su categoría. Quiere cambiarse y el club no responde. ¿Qué es lo correcto?',
      o: [
        ['Inscribirse en el otro club sin la autorización, porque es aficionado.', 0, 'Sin la autorización no se puede afiliar ni inscribir, y el equipo que lo inscriba puede perder los puntos.'],
        ['Presentar la solicitud por escrito, contar el plazo de los estatutos y, si se vence o la negativa no tiene un motivo válido, acudir a la liga.', 1, 'Correcto. En este caso el Estatuto pide el acuerdo de los clubes, así que la respuesta del club y la gestión ante la liga son la vía. Mientras se resuelve, el jugador puede entrenar con el club nuevo.'],
        ['Esperar 30 meses sin jugar para quedar libre.', 0, 'Los 30 meses son el tiempo que sigue registrado un jugador que abandona el fútbol (art. 4), no la vía para cambiar de club.']
      ]
    }
  ],

  reto: {
    titulo: 'Ordena las transferencias del club',
    texto: 'Una buena regla de transferencias evita la mayoría de los conflictos con las familias.',
    tareas: [
      'Revisa si los estatutos fijan un plazo para responder las solicitudes de transferencia.',
      'Arma con la herramienta un modelo de autorización y guárdalo para usarlo igual con todos.',
      'Responde por escrito cualquier solicitud pendiente.'
    ]
  }
};
