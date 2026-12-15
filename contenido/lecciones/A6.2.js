/** Bloque Administrativo · A6. Captación · Lección 2: Cómo organizar una visoría bien hecha. */
export default {
  id: 'A6.2',
  lead: 'Una visoría mal hecha deja malos recuerdos: niños que esperan horas al sol, decisiones que nadie explica y familias que se van molestas. Una visoría bien hecha, en cambio, encuentra jugadores y le da al club buena fama aunque la mayoría no quede. Aquí planeas la visoría de tu club, de la convocatoria al día después.',
  momentos: { situacion: 1, clave: 6, herramienta: 4, comprueba: 2 },

  situacion: {
    titulo: 'Cien niños y un entrenador',
    nota: 'Caso ilustrativo; los nombres son ficticios.',
    parrafos: [
      'Un club de Riohacha anunció una visoría “para todos” por redes. Llegaron cien niños de todas las edades. Había un solo entrenador, no había agua para todos y cobraron 10.000 pesos de inscripción.',
      'A las cuatro horas, el entrenador leyó en voz alta los nombres de los doce escogidos y se fue. Varios niños lloraban y una mamá publicó un video quejándose del club.'
    ],
    pregunta: {
      titulo: '¿Cuántas cosas salieron mal?',
      texto: 'Piensa en la convocatoria, el cobro, el día y el final.'
    }
  },

  tituloClave: 'Antes, durante y después',
  ideas: [
    {
      titulo: 'Antes: una convocatoria clara',
      html: `<p>La visoría sirve para completar los equipos de competencia, que tienen cupos limitados. Las categorías formativas y la escuela del club siguen abiertas para todos (lección A1.1). Por eso, a los que no quedan siempre se les ofrece un lugar donde seguir jugando.</p>
        <ol class="ladder">
          <li><div><h4>A quién y para qué</h4><p>Edades concretas y para qué categorías se busca jugadores. Una visoría “para todos” se desborda. Para niñas, mejor una visoría aparte o con horario propio, con una mujer en el equipo evaluador (lección A6.3).</p></div></li>
          <li><div><h4>Sin costo</h4><p>El club no cobra por probar a nadie (lección A1.1).</p></div></li>
          <li><div><h4>Inscripción previa</h4><p>Con un cupo que el club pueda atender. El acudiente firma la autorización para participar y para el tratamiento de los datos (lección L6.2) y acompaña al jugador, o autoriza por escrito a otro adulto. Pide un contacto de emergencia y pregunta, de forma voluntaria, si el niño tiene alguna condición de salud que el club deba conocer (lección L5.1).</p></div></li>
          <li><div><h4>Póliza</h4><p>Los participantes no son afiliados del club. Confirma que la póliza los cubre durante el evento o toma una póliza temporal (lección L5.2).</p></div></li>
          <li><div><h4>Sin promesas</h4><p>No se promete llevar a nadie a un club profesional ni al exterior (lección L9.3).</p></div></li>
        </ol>`
    },
    {
      titulo: 'Durante: evaluar bien',
      html: `<div class="cards">
          <div><h4>Al menos dos evaluadores</h4><p>Una sola opinión deja por fuera a buenos jugadores y genera desconfianza. Todos los adultos del día, también los voluntarios de apoyo, verificados (lección L4.1).</p></div>
          <div><h4>Criterios escritos</h4><p>Técnica, comprensión del juego, actitud, condición física según la edad y potencial, en una planilla con una escala sencilla.</p></div>
          <div><h4>Que todos jueguen</h4><p>Juegos y partidos reducidos por edades, donde cada niño toque el balón. Nadie se descarta en los primeros diez minutos.</p></div>
          <div><h4>Cuidados del día</h4><p>Horario temprano, agua para todos, sombra, pausas, botiquín (lección I4) y salida con el acudiente o el adulto autorizado (lección A2.3). Que nadie espere horas al sol.</p></div>
        </div>
        <p class="tip">Ten en cuenta la edad relativa: un niño nacido en diciembre puede parecer “menos” que uno nacido en enero del mismo año, solo porque es casi un año menor. Entre los 11 y los 15 años pesa además la maduración: unos ya dieron el estirón y otros no. Mira el potencial, no solo el tamaño.</p>`
    },
    {
      titulo: 'Después: cómo se comunica',
      html: `<ul>
          <li>Nada de leer listas en voz alta frente a todos. Se avisa a cada familia en privado, en la fecha que se anunció.</li>
          <li>A los seleccionados: cuándo empiezan, qué necesitan y qué compromisos tiene el club con ellos.</li>
          <li>A los que no quedan: un agradecimiento, algo concreto en lo que pueden mejorar y una opción, como la escuela de iniciación o la próxima visoría.</li>
          <li>Si un seleccionado está afiliado a otro club, se sigue el proceso de la carta de libertad (lección L3.2): la pide el jugador, por medio de su representante legal, no tiene costo, y la transferencia no se puede pedir mientras se juega un campeonato oficial (lección L3.3). Habla con el otro club: la buena relación con los vecinos también es parte de la imagen del club.</li>
          <li>Las planillas tienen datos de menores y no se publican (lección L6.1). Para evaluar, identifica a cada niño por número. Como regla, las de los seleccionados pasan a su carpeta y las de los demás se destruyen al terminar el proceso, salvo que la familia autorice guardarlas para la próxima visoría.</li>
        </ul>`
    }
  ],

  herramienta: {
    tipo: 'visoria',
    titulo: 'Planea la visoría',
    intro: 'La herramienta arma la convocatoria, el plan del día, la planilla de evaluación y lo que se dice después. Te avisa si algo pone en riesgo a los niños o la imagen del club.'
  },

  quiz: [
    {
      q: 'Para cubrir los gastos de la visoría, un directivo propone cobrar 10.000 pesos de inscripción. ¿Qué respondes?',
      o: [
        ['Está bien: es poco y ayuda con el agua y los árbitros.', 0, 'Cobrar por probar es una de las cosas que el club se comprometió a no hacer (lección A1.1), y aleja a quien no puede pagar.'],
        ['No se cobra por probar; los gastos se cubren con el presupuesto o con un patrocinador del evento.', 1, 'Correcto: la visoría es una inversión del club.'],
        ['Cobrar solo a los que vienen de otros municipios.', 0, 'Sigue siendo cobrar por probar.']
      ]
    },
    {
      q: '¿Cuál es la mejor manera de comunicar los resultados?',
      o: [
        ['Leer la lista de seleccionados al final, frente a todos.', 0, 'Expone a los que no quedan delante de sus compañeros y sus familias.'],
        ['Avisar en privado a cada familia, en la fecha anunciada, y a los que no quedan darles un agradecimiento, algo en qué mejorar y una opción.', 1, 'Así es: el club cuida a todos, también a los que no quedan.'],
        ['Publicar la lista con nombres en las redes del club.', 0, 'Es publicar datos de menores y exponer a los que no quedan (lección L6.1).']
      ]
    },
    {
      q: 'Dos niños de la misma categoría: uno nacido en enero, alto y fuerte; otro nacido en noviembre, más pequeño pero muy hábil con el balón. ¿Qué deberían tener en cuenta los evaluadores?',
      o: [
        ['Que el más grande va a rendir más en los partidos.', 0, 'Eso premia la edad, no el talento: casi un año de diferencia pesa mucho en niños.'],
        ['La edad relativa: mirar la técnica, la comprensión del juego y el potencial, no solo el tamaño.', 1, 'Correcto: muchos jugadores nacidos al final del año se pierden por este error.'],
        ['Que el pequeño espere a crecer y vuelva el próximo año.', 0, 'Puede no volver, y el club pierde a un jugador con potencial.']
      ]
    }
  ],

  reto: {
    titulo: 'Una visoría que deja buena imagen',
    texto: 'La mayoría de los niños no va a quedar. Que todos se vayan con ganas de volver.',
    tareas: [
      'Planea la visoría con la herramienta y consigue al segundo evaluador.',
      'Prepara qué se les dirá a los que no quedan.',
      'Después de la visoría, revisa con el equipo qué mejorar para la próxima.'
    ]
  }
};
