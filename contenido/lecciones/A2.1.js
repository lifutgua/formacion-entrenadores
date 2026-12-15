/** Bloque Administrativo · A2. Gestión diaria · Lección 1: Planea tu temporada en un calendario. */
export default {
  id: 'A2.1',
  lead: 'Un club que vive semana a semana se entera tarde de las inscripciones, choca los partidos con los exámenes del colegio y llega a diciembre con los jugadores agotados. Aquí pones la temporada completa en un calendario de una página, antes de que empiece, y la compartes con entrenadores y familias.',
  momentos: { situacion: 1, clave: 6, herramienta: 4, comprueba: 2 },

  situacion: {
    titulo: 'La final en semana de exámenes',
    nota: 'Caso ilustrativo; los nombres son ficticios.',
    parrafos: [
      'Un club de Maicao clasificó a la final departamental sub-15. La final cayó en la semana de exámenes finales del colegio, y siete familias no dejaron ir a sus hijos.',
      'Además, el club se enteró de que las inscripciones para el torneo del segundo semestre habían cerrado una semana antes. Nadie había anotado la fecha.'
    ],
    pregunta: {
      titulo: '¿Qué fechas debió conocer el club desde enero?',
      texto: 'Piensa en el calendario de la liga, el del colegio y el de las familias.'
    }
  },

  tituloClave: 'La temporada en una página',
  ideas: [
    {
      titulo: 'Las fechas que entran primero',
      html: `<ol class="ladder">
          <li><div><h4>Lo que no depende del club</h4><p>El calendario de la liga y de los torneos (inscripciones, fechas, finales), el calendario escolar (vacaciones, exámenes, semana de receso) y los festivos. Pide el calendario a la liga y al colegio en enero.</p></div></li>
          <li><div><h4>Lo que el club debe cumplir</h4><p>Los vencimientos del mapa de funciones: consultas de inhabilidades, póliza, reconocimiento, afiliaciones (lección A1.2).</p></div></li>
          <li><div><h4>Lo que el club decide</h4><p>Pretemporada, evaluaciones de los jugadores, reuniones con las familias, festivales internos, actividades para recoger fondos y el descanso.</p></div></li>
        </ol>`
    },
    {
      titulo: 'Fases de la temporada',
      html: `<div class="cards">
          <div><h4>Pretemporada</h4><p>Inscripciones, carpetas al día, evaluación inicial y reunión con las familias. De 3 a 6 semanas, como ejemplo.</p></div>
          <div><h4>Competencia</h4><p>Torneos, con partidos que no choquen con exámenes. Deja semanas sin partido para recuperar.</p></div>
          <div><h4>Cierre</h4><p>Evaluación final, informe a las familias (capítulo A7), rendición de cuentas (capítulo A4) y celebración.</p></div>
          <div><h4>Descanso</h4><p>Unas semanas sin entrenamientos formales. Los jugadores en formación necesitan pausas, no doce meses seguidos de competencia.</p></div>
        </div>
        <p class="tip">Si tu club no juega torneos oficiales, organiza festivales con clubes vecinos: también se planean en el calendario.</p>`
    },
    {
      titulo: 'Que el calendario se use',
      html: `<ul>
          <li>Revísalo con los entrenadores antes de publicarlo: cada uno sabe qué fechas le complican.</li>
          <li>Compártelo con las familias en la primera reunión y en el grupo de familias, en una imagen o un PDF de una página.</li>
          <li>Cuando cambie una fecha, avisa por el mismo canal y con la mayor anticipación posible.</li>
          <li>Ten a mano el plan para la lluvia y el calor: a qué horas no se entrena y quién avisa si se cancela.</li>
        </ul>`
    }
  ],

  herramienta: {
    tipo: 'temporada',
    titulo: 'Arma el calendario de la temporada',
    intro: 'Escribe un evento por línea, con la fecha al inicio. La herramienta los ordena por mes, agrega los festivos y te avisa qué te falta planear.'
  },

  quiz: [
    {
      q: 'La liga publica que la final sub-13 será el 25 de noviembre, en plena semana de exámenes del colegio de la mayoría de tus jugadores. ¿Qué haces primero?',
      o: [
        ['Nada: el fútbol también es importante y las familias deben entenderlo.', 0, 'Pones a las familias a escoger entre el colegio y el club, y muchas escogerán el colegio.'],
        ['Avisar a las familias apenas lo sabes, hablar con el colegio y preguntar a la liga si hay margen para mover la fecha.', 1, 'Correcto: con anticipación hay opciones. Si la fecha no se mueve, las familias deciden con tiempo.'],
        ['Inscribir solo a los jugadores que no tienen exámenes, sin decir nada.', 0, 'Es una decisión que afecta a todos y debe hablarse con las familias.']
      ]
    },
    {
      q: '¿Cuál de estos calendarios está mejor planeado para una categoría sub-11?',
      o: [
        ['Partidos todos los fines de semana de febrero a diciembre, sin pausas.', 0, 'Sin pausas, los jugadores se cansan y se aburren, y aumentan las lesiones.'],
        ['Pretemporada en febrero, torneo con semanas de descanso, cierre con informe a familias y vacaciones en diciembre y enero.', 1, 'Así es: tiene fases, descanso y momentos con las familias.'],
        ['Entrenar solo cuando haya torneo.', 0, 'La formación necesita continuidad: el torneo es una parte, no todo.']
      ]
    }
  ],

  reto: {
    titulo: 'La temporada antes de empezar',
    texto: 'Un calendario que se hace en enero ahorra muchas carreras en el año.',
    tareas: [
      'Pide el calendario de la liga y el escolar.',
      'Arma el calendario y revísalo con los entrenadores.',
      'Compártelo con las familias en una página.'
    ]
  }
};
