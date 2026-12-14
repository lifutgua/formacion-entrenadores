/** Bloque Legal · L2. Constitución y legalización del club · Lección 1: Club de hecho o club legal: por qué legalizarse. */
export default {
  id: 'L2.1',
  lead: 'Muchos clubes funcionan años sin papeles, hasta el día en que los necesitan. Aquí ves qué figura le sirve a tu club y qué pierde mientras no se legalice. Al final te llevas el diagnóstico legal de tu club.',
  momentos: { situacion: 1, clave: 5, herramienta: 2, comprueba: 2 },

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

  tituloClave: 'Qué es legalizarse y qué figura te sirve',
  ideas: [
    {
      titulo: 'Club de hecho: funciona, pero no existe para el sistema',
      html: `<p>Un <b>club de hecho</b> es un grupo que entrena y juega, pero sin reconocimiento deportivo. Mientras siga así:</p>
        <ul>
          <li>No puede afiliarse a la liga ni jugar sus torneos oficiales.</li>
          <li>No accede a los beneficios que exigen reconocimiento vigente (Resolución 1286 de 2024, art. 16).</li>
          <li>No puede recibir recursos públicos.</li>
          <li>No tiene órganos ni reglas escritas: las decisiones dependen de quien lo dirige, y cualquier conflicto con una familia se resuelve “de palabra”.</li>
        </ul>
        <p class="tip">El reconocimiento hace que el club exista en el sistema deportivo, pero <b>no lo convierte en una persona jurídica</b>. La personería jurídica es la que lo separa como entidad con patrimonio propio. Sin ella, ante una deuda o una demanda por una lesión responden los directivos y asociados. Para cubrir accidentes y responsabilidad civil, considera además una póliza (capítulo L5).</p>`
    },
    {
      titulo: 'Tres figuras posibles',
      html: `<div class="cards">
          <div><h4>Club deportivo</h4><p>Para un solo deporte. Necesita <b>mínimo 10 deportistas inscritos</b>, u 8 si es un club de personas con discapacidad (Resolución 1286 de 2024, art. 3). Es la figura de la mayoría de clubes de fútbol.</p></div>
          <div><h4>Club promotor</h4><p>Fomenta varios deportes y puede inscribir cualquier número plural de deportistas. Lo promueve la entidad de deportes del municipio. Hay un límite: en los municipios de categorías tercera a sexta, máximo uno por municipio; en los de categoría especial, primera y segunda, uno por comuna y uno por corregimiento (art. 3). Pregunta en la alcaldía si ya existe uno.</p></div>
          <div><h4>Club de una entidad no deportiva</h4><p>Un colegio, una caja de compensación, una junta de acción comunal o una empresa pueden tener su club sin cambiar su propia estructura (Decreto Ley 1228 de 1995, art. 2). La Resolución 1286 de 2024 les pide documentos distintos, como el certificado de existencia de la entidad o el nombramiento del rector (arts. 12 y 18).</p></div>
        </div>
        <p class="tip">¿Tu escuela funciona dentro de un colegio o con la junta de acción comunal? Pregunta si te sirve la tercera figura: usa la personería de esa entidad y el trámite es distinto.</p>`
    },
    {
      titulo: 'Reconocimiento deportivo no es lo mismo que personería jurídica',
      html: `<p>Para funcionar como club deportivo en el municipio se necesita (Resolución 1286 de 2024, art. 12):</p>
        <ol class="ladder">
          <li><div><h4>Acta de constitución</h4><p>Con los fundadores, los estatutos aprobados y los órganos elegidos.</p></div></li>
          <li><div><h4>Listado de deportistas y su aceptación expresa</h4><p>Si el jugador es menor de edad, la solicitud de afiliación la presenta su papá, mamá o representante legal (art. 6). Ese listado tiene datos personales de menores: pide a las familias autorización por escrito para tratarlos (Ley 1581 de 2012) y guárdalo con cuidado.</p></div></li>
          <li><div><h4>Declaración antidopaje y estatutos</h4><p>Los estatutos los vemos en la lección L2.3.</p></div></li>
          <li><div><h4>Reconocimiento deportivo</h4><p>Lo otorga el alcalde a través de la entidad de deportes del municipio. El paso a paso está en la lección L2.2.</p></div></li>
        </ol>
        <p>La <b>personería jurídica</b> no está en esa lista: solo se necesita para recibir recursos públicos (art. 23).</p>`
    }
  ],

  herramienta: {
    tipo: 'checklist',
    titulo: 'Diagnóstico legal de tu club',
    intro: 'Responde con honestidad cómo está tu club hoy. Al final sabrás si funciona como club de hecho, si va en camino o si ya está legalizado.',
    tituloSalida: 'DIAGNÓSTICO LEGAL DEL CLUB',
    campos: [
      { id: 'figura', etiqueta: 'Figura que le sirve al club', placeholder: 'Club deportivo, club promotor o club de una entidad no deportiva' }
    ],
    requeridos: ['figura'],
    grupos: [
      { nombre: 'Lo básico para existir', items: [
        { t: 'Tenemos al menos 10 deportistas que quieren afiliarse (o el número que pida la figura elegida).', nota: 'Haz la lista de jugadores con nombre completo y documento.' },
        { t: 'Los papás o representantes de los jugadores menores firmaron la solicitud de afiliación.', nota: 'Prepara un formato de afiliación para que lo firmen las familias.' },
        { t: 'Tenemos acta de constitución firmada por los fundadores.', nota: 'Convoca la asamblea de constitución (lección L2.3).' },
        { t: 'Tenemos estatutos aprobados por la asamblea.', nota: 'Redáctalos con la lista de la lección L2.3.' }
      ] },
      { nombre: 'Órganos del club', items: [
        { t: 'Hay un presidente o una junta elegida por la asamblea.', nota: 'Elígelos en la asamblea y déjalo en el acta.' },
        { t: 'Hay comisión disciplinaria de 3 miembros.', nota: 'Dos los elige la asamblea y uno la administración.' },
        { t: 'Los directivos tienen certificado vigente de capacitación en administración deportiva (mínimo 40 horas).', nota: 'Inscríbanse en un curso antes de la elección (lección L2.2).' }
      ] },
      { nombre: 'Protección de los jugadores', items: [
        { t: 'Consultamos el registro de inhabilidades por delitos sexuales contra menores de todos los adultos que trabajan con los jugadores.', nota: 'Entrenadores, asistentes, utileros, transportadores y voluntarios (lección L2.3).' },
        { t: 'Las familias firmaron autorización para el uso de datos e imagen de los jugadores.', nota: 'Prepara un formato sencillo; lo profundizamos en el capítulo L6.' }
      ] },
      { nombre: 'Reconocimiento y competencia', items: [
        { t: 'El club tiene reconocimiento deportivo vigente.', nota: 'Sigue el paso a paso de la lección L2.2.' },
        { t: 'El club está afiliado a la liga.', nota: 'Primero el reconocimiento; después la afiliación a la liga.' }
      ] }
    ],
    veredicto: r => r.si === r.total ? 'RESULTADO: club legalizado. Mantén vigente el reconocimiento y al día la afiliación.'
      : r.si + r.tramite >= r.total / 2 ? 'RESULTADO: club en camino. Termina lo pendiente en el orden de la lista.'
      : 'RESULTADO: club de hecho. Empieza por los deportistas y el acta de constitución.'
  },

  quiz: [
    {
      q: 'La escuela de Yeison tiene 25 jugadores de fútbol, todos menores de edad. ¿Cuál es la figura más adecuada?',
      o: [
        ['Club promotor, porque trabaja con niños y jóvenes.', 0, 'El club promotor es para fomentar varios deportes cuando no hay deportistas suficientes. La edad no define la figura.'],
        ['Club deportivo, porque es un solo deporte y supera los 10 deportistas.', 1, 'Correcto. Es la figura de la mayoría de clubes de fútbol.'],
        ['Ninguna: los menores de edad no pueden afiliarse a un club.', 0, 'Sí pueden. La solicitud de afiliación la presenta su representante legal.']
      ]
    },
    {
      q: 'Un directivo dice: “Primero saquemos la personería jurídica en la Gobernación y después vemos lo del reconocimiento”. ¿Qué le respondes?',
      o: [
        ['Tiene razón: sin personería no se puede pedir el reconocimiento.', 0, 'Un club municipal no está obligado a tener personería para obtener el reconocimiento deportivo.'],
        ['Tiene razón: la personería es lo que habilita para jugar en la liga.', 0, 'Para competir se necesita reconocimiento y afiliación a la liga, no personería.'],
        ['El orden es otro: la personería solo hace falta si el club va a recibir recursos públicos.', 1, 'Así es. Lo que el club necesita primero es el reconocimiento deportivo (Resolución 1286 de 2024, arts. 12 y 23).']
      ]
    },
    {
      q: 'Una escuela de fútbol funciona dentro de un colegio. ¿Qué es cierto?',
      o: [
        ['Puede ser el club del colegio sin que el colegio cambie su estructura, usando la personería o el reconocimiento oficial del colegio.', 1, 'Correcto. Es la figura de club de una entidad no deportiva (Decreto Ley 1228 de 1995, art. 2).'],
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
      'Acuerden quién se encarga del primer punto pendiente y para qué fecha.'
    ]
  }
};
