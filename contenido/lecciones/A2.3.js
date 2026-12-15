/** Bloque Administrativo · A2. Gestión diaria · Lección 3: Logística de un día de partido sin caos. */
export default {
  id: 'A2.3',
  lead: 'El día de partido se juega antes del pitazo: carnés, planilla, transporte, hidratación, botiquín y quién se queda con los jugadores al final. Cuando algo falla, casi siempre es porque nadie sabía que le tocaba. Aquí armas la lista de un día de partido, con un responsable para cada cosa.',
  momentos: { situacion: 1, clave: 6, herramienta: 4, comprueba: 2 },

  situacion: {
    titulo: 'Un sábado cualquiera',
    nota: 'Caso ilustrativo; los nombres son ficticios.',
    parrafos: [
      'El partido era a las 3 de la tarde en Riohacha. A las 2:40, el delegado se dio cuenta de que los carnés se habían quedado en la casa del tesorero. Dos jugadores no pudieron jugar.',
      'En el segundo tiempo, un jugador se torció el tobillo y no había hielo. Al final, una mamá no llegó por su hijo y el entrenador tuvo que esperar con él una hora, solo.'
    ],
    pregunta: {
      titulo: '¿Cuántos de estos problemas se evitaban con una lista?',
      texto: 'Piensa en qué tenía que estar listo el viernes y quién debía hacerlo.'
    }
  },

  tituloClave: 'Antes, durante y después',
  ideas: [
    {
      titulo: 'Antes del día',
      html: `<ol class="ladder">
          <li><div><h4>Convocatoria</h4><p>La lista de convocados, la hora y el lugar de encuentro llegan a las familias al menos dos días antes por el grupo de familias. Pide confirmación.</p></div></li>
          <li><div><h4>Documentos</h4><p>Carnés, planilla y el control de tarjetas para saber quién está suspendido (lección L10.1). Van en una carpeta del club que el delegado lleva a cada partido y que vuelve a la sede; nunca se quedan en la casa de otra persona. Incluye copia del documento de identidad, porque el árbitro puede pedirlo (lección L3.3), y ten una foto de los carnés por si algo se pierde. Revisa si el reglamento del torneo exige inscribir al delegado como oficial.</p></div></li>
          <li><div><h4>Traslado</h4><p>Si el club organiza el transporte y se paga, empresa habilitada en servicio especial, con contrato y FUEC. Si son carros de familias sin cobro, autorización de las familias, SOAT vigente y conductor verificado. En los dos casos, lista de quién va en cada vehículo (lección L5.2).</p></div></li>
        </ol>`
    },
    {
      titulo: 'Durante el partido',
      html: `<div class="cards">
          <div><h4>Botiquín y hielo</h4><p>Botiquín completo, hielo o compresas frías y el protocolo de emergencias a mano (lección I4).</p></div>
          <div><h4>Calor</h4><p>En La Guajira esto no es un detalle: pausas de hidratación en cada tiempo (pregunta si el reglamento de la liga las prevé), sombra para el banco y el calentamiento, protector solar y agua del club para quien no trajo. Pide a la liga horarios que eviten las horas de más calor para las categorías pequeñas, y aprende a reconocer las señales de golpe de calor (lección I4).</p></div>
          <div><h4>Fichas de salud</h4><p>Los teléfonos de emergencia y las condiciones de salud de cada jugador, en sobre cerrado a cargo de un adulto (lecciones L5.1 y L6.1).</p></div>
          <div><h4>Comportamiento</h4><p>Un adulto del club pide calma a la barra propia. El delegado es el único que habla con el árbitro.</p></div>
        </div>`
    },
    {
      titulo: 'Después del partido',
      html: `<ul>
          <li>Ningún jugador se va solo ni con un adulto no autorizado. El club lleva la lista de quién recoge a cada uno. Un jugador mayor (sub-15, sub-17) solo se va solo con autorización escrita de su familia, anotada en esa lista.</li>
          <li>Si una familia no llega: se espera con otro adulto del club, nunca a solas con un jugador (lección L4.1); se sigue llamando a la familia y a los contactos de emergencia; si pasa un tiempo razonable sin respuesta, se avisa al responsable de protección del club y, como último recurso, a la Policía de Infancia y Adolescencia.</li>
          <li>El delegado revisa la planilla, anota tarjetas y está atento al boletín. Si hubo una lesión, se llena el informe de lesión el mismo día (lección L5.3).</li>
          <li>Si un partido se cancela por lluvia o calor, avisa quien está definido en el calendario y por el canal acordado (lección A2.1).</li>
          <li>Se recoge el material y se deja limpio el escenario.</li>
        </ul>
        <p class="tip">Si tu club es tan pequeño que una sola persona lo hace todo, reparte al menos dos tareas entre las familias: hidratación y quién se queda hasta que se vaya el último jugador.</p>`
    }
  ],

  herramienta: {
    tipo: 'checklist',
    titulo: 'Arma la lista del día de partido',
    intro: 'Marca cómo está tu club hoy. Úsala cada semana y escribe en los campos quién hace cada cosa.',
    tituloSalida: 'LISTA DEL DÍA DE PARTIDO',
    campos: [
      { id: 'delegado', etiqueta: 'Delegado de partido', placeholder: 'Nombre' },
      { id: 'botiquin', etiqueta: 'Responsable del botiquín y la hidratación', placeholder: 'Nombre' },
      { id: 'carpeta', etiqueta: 'Quién lleva la carpeta de documentos (opcional)', placeholder: 'Nombre' },
      { id: 'transporte', etiqueta: 'Responsable del transporte (opcional)', placeholder: 'Nombre' },
      { id: 'salida', etiqueta: 'Adultos que se quedan hasta que se vaya el último jugador', placeholder: 'Dos nombres' }
    ],
    requeridos: ['delegado', 'salida'],
    grupos: [
      { nombre: 'Antes', items: [
        { t: 'La convocatoria llega a las familias al menos dos días antes, con hora y lugar, y piden confirmación.', nota: 'Por el grupo de familias.' },
        { t: 'Carnés, planilla, control de tarjetas y copia de los documentos de identidad en la carpeta del club, que lleva el delegado.', nota: 'Lecciones L10.1 y L3.3.' },
        { t: 'Si el club organiza el transporte: pagado, con empresa habilitada, contrato y FUEC; carros de familias, con autorizaciones, SOAT y conductor verificado.', nota: 'Lección L5.2.' }
      ] },
      { nombre: 'Durante', items: [
        { t: 'Botiquín completo, hielo o compresas frías y protocolo de emergencias.', nota: 'Lección I4.' },
        { t: 'En días de calor: pausas de hidratación, sombra para el banco, agua del club para quien no trajo y atentos a señales de golpe de calor.', nota: 'Lección I4.' },
        { t: 'Teléfonos de emergencia y fichas de salud en sobre cerrado a cargo de un adulto.', nota: 'Lecciones L5.1 y L6.1.' },
        { t: 'Un adulto del club pide calma a la barra propia y solo el delegado habla con el árbitro.', nota: 'Lección L10.1.' }
      ] },
      { nombre: 'Después', items: [
        { t: 'Lista de quién recoge a cada jugador; nadie se va solo sin autorización escrita de la familia.', nota: 'Lección L4.1.' },
        { t: 'Si una familia no llega, esperan dos adultos del club, se llama a los contactos y, si no aparecen, se avisa al responsable de protección.', nota: 'Nunca un adulto a solas con un jugador.' },
        { t: 'Tarjetas anotadas, informe de lesión el mismo día si hubo una, y material recogido.', nota: 'Lección L5.3; revisar el boletín.' }
      ] }
    ],
    veredicto: r => r.si === r.total ? 'El día de partido está organizado.' : 'Empieza por la salida: que ningún jugador se vaya solo ni se quede con un solo adulto.'
  },

  quiz: [
    {
      q: 'Termina el partido a las 5 p. m. A las 5:45 la mamá de un jugador sub-11 no ha llegado y no contesta. Solo queda el entrenador. ¿Qué es lo correcto?',
      o: [
        ['Llevar al jugador a su casa en la moto del entrenador para no hacerlo esperar.', 0, 'Llevarlo sin autorización y a solas lo expone a él y al entrenador.'],
        ['Esperar en un lugar visible, pedir que otro adulto del club o una familia acompañe, seguir llamando a la familia y a los contactos de emergencia.', 1, 'Correcto: el jugador no queda solo y el entrenador no se queda a solas con él.'],
        ['Dejarlo en la portería del escenario para que espere a su mamá.', 0, 'Un jugador menor de edad no se deja solo.']
      ]
    },
    {
      q: 'Un jugador con dos amarillas en el torneo recibe una tercera el sábado. El siguiente partido es el martes. ¿Quién debe saber que no puede jugar?',
      o: [
        ['Nadie: la liga avisará si está suspendido.', 0, 'La suspensión automática por tres amarillas no necesita notificación (lección L10.1).'],
        ['El delegado, con el control de tarjetas, y el entrenador, antes de armar la convocatoria.', 1, 'Así es: el control de tarjetas evita alinear a un jugador suspendido.'],
        ['Solo el jugador.', 0, 'El club responde por la alineación, no el jugador.']
      ]
    }
  ],

  reto: {
    titulo: 'Partido sin sorpresas',
    texto: 'La lista solo sirve si se usa cada semana.',
    tareas: [
      'Completa la lista con un responsable para cada parte.',
      'Úsala el próximo partido y anota qué faltó.',
      'Arma con las familias la lista de quién recoge a cada jugador.'
    ]
  }
};
