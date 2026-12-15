/** Bloque Administrativo · A5. Recursos y patrocinios · Lección 2: Arma tu portafolio de patrocinio. */
export default {
  id: 'A5.2',
  lead: 'Muchos comerciantes de la región están dispuestos a apoyar a un club del barrio, pero casi nadie les explica qué recibirían a cambio ni en qué se usaría la plata. Un portafolio de patrocinio es una o dos páginas que responden esas preguntas antes de que las hagan. Aquí armas el de tu club.',
  momentos: { situacion: 1, clave: 6, herramienta: 5, comprueba: 2 },

  situacion: {
    titulo: '“¿Y cuánto necesitan?”',
    nota: 'Caso ilustrativo; los nombres son ficticios.',
    parrafos: [
      'El presidente de un club de San Juan del Cesar fue a pedirle apoyo a la dueña de una droguería. Le habló del club con entusiasmo durante diez minutos.',
      'Ella le preguntó: “¿Y cuánto necesitan, para qué y qué me ofrecen?”. Él no supo qué contestar. Ella le dijo que volviera cuando tuviera algo por escrito. Nunca volvió.'
    ],
    pregunta: {
      titulo: '¿Qué tenía que llevar el presidente?',
      texto: 'Piensa en las tres preguntas de la comerciante.'
    }
  },

  tituloClave: 'Lo que el patrocinador quiere saber',
  ideas: [
    {
      titulo: 'Las partes del portafolio',
      html: `<ol class="ladder">
          <li><div><h4>Quiénes somos</h4><p>El propósito y los valores de la hoja de identidad (lección A1.1), en pocas líneas.</p></div></li>
          <li><div><h4>El club en cifras</h4><p>Jugadores, categorías, familias, partidos al año, seguidores en redes. Al patrocinador le interesa a cuánta gente llega. Solo cifras totales, sin datos de nadie (lección L6.1), y sin inflar: el patrocinador lo puede comprobar.</p></div></li>
          <li><div><h4>Para qué es la plata</h4><p>Necesidades concretas: “con 500.000 pesos se compran 10 balones”. Lo concreto convence más que “apoyar el deporte”.</p></div></li>
          <li><div><h4>Formas de apoyar</h4><p>Dos o tres paquetes, de menor a mayor, con lo que incluye cada uno. Que haya uno pequeño, para que cualquier negocio pueda entrar.</p></div></li>
          <li><div><h4>Lo que el club da y lo que no</h4><p>Las contraprestaciones que puede cumplir, y los límites que protegen a los jugadores.</p></div></li>
        </ol>`
    },
    {
      titulo: 'Contraprestaciones que se pueden cumplir',
      html: `<div class="cards">
          <div><h4>Visibilidad</h4><p>Logo en el uniforme, pendón en la cancha, publicaciones de agradecimiento en redes, mención en eventos. Antes de prometer el logo en la camiseta de juego, revisa el reglamento del torneo: muchos limitan la publicidad. La camiseta de entrenamiento suele tener menos restricciones.</p></div>
          <div><h4>Relación</h4><p>Invitación a la premiación, una foto con el equipo (con autorización de las familias) y un informe de en qué se usó el aporte.</p></div>
          <div><h4>Tributario</h4><p>Un patrocinio no es una donación: es un pago por publicidad, normalmente gravado con IVA. Si el club tiene personería, el contador debe decir cómo facturarlo. El certificado de donación es para las donaciones, y solo si el club está en el régimen tributario especial (lección L7.2).</p></div>
        </div>
        <p class="tip">Ofrece solo lo que el club puede cumplir todo el año. Un patrocinador decepcionado no vuelve y cuenta su experiencia.</p>`
    },
    {
      titulo: 'Los límites del patrocinio',
      html: `<ul>
          <li>Las fotos y videos de los jugadores solo se usan con la autorización de sus familias (lección L6.2).</li>
          <li>El patrocinador no recibe datos de las familias ni de los jugadores.</li>
          <li>Por ley, las empresas de cigarrillo, vapeadores y demás productos de tabaco no pueden patrocinar eventos deportivos (Ley 1335 de 2009, art. 17; Ley 2354 de 2024, art. 4).</li>
          <li>Como criterio del club, en uniformes y actividades de jugadores menores tampoco va publicidad de licor ni de apuestas.</li>
          <li>Como criterio del club, no se acepta publicidad de candidatos, partidos o campañas en uniformes, eventos o redes. El club no hace política.</li>
          <li>Si un patrocinador pide exclusividad (“ninguna otra droguería”), que quede escrita, con duración y alcance: puede cerrarle puertas al club.</li>
          <li>El patrocinador no decide quién juega ni quién entrena.</li>
          <li>Todo patrocinio queda por escrito (lección L7.2) y cada aporte tiene recibo.</li>
        </ul>`
    }
  ],

  herramienta: {
    tipo: 'portafolio',
    titulo: 'Arma el portafolio de patrocinio',
    intro: 'Usa tu hoja de identidad y tu presupuesto. Imprímelo en una o dos páginas, con el escudo del club, y llévalo a cada visita.'
  },

  quiz: [
    {
      q: '¿Cuál de estas frases convence más a un comerciante?',
      o: [
        ['“Apoye el deporte de nuestra región.”', 0, 'Es general: el comerciante no sabe qué logra con su aporte.'],
        ['“Con 600.000 pesos pagamos el transporte de la sub-13 a los cuatro partidos de visitante del torneo, y su logo va en la camiseta de entrenamiento.”', 1, 'Correcto: dice cuánto, para qué y qué recibe a cambio.'],
        ['“Necesitamos toda la ayuda posible.”', 0, 'No da ninguna cifra ni propuesta concreta.']
      ]
    },
    {
      q: 'Una casa de apuestas ofrece pagar los uniformes de todas las categorías a cambio de poner su logo grande en la camiseta. ¿Qué haces?',
      o: [
        ['Aceptar: es mucha plata.', 0, 'La publicidad de apuestas en uniformes de menores choca con la protección de los jugadores. Si fuera una tabacalera, ni siquiera habría que discutirlo: la ley lo prohíbe.'],
        ['Agradecer y no aceptar el logo en uniformes de jugadores menores; si quiere apoyar, buscar otra forma que no exponga a los jugadores a su publicidad.', 1, 'Así es: el club protege a sus jugadores aunque pierda un ingreso. Deja ese criterio por escrito en el portafolio.'],
        ['Aceptar, pero solo en la categoría sub-17.', 0, 'La sub-17 también son menores de edad.']
      ]
    },
    {
      q: 'El club no está en el régimen tributario especial. Un patrocinador pide un certificado de donación para descontarlo de impuestos. ¿Qué respondes?',
      o: [
        ['Le haces un certificado de todas formas.', 0, 'El club no puede expedirlo si no está en el régimen especial (lección L7.2).'],
        ['Le explicas que el club no puede expedir ese certificado, y le entregas el recibo y el informe de en qué se usó su aporte.', 1, 'Correcto: honestidad desde el principio. Si muchos lo piden, evalúa con el contador entrar al régimen especial (lección L7.1).'],
        ['Le dices que lo pida a la liga.', 0, 'La liga no certifica donaciones hechas al club.']
      ]
    }
  ],

  reto: {
    titulo: 'Portafolio en la mano',
    texto: 'Con el portafolio, cada visita a un comerciante empieza con respuestas.',
    tareas: [
      'Arma el portafolio con la junta.',
      'Imprímelo con el escudo del club.',
      'Haz una lista de diez negocios que podrían apoyar al club.'
    ]
  }
};
