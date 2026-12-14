/** Bloque Legal · L6. Datos e imagen · Lección 3: Fotos, videos y redes sociales del club. */
export default {
  id: 'L6.3',
  lead: 'Las redes del club muestran el trabajo, atraen jugadores y alegran a las familias. Pero una foto también puede exponer a un niño. Aquí ves qué se puede publicar, qué nunca y quién decide. Al final te llevas las reglas de publicación de tu club.',
  momentos: { situacion: 1, clave: 6, herramienta: 3, comprueba: 2 },

  situacion: {
    titulo: 'La transmisión en vivo',
    nota: 'Caso ilustrativo; los nombres son ficticios.',
    parrafos: [
      'Un papá voluntario maneja las redes de un club de Maicao. En cada viaje transmite en vivo desde el bus y el hotel, y publica fotos con el nombre completo de cada jugador, su colegio y la frase “¡Hoy dormimos en el hotel Las Palmas!”.',
      'Después de un partido difícil, publicó un video del arquero de 13 años llorando en el vestuario, con el mensaje “Así se sufre por la camiseta”. El video se volvió viral en el barrio, con comentarios burlones.'
    ],
    pregunta: {
      titulo: '¿Qué no se debió publicar?',
      texto: 'Busca por lo menos tres cosas que exponen a los jugadores.'
    }
  },

  tituloClave: 'Publicar sin exponer',
  ideas: [
    {
      titulo: 'Lo que nunca se publica',
      html: `<div class="cards">
          <div><h4>Vestuarios y alojamientos</h4><p>Ni fotos ni videos, en ningún caso.</p></div>
          <div><h4>Ubicación en tiempo real</h4><p>Nada de “estamos en el hotel tal” ni transmisiones en vivo que muestren dónde están los jugadores. Publica después, cuando ya se fueron.</p></div>
          <div><h4>Datos que permiten ubicar a un niño</h4><p>Nombre completo junto con el colegio, el barrio o la dirección. Si hace falta, basta el nombre de pila o el número de camiseta.</p></div>
          <div><h4>Momentos que lo humillan o lo exponen</h4><p>Llantos, lesiones, errores, sanciones o conflictos. Los niños tienen derecho a su intimidad y a que se proteja su dignidad (Ley 1098 de 2006, art. 33).</p></div>
          <div><h4>Víctimas o casos</h4><p>Nunca nada que identifique a un jugador que sea víctima o testigo en un caso. La ley se lo prohíbe a los medios de comunicación (Ley 1098, art. 47, num. 8), y con más razón aplica al club, que debe protegerlo (lección L4.3).</p></div>
        </div>`
    },
    {
      titulo: 'Lo que se puede publicar, y cómo',
      html: `<ol class="ladder">
          <li><div><h4>Solo jugadores con autorización</h4><p>Revisa la lista de quienes no autorizaron fotos antes de publicar (lección L6.2). Si salen en una foto de grupo, recórtalos o no la publiques.</p></div></li>
          <li><div><h4>Fotos de juego y de grupo</h4><p>Celebraciones, entrenamientos, el equipo completo. Que muestren lo deportivo, con ropa deportiva y sin poses que los expongan.</p></div></li>
          <li><div><h4>Sin publicidad sin permiso</h4><p>Usar la foto de un jugador para un patrocinador o para vender algo necesita una autorización expresa para ese fin (Ley 23 de 1982, art. 87). Si el patrocinador paga o da algo a cambio, es una actividad remunerada de un menor: necesita autorización del Inspector de Trabajo o, en su defecto, del ente territorial (Ley 1098 de 2006, art. 35). Consulta antes con la Inspección de Trabajo o con un abogado.</p></div></li>
          <li><div><h4>Retirar si lo piden</h4><p>Si la familia revoca la autorización o el jugador pide que se baje una foto, se baja (Ley 1581 de 2012, art. 8).</p></div></li>
        </ol>`
    },
    {
      titulo: 'Quién publica y desde dónde',
      html: `<ul>
          <li>Las redes del club las maneja una persona designada, que conoce estas reglas. Las contraseñas son del club, no de quien las maneja.</li>
          <li>Los entrenadores no publican fotos de los jugadores en sus redes personales.</li>
          <li>Las fotos y videos de uso interno (análisis del juego) se guardan en una carpeta del club, no en el celular de cada adulto, y se borran al terminar la temporada. No se comparten fuera del cuerpo técnico, por ejemplo con ojeadores o agentes, sin autorización de la familia.</li>
          <li>Las familias pueden tomar fotos de sus hijos. Pide en la reunión de inicio que no publiquen fotos de otros niños sin el permiso de sus familias.</li>
          <li>La autorización rige para lo que publica el club. Si la liga o un medio transmite un partido, el club no lo controla: cuéntaselo a las familias que no autorizaron fotos.</li>
          <li>Las fotos públicas de niños pueden descargarse y manipularse, incluso con inteligencia artificial. Es una razón más para publicar poco, sin datos que los ubiquen y sin primeros planos innecesarios.</li>
        </ul>
        <p class="tip">La Corte Constitucional ordenó cancelar el perfil en redes que un padre había abierto para su hija pequeña: la niña no podía consentir, y las decisiones de los padres no pueden ponerla en riesgo (Sentencia T-260 de 2012). Si eso vale para un padre, vale aún más para un club.</p>`
    }
  ],

  herramienta: {
    tipo: 'checklist',
    titulo: 'Define las reglas de publicación de tu club',
    intro: 'Marca qué reglas ya aplica tu club. El resultado es un documento para compartir con quien maneja las redes y con el cuerpo técnico.',
    tituloSalida: 'REGLAS DE PUBLICACIÓN DEL CLUB',
    campos: [
      { id: 'administra', etiqueta: 'Persona que administra las redes del club', placeholder: 'Nombre y cargo' },
      { id: 'redes', etiqueta: 'Redes y canales oficiales del club', placeholder: 'Ej.: Facebook e Instagram del club' }
    ],
    requeridos: ['administra', 'redes'],
    grupos: [
      { nombre: 'Antes de publicar', items: [
        { t: 'Revisamos la lista de jugadores sin autorización de fotos.', nota: 'Tenla a mano quien publica.' },
        { t: 'Usamos el nombre de pila o el número, nunca el nombre completo con colegio, barrio o dirección.', nota: 'Revisa las publicaciones anteriores.' },
        { t: 'Publicamos los viajes después, no en tiempo real.', nota: 'Nada de transmisiones en vivo desde buses u hoteles.' }
      ] },
      { nombre: 'Nunca publicamos', items: [
        { t: 'Fotos o videos en vestuarios o alojamientos.', nota: 'Ni siquiera en grupos privados.' },
        { t: 'Llantos, lesiones, errores, sanciones o conflictos de un jugador.', nota: 'Si ya se publicó, bájalo.' },
        { t: 'Fotos de jugadores para patrocinadores sin autorización expresa para ese fin.', nota: 'Pide una autorización aparte y, si hay pago, consulta a la Inspección de Trabajo.' }
      ] },
      { nombre: 'Quién y desde dónde', items: [
        { t: 'Las redes las maneja una persona designada, y las contraseñas son del club.', nota: 'Cambia las contraseñas si esa persona deja el cargo.' },
        { t: 'Los entrenadores no publican fotos de jugadores en sus redes personales.', nota: 'Inclúyelo en el compromiso de conducta (lección L4.1).' },
        { t: 'Los videos de análisis se guardan en una carpeta del club, no salen del cuerpo técnico y se borran al terminar la temporada.', nota: 'Sácalos de los celulares personales y no los compartas con ojeadores sin autorización.' },
        { t: 'Pedimos a las familias no publicar fotos de otros niños sin permiso, y les contamos que las transmisiones de la liga o de los medios no dependen del club.', nota: 'Dilo en la reunión de inicio de temporada.' }
      ] },
      { nombre: 'Si hay un problema', items: [
        { t: 'Bajamos de inmediato cualquier foto que la familia o el jugador pidan retirar.', nota: 'Y la borramos de las carpetas del club.' }
      ] }
    ],
    veredicto: r => r.si === r.total ? 'Tu club publica sin exponer a los jugadores.' : 'Revisa hoy las publicaciones anteriores con estas reglas.'
  },

  quiz: [
    {
      q: 'El club viaja a un torneo. ¿Cuál es la mejor forma de mostrarlo en redes?',
      o: [
        ['Transmitir en vivo desde el bus y el hotel para que las familias estén tranquilas.', 0, 'Muestra en tiempo real dónde están los jugadores.'],
        ['Publicar fotos de los partidos y del grupo cuando el equipo ya regresó, solo de jugadores con autorización.', 1, 'Correcto: se muestra el viaje sin exponer su ubicación.'],
        ['Publicar el nombre del hotel para que los rivales sepan que el club tiene recursos.', 0, 'Nunca se publica dónde se alojan los jugadores.']
      ]
    },
    {
      q: 'El arquero llora en el vestuario después de perder la final. Un directivo quiere publicar el video porque “muestra el compromiso”. ¿Qué haces?',
      o: [
        ['Lo publicas, porque la familia firmó la autorización de imagen.', 0, 'La autorización no cubre publicaciones que afectan la dignidad del niño, y en el vestuario no se graba.'],
        ['Lo publicas sin sonido.', 0, 'El problema es la imagen y el lugar, no el sonido.'],
        ['No lo publicas: es un vestuario y un momento que lo expone.', 1, 'Así es (Ley 1098 de 2006, art. 33).']
      ]
    },
    {
      q: 'Un patrocinador quiere usar la foto de un jugador destacado en su publicidad. ¿Qué necesita el club?',
      o: [
        ['Nada más, si la familia ya autorizó fotos en las redes del club.', 0, 'Esa autorización no incluye el uso comercial.'],
        ['Una autorización expresa de la familia para ese uso, después de escuchar al jugador.', 1, 'Correcto (Ley 23 de 1982, art. 87; Decreto 1377 de 2013, arts. 5 y 12).'],
        ['Solo el permiso del presidente del club.', 0, 'El club no puede autorizar por la familia.']
      ]
    }
  ],

  reto: {
    titulo: 'Revisa las redes del club',
    texto: 'Lo que ya está publicado también cuenta.',
    tareas: [
      'Revisa las publicaciones del último año y baja las que rompen estas reglas.',
      'Comparte las reglas de publicación con quien maneja las redes y con el cuerpo técnico.',
      'Cuéntales a las familias en la próxima reunión cómo publica el club y cómo pedir que se baje una foto.'
    ]
  }
};
