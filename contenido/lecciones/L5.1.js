/** Bloque Legal · L5. Derechos deportivos · Lección 1: Qué son los derechos deportivos y qué tiene el club sobre un jugador aficionado. */
export default {
  id: 'L5.1',
  lead: 'Muchos clubes dicen que un jugador “es suyo”. Aquí ves qué dicen la ley, la Corte Constitucional y el Estatuto del Jugador sobre los derechos deportivos, qué tiene realmente un club sobre un jugador aficionado y qué no puede hacer. Al final te llevas un diagnóstico de las prácticas de tu club.',
  momentos: { situacion: 1, clave: 7, herramienta: 3, comprueba: 2 },

  situacion: {
    titulo: '“Ese jugador es nuestro”',
    nota: 'Caso ilustrativo; los nombres son ficticios.',
    parrafos: [
      'Jhon, de 14 años, juega en un club de Albania desde los 10. Su familia se mudó a Riohacha y quiere que siga jugando allá. El presidente del club le dijo a la mamá: “Jhon es nuestro, tenemos sus derechos deportivos. Si se quiere ir, el otro club tiene que pagar”.',
      'La mamá no sabe si eso es cierto. Nunca firmó nada distinto de la ficha de inscripción.'
    ],
    pregunta: {
      titulo: 'Antes de seguir',
      texto: '¿Qué crees que tiene un club sobre un jugador aficionado de 14 años: la propiedad, un derecho a cobrar, o algo distinto?'
    }
  },

  tituloClave: 'Lo que dice la norma',
  ideas: [
    {
      titulo: 'Aficionado y profesional',
      html: `<div class="cards">
          <div><h4>Profesional</h4><p>Tiene un <b>contrato de trabajo escrito</b> con un club y gana al menos un salario mínimo (Estatuto del Jugador de la Federación Colombiana de Fútbol, Resolución 2798 de 2011, con modificaciones hasta la Resolución 4251 de 2021, art. 2).</p></div>
          <div><h4>Aficionado</h4><p>Cualquier otro jugador. Casi todos los jugadores de un club de La Guajira, y todos los menores de 15 años, son aficionados: un menor de 15 no puede trabajar, salvo excepciones autorizadas (Ley 1098 de 2006, art. 35).</p></div>
        </div>
        <p class="tip">Que el club pague el transporte, el uniforme o una beca no convierte al jugador en profesional. El deporte aficionado no admite pagos a los jugadores distintos de los gastos efectivos (Ley 181 de 1995, art. 16).</p>`
    },
    {
      titulo: 'Qué son los derechos deportivos',
      html: `<ul>
          <li>La Ley 181 de 1995 los define como la facultad de los clubes de <b>registrar, inscribir o autorizar la actuación</b> de un jugador (art. 34), y dice que solo los clubes pueden tenerlos (art. 32). No es una propiedad sobre la persona.</li>
          <li>La Corte Constitucional precisó que <b>los propios jugadores pueden ser titulares de sus derechos deportivos</b>, y que no puede haber derechos deportivos sin un contrato de trabajo vigente (Sentencia C-320 de 1997). La Corte decidió sobre jugadores profesionales, pero advirtió que los principios constitucionales también operan en el deporte aficionado.</li>
          <li>Lo que sí tiene el club sobre un aficionado es su <b>inscripción</b>: el jugador está inscrito en un solo club a la vez (Estatuto del Jugador, art. 6) y para pasar a otro club se sigue el procedimiento de transferencia (lección L5.2).</li>
        </ul>
        <p class="tip">Ojo: un jugador aficionado que deja de jugar sigue registrado con su club durante <b>30 meses</b> desde su último partido oficial (Estatuto del Jugador, art. 4). Por eso la autorización de transferencia importa aunque el jugador lleve tiempo sin ir.</p>`
    },
    {
      titulo: 'Lo que el club no puede hacer, y lo que lo protege',
      html: `<div class="cards">
          <div><h4>No puede venderlo ni cederlo</h4><p>Una “cesión de derechos deportivos” de un aficionado menor no tiene respaldo. Y nadie, ni el club ni un tercero, puede tener un porcentaje de una transferencia futura (Estatuto del Jugador, art. 15 bis).</p></div>
          <div><h4>No puede cobrarle a la familia</h4><p>Un aficionado solo puede estar obligado a pagarle al club tres cuotas aprobadas por la asamblea: la de afiliación, la de sostenimiento y la proporcional a la inscripción en torneos. Y si las debe, eso <b>no impide su transferencia</b> (Estatuto del Jugador, anexo D). Los demás cobros, como uniformes, viajes o torneos fuera de la liga, son voluntarios o van dentro de esas cuotas: si el club los vuelve obligatorios por fuera de ellas, no puede tratarlos como una deuda del jugador. Organízalo así en el presupuesto y en los ingresos del club (bloque Administrativo, A4.1 y A5.1).</p></div>
          <div><h4>Lo que sí lo protege</h4><p>La <b>indemnización por formación</b>, que paga el club que lo contrate como profesional (lección L5.3), y un buen expediente de cada jugador.</p></div>
        </div>
        <p class="tip">Si tu club cobra por las cartas de transferencia o retiene jugadores, cámbialo ya: además de no tener respaldo, aleja a las familias y a los buenos jugadores. Que el cambio quede en un acta de la junta y se comunique por escrito a las familias, para que no dependa de quién esté en la presidencia.</p>`
    }
  ],

  herramienta: {
    tipo: 'checklist',
    titulo: 'Diagnóstico de las prácticas de tu club',
    intro: 'Marca con honestidad. Lo que salga en “Falta” es lo que hay que cambiar antes de que llegue un conflicto.',
    tituloSalida: 'DIAGNÓSTICO: DERECHOS DEPORTIVOS EN EL CLUB',
    campos: [
      { id: 'responsable', etiqueta: 'Quién responde por las transferencias en el club', placeholder: 'Cargo' },
      { id: 'plazoTrans', etiqueta: 'Plazo que fijan los estatutos para responder una transferencia', placeholder: 'Ej.: cinco días hábiles, o “no lo fijan”' }
    ],
    requeridos: ['responsable'],
    grupos: [
      { nombre: 'Lo que el club dice', items: [
        { t: 'Nadie en el club dice que los jugadores “son del club” ni que “tiene sus derechos”.', nota: 'Un aficionado no es propiedad de nadie.' },
        { t: 'Al afiliar, se le explica a la familia cómo funciona la transferencia y qué cuotas existen.', nota: 'Solo las tres cuotas que aprobó la asamblea.' }
      ] },
      { nombre: 'Lo que el club hace', items: [
        { t: 'El club no cobra por la autorización de transferencia.', nota: 'Estatuto del Jugador, anexo D.' },
        { t: 'Las deudas de cuotas se cobran por las vías normales, sin retener al jugador.', nota: 'No impiden la transferencia.' },
        { t: 'Los cobros distintos de las tres cuotas (uniformes, viajes, torneos externos) son voluntarios o están dentro de las cuotas aprobadas.', nota: 'Si no, no se pueden tratar como deuda del jugador.' },
        { t: 'El club no tiene “cesiones de derechos” firmadas por familias, ni acuerdos con terceros sobre porcentajes.', nota: 'Si las tiene, déjalas sin efecto por escrito (lección L5.4).' },
        { t: 'Los estatutos fijan un plazo para responder las solicitudes de transferencia.', nota: 'Lecciones L3.1 y L5.2.' }
      ] },
      { nombre: 'Lo que protege al club', items: [
        { t: 'Cada jugador tiene su expediente con las inscripciones de cada temporada.', nota: 'Lección L5.3.' },
        { t: 'El club tiene reconocimiento vigente y una cuenta bancaria a su nombre.', nota: 'Sin ellos no se cobra la indemnización. La cuenta exige personería y RUT, un trámite largo: empiézalo antes de que aparezca un jugador con proyección (lecciones L2.2 y L2.3).' }
      ] }
    ],
    veredicto: r => r.si === r.total ? 'El club trata a sus jugadores como personas con derechos, y se protege con lo que la norma sí le da.' : 'Empieza por lo que el club hace: cobrar o retener jugadores no tiene respaldo y es lo primero que hay que cambiar.'
  },

  quiz: [
    {
      q: 'El presidente del club de Albania dice que Jhon, de 14 años, “es del club” y que el otro club debe pagar para llevárselo. ¿Qué es correcto?',
      o: [
        ['Tiene razón: el club lo formó durante cuatro años y tiene sus derechos deportivos.', 0, 'Formarlo da derecho a la indemnización por formación si algún día firma como profesional, no a cobrar por un aficionado. Y los derechos deportivos no son una propiedad sobre la persona.'],
        ['El club no es dueño de Jhon. Tiene su inscripción, y su paso a otro club sigue el procedimiento de transferencia del Estatuto del Jugador.', 1, 'Correcto. La forma de proteger la formación es la indemnización, si algún día firma como profesional (lección L5.3).'],
        ['Tiene razón solo si la familia debe cuotas.', 0, 'Las deudas de cuotas no impiden la transferencia (Estatuto del Jugador, anexo D).']
      ]
    },
    {
      q: 'El club le da a un jugador de 17 años el transporte y una beca de uniformes. ¿Es profesional?',
      o: [
        ['Sí, porque recibe algo del club.', 0, 'Profesional es quien tiene contrato de trabajo escrito y gana al menos un salario mínimo (Estatuto del Jugador, art. 2).'],
        ['No: sigue siendo aficionado, porque no tiene un contrato de trabajo con al menos un salario mínimo.', 1, 'Así es. Los apoyos para cubrir gastos no lo hacen profesional.'],
        ['Sí, si el apoyo dura más de un año.', 0, 'La duración no cambia nada: lo que cuenta es el contrato de trabajo.']
      ]
    },
    {
      q: 'Un jugador dejó de ir al club hace un año sin pedir su transferencia. Ahora quiere inscribirse en otro club. ¿Qué pasa?',
      o: [
        ['Puede inscribirse sin más, porque ya no va al club.', 0, 'Sigue registrado con su club durante 30 meses desde su último partido oficial (Estatuto del Jugador, art. 4).'],
        ['Sigue registrado con su club anterior, así que necesita la autorización de transferencia. Si nunca fue inscrito en un torneo oficial de la liga, puede pedirla él mismo.', 1, 'Correcto (Estatuto del Jugador, arts. 4 y 11). Lo vemos en la lección L5.2.'],
        ['Tiene que esperar cinco años.', 0, 'No hay un plazo de cinco años; el registro se mantiene 30 meses.']
      ]
    }
  ],

  reto: {
    titulo: 'Habla claro con las familias',
    texto: 'La mayoría de los conflictos por jugadores nacen de lo que el club promete o amenaza sin respaldo.',
    tareas: [
      'Completa el diagnóstico con la junta.',
      'Revisa si el club tiene cesiones, cobros por cartas o acuerdos con terceros, y déjalos sin efecto.',
      'En la próxima reunión de padres, explica cómo funciona la transferencia y qué cuotas existen.'
    ]
  }
};
