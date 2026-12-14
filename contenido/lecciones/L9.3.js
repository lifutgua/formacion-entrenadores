/** Bloque Legal · L9. Derechos de formación · Lección 3: Ojeadores, empresarios y ofertas: lo que no se puede firmar. */
export default {
  id: 'L9.3',
  lead: 'Cuando un jugador destaca, aparecen ojeadores, “empresarios” y promesas de pruebas en el exterior. Algunos son serios; otros buscan quedarse con un porcentaje del futuro del jugador o cobrarle a la familia. Aquí ves qué no se puede firmar y cómo protege el club a sus jugadores. Al final te llevas el protocolo del club ante ofertas.',
  momentos: { situacion: 1, clave: 7, herramienta: 3, comprueba: 2 },

  situacion: {
    titulo: 'El “contrato de representación”',
    nota: 'Caso ilustrativo; los nombres son ficticios.',
    parrafos: [
      'Después de un torneo en Riohacha, un hombre que se presentó como “empresario” buscó a la mamá de Yeison, de 13 años. Le ofreció llevarlo a una prueba en Brasil si firmaba un “contrato de representación” que le daba el 20% de cualquier venta futura del jugador. Le pidió $1.500.000 para los pasajes.',
      'El presidente del club, al enterarse, le propuso a la mamá otra cosa: firmar con el club un documento de “cesión de derechos deportivos” hasta los 18 años, “para protegerlo”.'
    ],
    pregunta: {
      titulo: '¿Qué está mal en cada propuesta?',
      texto: 'Piensa en quién puede tener derechos sobre un jugador menor y qué se puede cobrar.'
    }
  },

  tituloClave: 'Nadie es dueño de un jugador',
  ideas: [
    {
      titulo: 'Un menor no se cede ni se vende',
      html: `<ul>
          <li>Solo los clubes pueden tener derechos deportivos, y su valor nunca puede entregarse a otra persona (Ley 181 de 1995, art. 32). La Corte Constitucional dijo además que <b>no hay derechos deportivos sin un contrato de trabajo vigente</b> (Sentencia C-320 de 1997).</li>
          <li>Un menor de 15 años no puede trabajar, salvo excepciones autorizadas por el inspector de trabajo (Ley 1098 de 2006, art. 35). Así que una “cesión de derechos deportivos” de un jugador aficionado de 13 años no tiene respaldo.</li>
          <li>El jugador aficionado puede pedir su transferencia por escrito (Estatuto del Jugador, art. 11). La Corte ha protegido a jugadores frente a clubes que los retenían, y ha advertido que un jugador no puede tratarse como un simple activo (Sentencias T-498 de 1994 y T-740 de 2010).</li>
          <li>El entrenador tiene prohibido limitar la libertad de elección de los deportistas (Ley 2521 de 2025, art. 7).</li>
        </ul>
        <p class="tip">Lo que protege de verdad al club formador es la indemnización por formación, pagada directamente al club (lección L9.1), y un buen expediente (lección L9.2).</p>`
    },
    {
      titulo: 'Empresarios y agentes',
      html: `<div class="cards">
          <div><h4>Sin porcentajes</h4><p>Nadie distinto del jugador y los clubes puede tener participación en una transferencia futura (Reglamento sobre el Estatuto y la Transferencia de Jugadores de la FIFA, art. 18ter; Estatuto del Jugador, art. 15 bis).</p></div>
          <div><h4>No antes de tiempo</h4><p>Un agente no puede acercarse a un menor ni a su familia hasta seis meses antes de la edad en que puede firmar su primer contrato profesional, y necesita autorización escrita de los padres (Reglamento de Agentes de Fútbol de la FIFA, art. 13).</p></div>
          <div><h4>Con licencia</h4><p>Los agentes deben tener licencia de la FIFA. La Federación ha pedido a los clubes aficionados no trabajar con agentes sin licencia (circular del 19 de mayo de 2026).</p></div>
        </div>
        <p class="tip">Señales de alerta: piden dinero a la familia, prometen un club extranjero, piden firmar un porcentaje o exclusividad, o hablan con el jugador a espaldas de sus padres.</p>`
    },
    {
      titulo: 'Pruebas, viajes y primer contrato',
      html: `<ol class="ladder">
          <li><div><h4>Pruebas en el exterior</h4><p>Según el reglamento de la FIFA, un menor solo puede ir a prueba desde la temporada en que cumple 16 años, con permiso escrito de los padres y máximo dos pruebas al año. Nadie puede cobrar por una prueba, más allá de los gastos pactados (art. 19ter).</p></div></li>
          <li><div><h4>Transferencia al exterior</h4><p>Por regla general, solo desde los 18 años, con pocas excepciones (art. 19). Una promesa de “llevarlo a Europa” a los 13 años no se puede cumplir legalmente.</p></div></li>
          <li><div><h4>Primer contrato</h4><p>Un menor no puede firmar un contrato profesional por más de tres años (art. 18). Entre los 15 y los 17 años necesita autorización del inspector de trabajo (Ley 1098 de 2006, arts. 35 y 113). Que lo revise un abogado.</p></div></li>
        </ol>`
    }
  ],

  herramienta: {
    tipo: 'checklist',
    titulo: 'Arma el protocolo ante ofertas',
    intro: 'Marca qué tiene tu club. El protocolo sirve para que todos los entrenadores actúen igual cuando aparece un ojeador o una oferta.',
    tituloSalida: 'PROTOCOLO DEL CLUB ANTE OFERTAS POR UN JUGADOR',
    campos: [
      { id: 'responsable', etiqueta: 'Quién atiende a ojeadores y clubes interesados', placeholder: 'Nombre y cargo' },
      { id: 'asesor', etiqueta: 'Abogado deportivo o persona de la liga que asesora', placeholder: 'Nombre y contacto' }
    ],
    requeridos: ['responsable'],
    grupos: [
      { nombre: 'Antes', items: [
        { t: 'Al inscribir, el club informa a las familias que nunca cobra, cede ni vende jugadores.', nota: 'Ponlo en el reglamento del club.' },
        { t: 'Los entrenadores saben que todo contacto de un ojeador o agente se remite al responsable.', nota: 'Nadie negocia por su cuenta.' }
      ] },
      { nombre: 'Cuando aparece alguien', items: [
        { t: 'Pedimos identificación, a quién representa y su licencia de agente, y lo verificamos con la liga o la Federación.', nota: 'Sin licencia, no se trabaja con él.' },
        { t: 'Informamos a los padres y nunca dejamos al jugador a solas con el ojeador.', nota: 'Lección L4.1.' },
        { t: 'Advertimos a la familia que no pague nada ni firme porcentajes o exclusividades.', nota: 'Reglamento FIFA, art. 18ter.' }
      ] },
      { nombre: 'Si firma como profesional', items: [
        { t: 'Le pedimos al club contratante la indemnización por formación, consignada en la cuenta del club.', nota: 'Estatuto del Jugador, arts. 34 y 35.' },
        { t: 'Si no paga, reclamamos ante la Federación dentro de los dos años.', nota: 'Art. 36.' }
      ] },
      { nombre: 'Nunca', items: [
        { t: 'El club no retiene cartas de libertad ni hace firmar “cesiones de derechos” de menores.', nota: 'Ley 181 de 1995, art. 32; C-320 de 1997.' }
      ] }
    ],
    veredicto: r => r.si === r.total ? 'El club tiene un protocolo para proteger a sus jugadores ante las ofertas.' : 'Empieza por informar a las familias: es la mejor defensa contra los falsos empresarios.'
  },

  quiz: [
    {
      q: 'Un “empresario” le pide a la mamá de un jugador de 13 años que firme un contrato que le da el 20% de cualquier venta futura, y $1.500.000 para una prueba en Brasil. ¿Qué es correcto?',
      o: [
        ['Firmar, si el empresario muestra que ha llevado jugadores al exterior.', 0, 'El porcentaje está prohibido aunque sea un agente con experiencia (FIFA, art. 18ter).'],
        ['No firmar ni pagar: nadie puede tener un porcentaje de transferencias futuras, un agente no puede acercarse a un menor de esa edad y a los 13 años no puede ir a prueba en el exterior.', 1, 'Correcto (FIFA, arts. 18ter y 19ter; Reglamento de Agentes, art. 13).'],
        ['Firmar, pero negociar un porcentaje menor.', 0, 'El problema no es el porcentaje, sino que está prohibido.']
      ]
    },
    {
      q: 'El presidente quiere que las familias firmen una “cesión de derechos deportivos” de sus hijos de 12 a 15 años hasta que cumplan 18. ¿Qué es correcto?',
      o: [
        ['Es válido si lo firman los dos padres.', 0, 'Sin contrato de trabajo no hay derechos deportivos (C-320 de 1997), y un menor de 15 años no puede trabajar.'],
        ['No tiene respaldo: los jugadores aficionados no tienen derechos deportivos que ceder, y pueden pedir su transferencia.', 1, 'Así es. Lo que protege al club es la indemnización por formación y un buen expediente.'],
        ['Es válido si el club no cobra nada por la cesión.', 0, 'Que no haya cobro no cambia que la cesión no tiene respaldo legal.']
      ]
    }
  ],

  reto: {
    titulo: 'Protege a tus jugadores',
    texto: 'Un jugador que destaca necesita más protección, no menos.',
    tareas: [
      'Completa el protocolo y compártelo con todos los entrenadores del club.',
      'Explica a las familias, en la próxima reunión, qué no deben firmar ni pagar.',
      'Revisa si el club tiene algún documento de “cesión” firmado y déjalo sin efecto con la familia.'
    ]
  }
};
