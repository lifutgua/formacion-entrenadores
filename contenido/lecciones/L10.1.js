/** Bloque Legal · L10. Disciplina deportiva · Lección 1: La justicia deportiva: quién sanciona y cómo. */
export default {
  id: 'L10.1',
  lead: 'Una tarjeta, una expulsión, un partido perdido por mesa: todo eso lo decide la justicia deportiva, que tiene sus propias normas, órganos y plazos. Aquí ves quién sanciona en el fútbol aficionado, qué sanciones son las más comunes y qué responsabilidad tiene el club. Al final te llevas el mapa disciplinario de tu club.',
  momentos: { situacion: 1, clave: 7, herramienta: 3, comprueba: 2 },

  situacion: {
    titulo: 'La tercera amarilla',
    nota: 'Caso ilustrativo; los nombres son ficticios.',
    parrafos: [
      'En el torneo de la liga, Dairo, el mejor jugador de la sub-15 de un club de Villanueva, vio su tercera amarilla del campeonato el sábado. El martes siguiente el entrenador lo alineó en el partido aplazado: “Nadie nos ha notificado nada”.',
      'Ese mismo partido, varios papás del club insultaron al árbitro desde la tribuna, y uno lanzó una botella a la cancha.'
    ],
    pregunta: {
      titulo: '¿Qué consecuencias puede tener cada hecho para el club?',
      texto: 'Piensa en la suspensión automática y en quién responde por los espectadores.'
    }
  },

  tituloClave: 'Reglas, órganos y plazos',
  ideas: [
    {
      titulo: 'Las normas que aplican',
      html: `<ul>
          <li><b>Ley 49 de 1993:</b> el régimen disciplinario del deporte. Nadie puede ser sancionado por un hecho que no esté definido antes como falta (art. 5), y todo proceso debe respetar el derecho de defensa (art. 6).</li>
          <li><b>Código Disciplinario Único de la Federación Colombiana de Fútbol</b> (versión publicada el 14 de enero de 2026): aplica a las ligas, a la División Aficionada (Difútbol), a los clubes aficionados, a sus jugadores, oficiales y espectadores (arts. 8, 9 y 11).</li>
          <li><b>El reglamento de cada torneo:</b> puede fijar plazos, depósitos y reglas propias. Pídelo a la liga y léelo antes del torneo.</li>
        </ul>
        <p class="tip">Los organismos deportivos que sancionan están obligados a respetar el debido proceso. La Corte Constitucional ha dejado sin efecto sanciones impuestas sin seguir las reglas o por un órgano sin competencia (Sentencias T-143 de 2016 y T-525 de 2025).</p>`
    },
    {
      titulo: 'Quién decide',
      html: `<div class="cards">
          <div><h4>En el partido</h4><p>El árbitro. Su informe se presume veraz, pero se puede probar lo contrario (Código Disciplinario Único, art. 159).</p></div>
          <div><h4>En el campeonato</h4><p>El Comité Disciplinario del Campeonato, en primera instancia, y el Comité Disciplinario de Apelación, en segunda (arts. 141 y 143).</p></div>
          <div><h4>Dentro del club</h4><p>La comisión disciplinaria del club, para las faltas de sus directivos, deportistas y afiliados; su decisión se apela ante la de la liga (art. 183; Ley 49 de 1993, art. 8). La Ley 845 de 2003 (art. 41) les dio el nombre de comisiones disciplinarias.</p></div>
          <div><h4>El entrenador</h4><p>Las faltas éticas del entrenador las juzga el Tribunal Nacional de Ética en Entrenamiento Deportivo (Ley 2521 de 2025, arts. 8 a 10).</p></div>
        </div>`
    },
    {
      titulo: 'Las sanciones más comunes en el fútbol aficionado',
      html: `<ul>
          <li><b>Tres amarillas o una expulsión</b> en el campeonato de la liga o de Difútbol: la fecha de suspensión es <b>automática</b>. El jugador no juega el siguiente partido, aunque no haya llegado ninguna notificación (arts. 21, lit. e; 58, num. 4, y 60). Las demás suspensiones que impone el comité se cumplen desde las 24 horas siguientes a la notificación, que puede ser la publicación del boletín (art. 21, lit. e).</li>
          <li><b>Alinear a un jugador suspendido, no inscrito o suplantado:</b> el club pierde el partido 0-3 y el jugador recibe el doble de la sanción (arts. 21 y 83). La falsificación de documentos o la suplantación se sanciona con 2 a 5 años (art. 94).</li>
          <li><b>Agresión al árbitro:</b> de 12 a 24 meses de suspensión si hay vías de hecho (art. 64). El cuerpo técnico recibe las mismas sanciones que los jugadores (art. 75).</li>
          <li><b>Espectadores:</b> el club responde por la conducta impropia de sus seguidores, incluidos los padres (art. 84).</li>
        </ul>
        <p class="tip">En los partidos y campeonatos aficionados no hay multas para los jugadores (art. 19, lit. h). Pero el club sí puede recibirlas, reducidas a la mitad, y perder puntos o partidos.</p>`
    }
  ],

  herramienta: {
    tipo: 'checklist',
    titulo: 'Arma el mapa disciplinario del club',
    intro: 'Marca qué tiene tu club. Si no tiene algo, apúntalo como pendiente: es la lista de tareas para la junta.',
    tituloSalida: 'MAPA DISCIPLINARIO DEL CLUB',
    campos: [
      { id: 'delegado', etiqueta: 'Quién revisa los boletines y lleva el control de tarjetas', placeholder: 'Nombre y cargo' },
      { id: 'torneo', etiqueta: 'Torneo principal del club', placeholder: 'Ej.: Torneo de la liga sub-15' },
      { id: 'pendientes', etiqueta: 'Jugadores con suspensión pendiente y partidos que les faltan', placeholder: 'Ej.: J. P., 1 partido; M. R., 2 partidos' }
    ],
    requeridos: ['delegado'],
    grupos: [
      { nombre: 'Normas', items: [
        { t: 'Tenemos el reglamento del torneo y lo leímos antes de empezar.', nota: 'Pídelo a la liga.' },
        { t: 'Conocemos el Código Disciplinario Único de la Federación vigente.', nota: 'Versión de enero de 2026.' },
        { t: 'El club tiene su propio código o reglamento disciplinario.', nota: 'Ley 49 de 1993, art. 9; lección L10.3.' }
      ] },
      { nombre: 'Órganos', items: [
        { t: 'El club tiene comisión disciplinaria conformada según sus estatutos.', nota: 'Código Disciplinario Único, arts. 182 a 184.' },
        { t: 'Sabemos cuál es el comité disciplinario del campeonato y cómo se comunica.', nota: 'Correo, boletín o página.' }
      ] },
      { nombre: 'Control', items: [
        { t: 'Llevamos el registro de tarjetas y suspensiones de cada jugador.', nota: 'Tres amarillas: suspensión automática.' },
        { t: 'Revisamos el boletín después de cada fecha, antes del siguiente partido.', nota: 'La publicación es la notificación de las demás sanciones.' },
        { t: 'Antes de cada partido verificamos que nadie esté suspendido ni sin inscribir.', nota: 'Si no, se pierde 0-3.' }
      ] },
      { nombre: 'Tribuna', items: [
        { t: 'Las familias conocen las reglas de comportamiento y saben que el club responde por ellas.', nota: 'Art. 84.' }
      ] }
    ],
    veredicto: r => r.si === r.total ? 'El club sabe quién sanciona, cómo y cuándo.' : 'Empieza por el registro de tarjetas: es lo que más partidos hace perder.'
  },

  quiz: [
    {
      q: 'Un jugador vio su tercera amarilla del campeonato de la liga el sábado. El martes es el siguiente partido y el club no ha recibido ninguna notificación, así que el entrenador lo alinea. ¿Qué pasa?',
      o: [
        ['Nada, porque el club no recibió ninguna notificación.', 0, 'La fecha de suspensión por tres amarillas es automática: no necesita notificación (arts. 21, lit. e, y 58, num. 4).'],
        ['El club puede perder el partido 0-3 y el jugador recibir el doble de la sanción.', 1, 'Correcto (arts. 21, lit. j, y 83). Por eso el club debe llevar su propio registro de tarjetas.'],
        ['El jugador recibe una multa, pero el resultado se mantiene.', 0, 'En el fútbol aficionado no hay multas a jugadores (art. 19), y alinear a un suspendido hace perder el partido.']
      ]
    },
    {
      q: 'Un papá del club lanza una botella a la cancha. ¿Quién responde ante la justicia deportiva?',
      o: [
        ['Nadie, porque el papá no está inscrito en el torneo.', 0, 'Los espectadores están sujetos al Código Disciplinario Único (art. 9).'],
        ['El club, por la conducta impropia de sus seguidores, según su grado de culpa.', 1, 'Así es (art. 84). Además, el papá puede responder ante la Policía por lanzar objetos que puedan causar daño (Ley 1801 de 2016, art. 27, num. 2).'],
        ['Solo el entrenador, porque es el responsable del equipo.', 0, 'La norma pone la responsabilidad en el club.']
      ]
    },
    {
      q: 'Una entrenadora es sancionada por la junta directiva de una liga, sin pliego de cargos ni oportunidad de defenderse. ¿Qué puede hacer?',
      o: [
        ['Nada: las decisiones deportivas no se discuten fuera del deporte.', 0, 'La Corte ha protegido el debido proceso frente a sanciones deportivas (T-143 de 2016).'],
        ['Usar los recursos deportivos y, si se le violó el debido proceso, la tutela.', 1, 'Correcto. La tutela es subsidiaria: primero se agotan los recursos deportivos, salvo que haya un perjuicio irremediable.'],
        ['Demandar a la liga por daños antes de agotar los recursos.', 0, 'Primero van los recursos deportivos; la tutela protege el debido proceso.']
      ]
    }
  ],

  reto: {
    titulo: 'Pon orden en lo disciplinario',
    texto: 'Un partido perdido por mesa duele más que uno perdido en la cancha.',
    tareas: [
      'Consigue el reglamento del torneo y el Código Disciplinario Único vigente.',
      'Arma el registro de tarjetas de tus jugadores.',
      'Explica a las familias que el club responde por su comportamiento en la tribuna.'
    ]
  }
};
