/** Bloque Legal · L4. Protección del menor · Lección 1: Adultos de confianza: verificar a quien trabaja con los jugadores. */
export default {
  id: 'L4.1',
  lead: 'Las reglas de oro de la inducción cuidan a los jugadores durante el entrenamiento. Esta lección va un paso antes: quién puede estar con ellos. Al final te llevas el registro de los adultos de tu club, con las fechas de consulta al día.',
  momentos: { situacion: 1, clave: 8, herramienta: 3, comprueba: 2 },

  situacion: {
    titulo: 'El voluntario que todos conocían',
    nota: 'Caso ilustrativo; los nombres son ficticios.',
    parrafos: [
      'Hace dos años, don Álvaro empezó a ayudar en el club de Yolanda, en Riohacha: cargaba los balones, llevaba a los jugadores en su camioneta a los partidos y a veces se quedaba con la sub-9 cuando el entrenador llegaba tarde. Nadie le pagaba y todos lo apreciaban.',
      'Un día, el papá de un jugador nuevo preguntó si al señor de la camioneta lo habían verificado. Yolanda se dio cuenta de que el club nunca había consultado a nadie: ni a don Álvaro, ni a los entrenadores, ni a la señora que vendía en la cancha y a veces cuidaba a los niños.'
    ],
    pregunta: {
      titulo: 'Antes de seguir',
      texto: 'Haz la cuenta: ¿cuántos adultos tienen contacto con tus jugadores en una semana normal? ¿A cuántos ha verificado el club?'
    }
  },

  tituloClave: 'Lo que exige la ley sobre los adultos del club',
  ideas: [
    {
      titulo: 'A quién hay que verificar',
      html: `<p>La Ley 1918 de 2018, modificada por la Ley 2375 de 2024, inhabilita para trabajar con niños a las personas condenadas por delitos sexuales contra menores. La Ley 2375 incluye expresamente a los <b>clubes deportivos</b> y al personal de atención directa en recreación y deporte.</p>
        <div class="cards">
          <div><h4>Con pago o sin pago</h4><p>La regla cubre relaciones remuneradas y no remuneradas: entrenadores, asistentes, preparadores, utileros, conductores y voluntarios.</p></div>
          <div><h4>También la junta</h4><p>Incluye a representantes legales y miembros de juntas directivas de entidades que atienden a niños.</p></div>
          <div><h4>Contacto directo</h4><p>El criterio es el trato directo con los jugadores, no el cargo. Quien vende en la cancha y no cuida a los niños no está obligado; si los cuida o los transporta, sí se verifica.</p></div>
        </div>
        <p class="tip">“Lo conocemos hace años” no es una verificación. La consulta protege a los jugadores y también al adulto, que queda libre de sospechas.</p>`
    },
    {
      titulo: 'Cómo y cada cuánto se consulta',
      html: `<ol class="ladder">
          <li><div><h4>Pide autorización por escrito</h4><p>La consulta se hace con la <b>autorización previa</b> de la persona (Ley 1918 de 2018, art. 4).</p></div></li>
          <li><div><h4>Consulta en la plataforma de la Policía Nacional</h4><p>La consulta de inhabilidades la hace la entidad, con el tipo y número de documento de la persona, la fecha de expedición del documento y los datos de la entidad, incluido el NIT. Si tu club no tiene NIT, pregunta en la liga o en la entidad de deportes del municipio cómo hacerla.</p></div></li>
          <li><div><h4>Antes de empezar y cada cuatro meses</h4><p>Se verifica antes de que la persona empiece y se actualiza <b>cada cuatro meses</b> mientras siga en el club (art. 4).</p></div></li>
          <li><div><h4>Guarda la constancia con reserva</h4><p>El resultado es reservado y solo sirve para decidir si la persona puede trabajar con los jugadores. Lo guarda el responsable de protección, no se comparte.</p></div></li>
        </ol>
        <p class="tip">No verificar o contratar a una persona inhabilitada se sanciona con multas de <b>50 a 500 salarios mínimos</b>, que impone el ICBF (Ley 2375 de 2024, art. 4). Si el club no tiene personería jurídica, la multa puede recaer sobre los directivos como personas (lección L2.1).</p>`
    },
    {
      titulo: 'El entrenador también tiene reglas propias',
      html: `<ul>
          <li>Para ejercer como entrenador deportivo hay que estar inscrito en el Registro de Entrenadores Deportivos del <b>Colegio Colombiano de Entrenamiento Deportivo (COCED)</b>, con tarjeta o registro provisional (Ley 2210 de 2022, art. 7). Quien entrena sin cumplir los requisitos ejerce ilegalmente la actividad (art. 10).</li>
          <li>La Ley 2521 de 2025 dio un año de transición para inscribirse. <b>Ese plazo terminó el 5 de agosto de 2026.</b> El club debe verificar que cada entrenador esté inscrito.</li>
          <li>La misma Ley 2521 es el código deontológico y ético del entrenador. No puede ejercer quien tenga sanciones penales o disciplinarias por delitos contra la libertad sexual (art. 7).</li>
          <li>Un abuso o maltrato a un deportista es <b>falta gravísima</b> y puede llevar a la cancelación de la tarjeta o del registro (art. 21).</li>
        </ul>
        <p>Cómo entrenar sin maltrato lo vemos en la lección L4.2.</p>`
    },
    {
      titulo: 'Lo que la consulta no muestra',
      html: `<p>El registro solo muestra <b>condenas</b>. No detecta a quien nunca ha sido denunciado. Por eso el club necesita además reglas de conducta para todos los adultos, que también le permiten actuar si alguien no las cumple:</p>
        <div class="cards">
          <div><h4>Dos adultos</h4><p>Ningún adulto se queda a solas con un jugador en un espacio cerrado.</p></div>
          <div><h4>Mensajes por los canales del equipo</h4><p>Nada de chats privados entre adultos y jugadores. Si hace falta escribirle a uno, con copia a su familia.</p></div>
          <div><h4>Transporte</h4><p>Solo con autorización escrita de la familia, con conductor verificado y nunca un solo niño con un adulto.</p></div>
          <div><h4>Vestuarios y viajes</h4><p>Reglas claras de supervisión y de alojamiento, acordadas antes de salir.</p></div>
          <div><h4>Fotos y redes</h4><p>Solo con la autorización de datos e imagen de la familia (lección L3.2).</p></div>
        </div>
        <p class="tip">La herramienta de esta lección te deja un compromiso de conducta para que lo firme cada adulto del club, y un modelo de autorización para la consulta.</p>`
    }
  ],

  herramienta: {
    tipo: 'adultos',
    titulo: 'Registro de adultos de tu club',
    intro: 'Escribe a cada adulto que tiene contacto con los jugadores, su rol, la fecha de la última consulta y, si es entrenador, si está inscrito en el COCED. La herramienta te dice quién está al día y te deja el compromiso de conducta y el modelo de autorización. No anotes aquí el resultado de la consulta: guárdalo con reserva.'
  },

  quiz: [
    {
      q: 'Don Álvaro ayuda en el club sin cobrar y lleva a los jugadores a los partidos. ¿Hay que consultarlo en el registro de inhabilidades?',
      o: [
        ['No, porque la ley es para empleados y contratistas.', 0, 'La Ley 2375 de 2024 aplica también a relaciones no remuneradas.'],
        ['Sí, con su autorización, antes de que siga teniendo contacto con los jugadores.', 1, 'Correcto. Es personal con contacto directo con niños en un club deportivo, con pago o sin pago.'],
        ['Solo si algún papá lo pide.', 0, 'La verificación es un deber del club, no algo que se hace solo cuando alguien lo pide.']
      ]
    },
    {
      q: 'El club consultó a sus entrenadores en enero, cuando empezaron. Estamos en julio. ¿Qué es correcto?',
      o: [
        ['Ya está: la consulta se hace una vez, al empezar.', 0, 'La ley pide actualizar la verificación periódicamente mientras dure la relación.'],
        ['Toca consultar de nuevo: la verificación se actualiza cada cuatro meses.', 1, 'Así es (Ley 1918 de 2018, art. 4). En julio ya pasaron más de cuatro meses desde enero.'],
        ['Se vuelve a consultar cuando renueven el reconocimiento deportivo, cada cinco años.', 0, 'El reconocimiento y la verificación de inhabilidades son obligaciones distintas, con plazos distintos.']
      ]
    },
    {
      q: 'Un entrenador nuevo dice que no quiere firmar la autorización para la consulta, porque “es una ofensa”. ¿Qué hace el club?',
      o: [
        ['Le explica que es una obligación legal para todos y que, sin la consulta, no puede trabajar con los jugadores.', 1, 'Correcto. Se aplica igual a todos, sin excepciones; eso evita que alguien lo tome como algo personal.'],
        ['Lo consulta igual, sin su autorización, para no generar conflicto.', 0, 'La consulta requiere autorización previa de la persona (Ley 1918 de 2018, art. 4).'],
        ['Lo deja trabajar y le pide la autorización más adelante.', 0, 'La verificación va antes de que empiece el contacto con los jugadores.']
      ]
    }
  ],

  reto: {
    titulo: 'Haz la lista completa',
    texto: 'No se puede verificar a quien no está en la lista.',
    tareas: [
      'Escribe en la herramienta a todos los adultos que tienen contacto con tus jugadores, incluidos los voluntarios.',
      'Usa el modelo de autorización de la herramienta y pídelo a quienes falten.',
      'Verifica que cada entrenador esté inscrito en el COCED y que todos los adultos firmen el compromiso de conducta.',
      'Acuerda con el responsable de protección del club las fechas de las próximas consultas.'
    ]
  }
};
