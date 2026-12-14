/** Bloque Legal · L9. Derechos de formación · Lección 2: Las pruebas de la formación: el expediente de cada jugador. */
export default {
  id: 'L9.2',
  lead: 'Un club puede formar a un jugador durante años y no cobrar nada porque no tiene cómo probarlo. La indemnización por formación depende de papeles que hay que guardar cada temporada. Aquí ves qué pruebas pide la norma y cómo organizarlas. Al final te llevas el expediente de formación de un jugador.',
  momentos: { situacion: 1, clave: 6, herramienta: 3, comprueba: 2 },

  situacion: {
    titulo: 'La reclamación perdida',
    nota: 'Caso ilustrativo, inspirado en una decisión real de la Cámara Nacional de Resolución de Disputas; los nombres son ficticios.',
    parrafos: [
      'Un club aficionado de Maicao reclamó la indemnización por formación de un jugador que había firmado como profesional. Tenía fotos, listas de asistencia y el testimonio del entrenador.',
      'La reclamación se negó: el club no pudo probar que el jugador hubiera estado inscrito en una competición oficial en esas temporadas.'
    ],
    pregunta: {
      titulo: '¿Qué le faltó al club?',
      texto: 'Piensa en qué documentos prueban que una temporada cuenta para la indemnización.'
    }
  },

  tituloClave: 'Cada temporada, sus papeles',
  ideas: [
    {
      titulo: 'Lo que hay que poder probar',
      html: `<ol class="ladder">
          <li><div><h4>Que el club existía y estaba al día</h4><p>Afiliación a la liga, inscripción en el Sistema Comet y reconocimiento deportivo vigente en cada temporada y al reclamar (Estatuto del Jugador, art. 34, num. 1.3).</p></div></li>
          <li><div><h4>Que el jugador estaba inscrito</h4><p>La inscripción del jugador con el club en una competición oficial, temporada por temporada (art. 34, num. 1.4). Las fotos, las listas de asistencia y los testimonios no la reemplazan.</p></div></li>
          <li><div><h4>Que el club puede recibir el pago</h4><p>Una cuenta bancaria a nombre del club (art. 35). Para eso el club necesita personería jurídica y NIT: el reconocimiento deportivo solo no basta para abrir una cuenta a su nombre (lecciones L2.1 y L7.1).</p></div></li>
        </ol>
        <p class="tip">La Cámara Nacional de Resolución de Disputas de la Federación ha negado indemnizaciones a clubes aficionados por no probar la inscripción en una competición oficial (por ejemplo, el laudo CNRD 012 de 2021, del 13 de agosto de 2021).</p>`
    },
    {
      titulo: 'Qué guardar de cada jugador',
      html: `<div class="cards">
          <div><h4>Inscripciones</h4><p>La constancia de inscripción en el Sistema Comet y las planillas oficiales de cada torneo de la liga.</p></div>
          <div><h4>Historial</h4><p>El pasaporte deportivo que expide la Federación, con los clubes en que ha estado el jugador (Estatuto del Jugador, art. 10).</p></div>
          <div><h4>Transferencias</h4><p>Las cartas de libertad y los acuerdos de transferencia, con la aceptación escrita del jugador (art. 11).</p></div>
          <div><h4>El club</h4><p>La resolución de reconocimiento deportivo de cada periodo y el certificado de afiliación a la liga.</p></div>
        </div>`
    },
    {
      titulo: 'Cuánto tiempo y con qué cuidado',
      html: `<ul>
          <li>Hay dos años para reclamar (art. 36), y la indemnización se puede causar hasta la temporada en que el jugador cumple 23. Como ejemplo, guarda el expediente por lo menos hasta dos años después de esa temporada.</li>
          <li>Son datos personales de un menor. Guárdalos con acceso restringido e incluye esta finalidad y este plazo en la política de datos y en la autorización, que también debe mencionar los servicios en la nube que usa el club (lecciones L6.1 y L6.2).</li>
          <li>Si un club profesional quiere pactar otro valor, el acuerdo debe ser escrito y registrarse ante la Federación (art. 34, num. 2). Revísalo con un abogado deportivo antes de firmar.</li>
        </ul>
        <p class="tip">Si tu club no tiene dónde guardar los papeles, empieza con una carpeta por jugador y una copia escaneada en la nube del club, nunca en el celular personal del entrenador.</p>`
    }
  ],

  herramienta: {
    tipo: 'checklist',
    titulo: 'Arma el expediente de formación',
    intro: 'Hazlo con uno de tus jugadores. Si un punto no aplica, por ejemplo porque es su primer club, márcalo como “Listo”.',
    tituloSalida: 'EXPEDIENTE DE FORMACIÓN DEL JUGADOR',
    campos: [
      { id: 'jugador', etiqueta: 'Jugador', placeholder: 'Nombre o iniciales' },
      { id: 'temporadas', etiqueta: 'Temporadas con el club', placeholder: 'Ej.: 2023 a 2026' },
      { id: 'custodio', etiqueta: 'Quién guarda el expediente', placeholder: 'Nombre y cargo' }
    ],
    requeridos: ['jugador', 'custodio'],
    grupos: [
      { nombre: 'El club', items: [
        { t: 'Resolución de reconocimiento deportivo vigente de cada periodo.', nota: 'Si venció, renuévala (lección L2.2): sin ella no se cobra.' },
        { t: 'Certificado de afiliación a la liga y de inscripción en el Sistema Comet.', nota: 'Pídelo a la liga.' },
        { t: 'Cuenta bancaria a nombre del club.', nota: 'La indemnización solo se consigna al club.' }
      ] },
      { nombre: 'El jugador', items: [
        { t: 'Constancia de inscripción en el Sistema Comet de cada temporada.', nota: 'Una por temporada.' },
        { t: 'Planillas oficiales de los torneos de la liga en que jugó.', nota: 'Prueban la competición oficial.' },
        { t: 'Pasaporte deportivo o historial de clubes expedido por la Federación.', nota: 'Estatuto del Jugador, art. 10.' },
        { t: 'Cartas de libertad o acuerdos de transferencia, si viene de otro club.', nota: 'Con la aceptación escrita del jugador.' }
      ] },
      { nombre: 'Custodia', items: [
        { t: 'El expediente tiene copia escaneada en la nube del club, con acceso restringido.', nota: 'Datos de un menor (lección L6.1).' },
        { t: 'La autorización de datos incluye la finalidad de reclamar derechos de formación.', nota: 'Lección L6.2.' }
      ] }
    ],
    veredicto: r => r.si === r.total ? 'El expediente está completo: el club puede probar la formación.' : 'Empieza por las inscripciones de cada temporada: sin ellas no se cuenta la formación.'
  },

  quiz: [
    {
      q: 'Un club tiene fotos, listas de asistencia y testimonios de cinco años de formación de un jugador, pero no las inscripciones en competiciones oficiales. ¿Qué es lo más probable?',
      o: [
        ['Que cobre los cinco años, porque los testimonios prueban la formación.', 0, 'La norma cuenta solo las temporadas inscrito en una competición oficial (art. 34, num. 1.4).'],
        ['Que no pueda cobrar esas temporadas, porque no prueba la inscripción en una competición oficial.', 1, 'Correcto. Así se han negado reclamaciones ante la Cámara Nacional de Resolución de Disputas.'],
        ['Que cobre la mitad, por equidad.', 0, 'La norma no prevé ese reparto.']
      ]
    },
    {
      q: 'El reconocimiento deportivo de un club estuvo vencido durante dos de las cinco temporadas en que formó a un jugador. ¿Qué pasa con esas temporadas?',
      o: [
        ['Cuentan igual, porque el jugador sí entrenó.', 0, 'El reconocimiento deportivo vigente es requisito durante el periodo de formación (art. 34, num. 1.3).'],
        ['Corren el riesgo de no contar, porque el club debía tener reconocimiento deportivo vigente durante ese periodo.', 1, 'Así es. Por eso conviene renovarlo a tiempo.'],
        ['Cuentan si la liga certifica que el club existía.', 0, 'La norma exige el reconocimiento deportivo vigente, no solo que el club existiera.']
      ]
    }
  ],

  reto: {
    titulo: 'Organiza los expedientes',
    texto: 'Lo que se guarda hoy es lo que se cobra mañana.',
    tareas: [
      'Arma el expediente de tus jugadores con más proyección.',
      'Pide a la liga las constancias de inscripción que te falten.',
      'Revisa cuándo vence el reconocimiento deportivo del club.'
    ]
  }
};
