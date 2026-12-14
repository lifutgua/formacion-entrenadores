/** Bloque Legal · L4. Protección del menor · Lección 2: Entrenar sin maltrato. */
export default {
  id: 'L4.2',
  lead: '“Así me entrenaron a mí” no es un argumento. Aquí ves dónde pone la ley el límite entre exigir y maltratar, y qué hacer con las prácticas que todavía se ven en muchas canchas. Al final te llevas la revisión de las prácticas de tu equipo.',
  momentos: { situacion: 1, clave: 6, herramienta: 3, comprueba: 2 },

  situacion: {
    titulo: 'Las ranas por perder',
    nota: 'Caso ilustrativo; los nombres son ficticios.',
    parrafos: [
      'La sub-11 de Fredy perdió 4-0 el sábado. El lunes, el entrenamiento empezó con veinte minutos de ranas y flexiones “por la vergüenza”. Un jugador dijo que le dolía la rodilla; Fredy le respondió que “los flojos se quedan en la casa” y lo puso a seguir.',
      'Esa noche, la mamá del jugador escribió en el grupo de familias. Varios papás defendieron a Fredy: “así se forman los campeones”. Otros dijeron que no iban a volver a llevar a sus hijos.'
    ],
    pregunta: {
      titulo: '¿Exigencia o maltrato?',
      texto: 'Piensa en dos cosas por separado: el castigo con ejercicio y lo que pasó cuando el jugador dijo que le dolía.'
    }
  },

  tituloClave: 'Dónde está el límite',
  ideas: [
    {
      titulo: 'Lo que dice la ley',
      html: `<ul>
          <li><b>El castigo físico está prohibido</b> como método de corrección, sanción o disciplina, también para las personas encargadas del cuidado de los niños, no solo para los padres (Ley 2089 de 2021, arts. 1 y 3).</li>
          <li><b>Castigo físico</b> es usar la fuerza física con el objetivo de causar dolor. <b>Trato cruel, humillante o degradante</b> es herir la dignidad, menospreciar, denigrar, estigmatizar o amenazar (Ley 2089 de 2021, art. 2).</li>
          <li>Los niños tienen derecho al buen trato: “en ningún caso serán admitidos los castigos físicos” (Ley 1098 de 2006, art. 18A). El maltrato infantil incluye toda forma de castigo, humillación o abuso físico o psicológico, venga de quien venga (art. 18).</li>
          <li>Para el entrenador, cualquier maltrato o abuso contra un deportista es <b>falta gravísima</b> (Ley 2521 de 2025, art. 21).</li>
        </ul>`
    },
    {
      titulo: 'El dolor en el deporte: el concepto del ICBF',
      html: `<p>En julio de 2026, la Oficina Jurídica del ICBF respondió una consulta sobre lesiones causadas a niños en un curso deportivo (Concepto 10 de 2026). Sus ideas centrales sirven para cualquier entrenador:</p>
        <ol class="ladder">
          <li><div><h4>No todo esfuerzo es maltrato</h4><p>El cansancio y el dolor pasajero propios del deporte no violan derechos. Pero una práctica no se vuelve aceptable por ser deportiva o “tradicional”.</p></div></li>
          <li><div><h4>Hay un umbral</h4><p>Causar lesiones a propósito, provocar dolor innecesario o ignorar el sufrimiento del niño <b>no se justifica</b> por disciplina, tradición, rendimiento ni preparación.</p></div></li>
          <li><div><h4>Si el niño dice que le duele, se escucha</h4><p>El jugador puede detener una práctica que considera lesiva. El entrenador debe escuchar y ajustar, no obligarlo a seguir.</p></div></li>
          <li><div><h4>El entrenador está en posición de poder</h4><p>Por eso su límite es la dignidad del jugador, y el club comparte la responsabilidad de prevenir.</p></div></li>
        </ol>`
    },
    {
      titulo: 'Prácticas que hay que cambiar',
      html: `<div class="cards">
          <div><h4>Ejercicio como castigo</h4><p>Ranas, flexiones o vueltas por perder, por llegar tarde o por equivocarse. Cámbialo por consecuencias que enseñen: hablar del error, repetir la acción bien, perder un turno en un juego.</p></div>
          <div><h4>Gritos e insultos</h4><p>Apodos, burlas, comparaciones humillantes. Corrige la acción, no a la persona, y en privado cuando sea algo serio.</p></div>
          <div><h4>Jugar con dolor</h4><p>“Los flojos se quedan en la casa”. Si un jugador dice que le duele, para, revisa y avisa a la familia.</p></div>
          <div><h4>Negar el agua o las pausas</h4><p>Como castigo o para “endurecer”. Con el calor de La Guajira es un riesgo real para la salud. El agua y las pausas se programan en cada entrenamiento.</p></div>
          <div><h4>Contacto para “endurecer”</h4><p>Golpes, empujones o choques que el entrenador provoca para “quitar el miedo”. No hacen parte de ningún método.</p></div>
        </div>
        <p>Y si notas señales de maltrato que vienen de la casa, también activas la ruta de protección (lecciones I3 y L4.3).</p>
        <p class="tip">Exigir es poner metas altas y ayudar a alcanzarlas. Maltratar es usar el dolor o la humillación para conseguir obediencia. Si dudas, pregúntate si lo harías delante de la familia del jugador.</p>`
    }
  ],

  herramienta: {
    tipo: 'checklist',
    titulo: 'Revisa las prácticas de tu equipo',
    intro: 'Esta revisión es para que mejores. Como los demás productos de la plataforma, la ve el equipo de seguimiento de la liga, con un solo fin: acompañar tu formación. Marca “Listo” si ya lo cumples, “En trámite” si lo estás cambiando y “Falta” si todavía no.',
    tituloSalida: 'REVISIÓN DE PRÁCTICAS DEL ENTRENAMIENTO',
    campos: [
      { id: 'categoria', etiqueta: 'Categoría que entrenas', placeholder: 'Ej.: Sub-11' }
    ],
    requeridos: ['categoria'],
    grupos: [
      { nombre: 'Disciplina', items: [
        { t: 'No uso el ejercicio físico como castigo (ranas, flexiones, vueltas).', nota: 'Escoge dos consecuencias que enseñen y úsalas en lugar del castigo.' },
        { t: 'No grito insultos, apodos ni comparaciones humillantes.', nota: 'Pide a tu asistente que te avise cuando pase.' },
        { t: 'Las normas del equipo están acordadas y escritas, y los jugadores las conocen.', nota: 'Acuérdenlas en una charla al inicio de la temporada.' }
      ] },
      { nombre: 'Dolor y lesiones', items: [
        { t: 'Si un jugador dice que le duele, lo saco de la práctica y lo reviso.', nota: 'Nunca le digas que siga “para que se haga fuerte”.' },
        { t: 'Aviso a la familia cuando un jugador se lastima, aunque parezca leve.', nota: 'El mismo día, por el canal acordado con la familia.' },
        { t: 'Dejo registro escrito de cada lesión: fecha, qué pasó y qué se hizo.', nota: 'Protege al jugador y al club.' },
        { t: 'Nunca niego el agua ni las pausas como castigo o para “endurecer”.', nota: 'Programa pausas de hidratación en cada entrenamiento.' },
        { t: 'Las cargas y los ejercicios son adecuados a la edad.', nota: 'Lo verás a fondo en el bloque Deportivo.' }
      ] },
      { nombre: 'Equipo y familias', items: [
        { t: 'Mi asistente y yo sabemos que el maltrato es falta gravísima para el entrenador.', nota: 'Repasa la lección con tu cuerpo técnico.' },
        { t: 'Las familias saben a quién acudir si algo les preocupa.', nota: 'Comparte la ruta de protección de la lección I3.' }
      ] }
    ],
    veredicto: r => r.si === r.total ? 'Tus prácticas respetan el buen trato. Sigue revisándolas cada temporada.' : r.no ? 'Hay prácticas por cambiar. Empieza por la primera que marcaste como “Falta”.' : 'Vas bien: termina los cambios que tienes en trámite.'
  },

  quiz: [
    {
      q: 'Después de una derrota, un entrenador pone a su equipo a hacer veinte minutos de ranas “por la vergüenza”. ¿Qué es?',
      o: [
        ['Exigencia normal: el ejercicio no le hace daño a nadie.', 0, 'El problema no es el ejercicio sino su uso como castigo para causar malestar y corregir.'],
        ['Una sanción que busca causar malestar y vergüenza, y que la ley no admite como método de disciplina.', 1, 'Correcto. La Ley 2089 de 2021 prohíbe el castigo físico y los tratos humillantes como método de sanción, también para quienes cuidan a los niños fuera de la casa. Y el ICBF advierte que el dolor innecesario no se justifica por disciplina (Concepto 10 de 2026).'],
        ['Está bien si las familias lo aprueban en una reunión.', 0, 'Las familias no pueden autorizar una práctica que la ley prohíbe.']
      ]
    },
    {
      q: 'En medio de un ejercicio, un jugador de 10 años dice que le duele el tobillo. ¿Qué es lo correcto?',
      o: [
        ['Lo sacas del ejercicio, lo revisas y avisas a la familia.', 1, 'Así es. Según el Concepto 10 de 2026 del ICBF, ignorar el dolor del niño cruza el límite, y él puede detener una práctica que considera lesiva.'],
        ['Le pides que termine el ejercicio y después lo revisas.', 0, 'Seguir con dolor puede agravar una lesión y es justo lo que el ICBF advierte.'],
        ['Lo dejas seguir si ya se ha quejado otras veces sin tener nada.', 0, 'Cada vez que dice que le duele, se escucha. Si se queja seguido, habla con la familia.']
      ]
    },
    {
      q: 'Un papá dice: “A mi hijo póngale mano dura, que yo lo autorizo”. ¿Qué haces?',
      o: [
        ['Aceptas, porque el papá tiene derecho a corregir a su hijo.', 0, 'Ni siquiera los padres pueden usar el castigo físico, y menos pueden autorizarlo a otra persona.'],
        ['Le explicas que puedes ser exigente, pero que no usas castigos físicos ni humillaciones, y le cuentas cómo trabajas.', 1, 'Correcto. La exigencia y el buen trato van juntos; el castigo físico está prohibido (Ley 2089 de 2021).'],
        ['Aceptas solo para los ejercicios, nunca para golpes.', 0, 'Usar el ejercicio para castigar también busca causar malestar o vergüenza: no es un método de disciplina aceptable.']
      ]
    }
  ],

  reto: {
    titulo: 'Cambia una práctica',
    texto: 'Las costumbres de cancha cambian una por una.',
    tareas: [
      'Llena la revisión pensando en tus últimos cinco entrenamientos.',
      'Escoge una práctica que marcaste como “Falta” y cámbiala esta semana.',
      'Cuéntale a tu equipo y a las familias cómo vas a manejar la disciplina de ahora en adelante.'
    ]
  }
};
