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
          <li><div><h4>Documentos</h4><p>Carnés, planilla y el control de tarjetas para saber quién está suspendido (lección L10.1). El delegado los guarda en una carpeta que no sale del club.</p></div></li>
          <li><div><h4>Traslado</h4><p>Si el club organiza el transporte, autorización de las familias, vehículo habilitado y lista de quién va en cada vehículo (lección L5.2).</p></div></li>
        </ol>`
    },
    {
      titulo: 'Durante el partido',
      html: `<div class="cards">
          <div><h4>Botiquín y hielo</h4><p>Botiquín completo, hielo o compresas frías y el protocolo de emergencias a mano (lección I4).</p></div>
          <div><h4>Hidratación y sombra</h4><p>Agua suficiente para todos y pausas cuando hace mucho calor. En La Guajira, esto no es un detalle.</p></div>
          <div><h4>Fichas médicas</h4><p>Los teléfonos de emergencia y las condiciones de salud de cada jugador, guardados con cuidado (lección L6.1).</p></div>
          <div><h4>Comportamiento</h4><p>Un adulto del club pide calma a la barra propia. El delegado es el único que habla con el árbitro.</p></div>
        </div>`
    },
    {
      titulo: 'Después del partido',
      html: `<ul>
          <li>Ningún jugador se va solo ni con un adulto no autorizado. El club lleva la lista de quién recoge a cada uno.</li>
          <li>Si una familia no llega, se espera con otro adulto del club, nunca a solas con un jugador, y se llama a la familia (lección L4.1).</li>
          <li>El delegado revisa la planilla, anota tarjetas y lesiones, y está atento al boletín.</li>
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
      { id: 'salida', etiqueta: 'Adultos que se quedan hasta que se vaya el último jugador', placeholder: 'Dos nombres' }
    ],
    requeridos: ['delegado', 'salida'],
    grupos: [
      { nombre: 'Antes', items: [
        { t: 'La convocatoria llega a las familias al menos dos días antes, con hora y lugar, y piden confirmación.', nota: 'Por el grupo de familias.' },
        { t: 'Carnés, planilla y control de tarjetas listos en la carpeta del club.', nota: 'Lección L10.1.' },
        { t: 'Si el club organiza el transporte: autorizaciones, vehículo habilitado y lista por vehículo.', nota: 'Lección L5.2.' }
      ] },
      { nombre: 'Durante', items: [
        { t: 'Botiquín completo, hielo o compresas frías y protocolo de emergencias.', nota: 'Lección I4.' },
        { t: 'Agua suficiente para todos y pausas cuando hace calor.', nota: 'Que cada jugador lleve su termo.' },
        { t: 'Teléfonos de emergencia y fichas médicas a mano, guardadas con cuidado.', nota: 'Lección L6.1.' },
        { t: 'Un adulto del club pide calma a la barra propia y solo el delegado habla con el árbitro.', nota: 'Lección L10.1.' }
      ] },
      { nombre: 'Después', items: [
        { t: 'Lista de quién recoge a cada jugador; nadie se va solo ni con un adulto no autorizado.', nota: 'Lección L4.1.' },
        { t: 'Si una familia no llega, esperan dos adultos del club y se llama a la familia.', nota: 'Nunca un adulto a solas con un jugador.' },
        { t: 'Tarjetas, lesiones y novedades anotadas, y material recogido.', nota: 'Revisar el boletín.' }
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
