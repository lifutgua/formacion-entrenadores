/** Bloque Legal · L1. El club dentro del fútbol colombiano · Lección 2: Qué tipo de club ser: club de hecho o club legal. */
export default {
  id: 'L1.2',
  lead: 'Muchos clubes funcionan años sin papeles, hasta el día en que los necesitan. Aquí ves qué pierde un club mientras no se legalice, qué figura le sirve al tuyo y en qué orden se hacen las cosas. Al final te llevas el diagnóstico legal de tu club.',
  momentos: { situacion: 1, clave: 6, herramienta: 3, comprueba: 2 },

  situacion: {
    titulo: 'El torneo al que no pudieron entrar',
    nota: 'Caso ilustrativo; los nombres son ficticios.',
    parrafos: [
      'Yeison entrena desde hace cinco años una escuela con 25 jugadores en Uribia. Tienen uniformes, un nombre conocido en el barrio y buenos resultados en torneos de integración.',
      'Este año su sub-13 tiene nivel para el torneo de la liga. Cuando va a inscribirse le preguntan por el reconocimiento deportivo del club. No lo tiene. Su categoría se queda por fuera, y los papás preguntan por qué otros clubes sí pudieron.'
    ],
    pregunta: {
      titulo: 'Antes de seguir',
      texto: '¿Tu club tiene reconocimiento deportivo? Si no lo sabes, esa ya es una respuesta: probablemente funciona como club de hecho.'
    }
  },

  tituloClave: 'De club de hecho a club legal',
  ideas: [
    {
      titulo: 'Club de hecho: funciona, pero no existe para el sistema',
      html: `<p>Un <b>club de hecho</b> es un grupo que entrena y juega, pero sin reconocimiento deportivo. Mientras siga así:</p>
        <ul>
          <li>No puede afiliarse a la liga ni jugar sus torneos oficiales (capítulo L4).</li>
          <li>No accede a los beneficios que exigen reconocimiento vigente (Resolución 410 de 2026 del Ministerio del Deporte, art. 32).</li>
          <li>No puede recibir recursos públicos.</li>
          <li>No tiene órganos ni reglas escritas: las decisiones dependen de quien lo dirige, y cualquier conflicto con una familia se resuelve “de palabra”.</li>
          <li>Le cuesta probar la formación de sus jugadores si un día uno llega al profesionalismo (capítulo L5).</li>
        </ul>
        <p class="tip">El reconocimiento hace que el club exista en el sistema deportivo, pero <b>no lo convierte en una persona jurídica</b>. La personería jurídica es la que lo separa como entidad con patrimonio propio (lección L2.3). Sin ella, ante una deuda o una demanda responden los directivos y asociados.</p>`
    },
    {
      titulo: 'Tres figuras posibles',
      html: `<div class="cards">
          <div><h4>Club deportivo</h4><p>Para un solo deporte. Necesita <b>mínimo 10 deportistas inscritos</b>, u 8 si es un club de personas con discapacidad. En los deportes de conjunto, como el fútbol, hay que tener en cuenta además lo que reglamente la Federación (art. 3). Es la figura de la mayoría de clubes de fútbol.</p></div>
          <div><h4>Club promotor</h4><p>Fomenta varios deportes cuando en el municipio no hay deportistas suficientes para un club deportivo, y puede inscribir cualquier número plural de deportistas. Su creación la promueve la entidad de deportes del municipio, y no puede haber más de un club promotor del mismo deporte en un municipio (art. 3). Pregunta en la alcaldía si ya existe uno.</p></div>
          <div><h4>Club de una entidad no deportiva</h4><p>Un colegio, una caja de compensación, una junta de acción comunal o una empresa pueden tener su club sin cambiar su propia estructura (Decreto Ley 1228 de 1995, art. 2). La norma les pide documentos distintos, como la personería de la entidad, su certificado de existencia o el nombramiento del rector (arts. 28 y 34).</p></div>
        </div>
        <p class="tip">La norma que rige hoy los clubes es la <b>Resolución 410 de 2026</b> del Ministerio del Deporte, que reemplazó a la 1286 de 2024. Si tu club tiene un modelo de estatutos o una guía que cita la norma anterior, revísalo con la nueva (capítulo L3).</p>
        <p class="tip">¿Tu escuela funciona dentro de un colegio o con la junta de acción comunal? Pregunta si te sirve la tercera figura: el trámite es distinto. Con una junta de acción comunal, la plata del club se maneja dentro de la contabilidad de la junta y su asamblea debe aprobar el club. Un colegio oficial no tiene personería propia, por eso se pide el nombramiento del rector; su consejo directivo debe aprobarlo y la plata tiene reglas más estrictas.</p>
        <p class="tip">Los 10 deportistas son el mínimo para constituir el club. Para competir, cada torneo pide además un número mínimo de jugadores inscritos por categoría (lección L4.3).</p>`
    },
    {
      titulo: 'El camino, en orden',
      html: `<ol class="ladder">
          <li><div><h4>Reunir a los deportistas y fundar el club</h4><p>Asamblea de constitución, acta y primeros afiliados. Si el jugador es menor de edad, la solicitud de afiliación la presenta su papá, mamá o representante legal (art. 8). Lección L2.1.</p></div></li>
          <li><div><h4>Aprobar los estatutos y elegir los órganos</h4><p>Las reglas del club y quién lo dirige. Capítulo L3.</p></div></li>
          <li><div><h4>Pedir el reconocimiento deportivo</h4><p>Lo otorga el alcalde por medio de la entidad de deportes del municipio. Lección L2.2.</p></div></li>
          <li><div><h4>Afiliarse a la liga</h4><p>Con el reconocimiento vigente, el club pide su afiliación y después afilia e inscribe a sus jugadores. Capítulo L4.</p></div></li>
          <li><div><h4>Personería jurídica, cuando el club empiece a manejar plata o a firmar contratos</h4><p>Es obligatoria para recibir recursos públicos (art. 37). Además, en la práctica la necesitas para abrir una cuenta bancaria a nombre del club, firmar contratos con patrocinadores y separar el patrimonio del club del de sus directivos. Lección L2.3.</p></div></li>
        </ol>
        <p class="tip">El listado de deportistas tiene datos personales de menores. Pide a las familias autorización por escrito para tratarlos (Ley 1581 de 2012): la firma el representante legal, después de escuchar la opinión del jugador según su madurez (Decreto 1377 de 2013, art. 12). Guárdalo con acceso restringido (lección L4.2).</p>`
    }
  ],

  herramienta: {
    tipo: 'checklist',
    titulo: 'Diagnóstico legal de tu club',
    intro: 'Responde con honestidad cómo está tu club hoy. Al final sabrás si funciona como club de hecho, si va en camino o si ya está legalizado, y qué lección te toca primero.',
    tituloSalida: 'DIAGNÓSTICO LEGAL DEL CLUB',
    campos: [
      { id: 'figura', etiqueta: 'Figura que le sirve al club', placeholder: 'Club deportivo, club promotor o club de una entidad no deportiva' }
    ],
    requeridos: ['figura'],
    grupos: [
      { nombre: 'Fundación del club', items: [
        { t: 'Tenemos al menos 10 deportistas que quieren afiliarse (o el número que pida la figura elegida).', nota: 'Haz la lista de jugadores con nombre completo y documento, y guárdala con acceso restringido (lección L2.1).' },
        { t: 'Los papás o representantes de los jugadores menores firmaron la solicitud de afiliación.', nota: 'Prepara un formato de afiliación para que lo firmen las familias (lección L2.1).' },
        { t: 'Tenemos acta de constitución firmada.', nota: 'Convoca la asamblea de constitución (lección L2.1).' }
      ] },
      { nombre: 'Estatutos y órganos', items: [
        { t: 'Tenemos estatutos aprobados por la asamblea.', nota: 'Redáctalos con la lista de la lección L3.1.' },
        { t: 'Hay un presidente o una junta elegida por la asamblea.', nota: 'Elígelos en la asamblea y déjalo en el acta (lección L3.2).' },
        { t: 'Hay comisión disciplinaria de 3 miembros.', nota: 'Dos los elige la asamblea y uno la administración (lección L3.2).' },
        { t: 'Los directivos tienen certificado de capacitación en administración deportiva (mínimo 40 horas).', nota: 'Inscríbanse en un curso antes de la elección (lección L2.2).' }
      ] },
      { nombre: 'Reconocimiento y liga', items: [
        { t: 'El club tiene reconocimiento deportivo vigente.', nota: 'Sigue el paso a paso de la lección L2.2.' },
        { t: 'El club está afiliado a la liga.', nota: 'Primero el reconocimiento; después la afiliación (lección L4.1).' },
        { t: 'Los jugadores están afiliados al club e inscritos en los torneos.', nota: 'Lecciones L4.2 y L4.3.' }
      ] },
      { nombre: 'Protección de los jugadores', items: [
        { t: 'Las familias firmaron la autorización para el tratamiento de los datos de los jugadores.', nota: 'Pídela al afiliar a cada jugador (lección L4.2).' },
        { t: 'Consultamos el registro de inhabilidades de todos los adultos que trabajan con los jugadores.', nota: 'Entrenadores, asistentes, transportadores y voluntarios (lección L3.2).' },
        { t: 'Tenemos una ruta de protección escrita, con responsable.', nota: 'Inducción I3.' }
      ] }
    ],
    veredicto: r => r.si === r.total ? 'RESULTADO: club legalizado y que protege a sus jugadores. Mantén vigente el reconocimiento y al día la afiliación.'
      : r.si + r.tramite >= r.total / 2 ? 'RESULTADO: club en camino. Termina lo pendiente en el orden de la lista.'
      : 'RESULTADO: club de hecho. Empieza por los deportistas y el acta de constitución (lección L2.1).'
  },

  quiz: [
    {
      q: 'La escuela de Yeison tiene 25 jugadores de fútbol, todos menores de edad. ¿Cuál es la figura más adecuada?',
      o: [
        ['Club promotor, porque trabaja con niños y jóvenes.', 0, 'El club promotor es para fomentar varios deportes, y lo promueve la entidad de deportes del municipio. La edad no define la figura.'],
        ['Club deportivo, porque es un solo deporte y supera los 10 deportistas.', 1, 'Correcto. Es la figura de la mayoría de clubes de fútbol.'],
        ['Ninguna: los menores de edad no pueden afiliarse a un club.', 0, 'Sí pueden. La solicitud de afiliación la presenta su representante legal.']
      ]
    },
    {
      q: 'Un directivo dice: “Primero saquemos la personería jurídica en la Gobernación y después vemos lo del reconocimiento”. ¿Qué le respondes?',
      o: [
        ['Tiene razón: sin personería no se puede pedir el reconocimiento.', 0, 'Un club municipal no está obligado a tener personería para obtener el reconocimiento deportivo.'],
        ['Tiene razón: la personería es lo que habilita para jugar en la liga.', 0, 'Para competir se necesita reconocimiento y afiliación a la liga, no personería.'],
        ['El orden es otro: primero el reconocimiento. La personería es obligatoria para recibir recursos públicos, y conviene cuando el club empieza a manejar plata o a firmar contratos.', 1, 'Así es. Lo que el club necesita primero es el reconocimiento deportivo (Resolución 410 de 2026, arts. 28 y 37).']
      ]
    },
    {
      q: 'Una escuela de fútbol funciona dentro de un colegio. ¿Qué es cierto?',
      o: [
        ['Puede ser el club del colegio sin que el colegio cambie su estructura, con los documentos que la norma pide a las entidades no deportivas.', 1, 'Correcto. Es la figura de club de una entidad no deportiva (Decreto Ley 1228 de 1995, art. 2).'],
        ['Tiene que separarse del colegio y crear un club independiente.', 0, 'Puede hacerlo, pero no es obligatorio: la norma permite que el colegio tenga su propio club.'],
        ['No necesita reconocimiento deportivo, porque el colegio ya tiene licencia de funcionamiento.', 0, 'Igual necesita reconocimiento deportivo. Lo que cambia son los documentos que presenta.']
      ]
    }
  ],

  reto: {
    titulo: 'Habla con tu junta',
    texto: 'El diagnóstico solo sirve si lo conoce quien puede actuar.',
    tareas: [
      'Llena el diagnóstico con la información real de tu club.',
      'Compártelo con el presidente o la junta del club.',
      'Acuerden quién se encarga del primer punto pendiente y para qué fecha. Repitan el diagnóstico al inicio de cada temporada y llévenlo a la asamblea.'
    ]
  }
};
