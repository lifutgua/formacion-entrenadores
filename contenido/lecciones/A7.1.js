/** Bloque Administrativo · A7. Fidelización y familias · Lección 1: Por qué se van los jugadores. */
export default {
  id: 'A7.1',
  lead: 'Conseguir un jugador nuevo cuesta mucho más que conservar al que ya está. Y casi nunca se van de un día para otro: antes hay señales que nadie leyó. En esta lección aprendes a medir cuántos jugadores siguen en tu club, a averiguar por qué se van y a actuar antes de perderlos.',
  momentos: { situacion: 1, clave: 6, herramienta: 4, comprueba: 2 },

  situacion: {
    titulo: 'La sub-13 que se fue desinflando',
    nota: 'Caso ilustrativo; los nombres son ficticios.',
    parrafos: [
      'En febrero, la sub-13 de un club de Maicao arrancó con 25 jugadores. En octubre quedaban 14. El entrenador decía que “los muchachos se aburren” y la junta pensaba que era por la cuota.',
      'La tesorera llamó a seis familias. Cuatro dijeron lo mismo: sus hijos casi no jugaban y nadie les había explicado por qué. Ninguna mencionó la plata.'
    ],
    pregunta: {
      titulo: '¿Qué habría pasado si nadie llama?',
      texto: 'Piensa en qué habría decidido la junta con lo que creía saber.'
    }
  },

  tituloClave: 'Medir, preguntar y actuar a tiempo',
  ideas: [
    {
      titulo: 'Por qué se van',
      html: `<p>Los motivos se repiten en casi todos los clubes. Algunos dependen del club y se pueden cambiar; otros no.</p>
        <div class="cards">
          <div><h4>Dependen del club</h4><p>Pocos minutos sin explicación, un entrenador que grita o humilla, burlas de los compañeros, entrenamientos aburridos, un costo que la familia no puede pagar.</p></div>
          <div><h4>Se pueden conversar</h4><p>Horarios que chocan con el colegio, distancia o transporte, presión de las tareas y los exámenes.</p></div>
          <div><h4>No dependen del club</h4><p>Una mudanza, un cambio de interés que es normal con la edad. Ahí lo importante es despedirse bien.</p></div>
        </div>
        <p class="tip">En la adolescencia, sobre todo de los 13 a los 15 años, muchos jugadores dejan el deporte. Que el jugador sienta que aprende, que juega y que tiene amigos en el equipo pesa más que ganar. Las niñas dejan el deporte en mayor proporción que los niños: lo que las hace quedarse se ve en la lección A6.3.</p>`
    },
    {
      titulo: 'Medir y preguntar',
      html: `<ol class="ladder">
          <li><div><h4>Cuenta</h4><p>Cuántos jugadores tenía cada categoría al inicio y cuántos siguen. Con la lista de asistencia (lección A3.1) basta. Los que pasaron a otra categoría del club no son salidas, y las mudanzas se cuentan aparte, porque no dependen del club. Si una categoría pierde muchos más que las otras, el problema está ahí.</p></div></li>
          <li><div><h4>Pregunta</h4><p>Llama a las familias que se fueron poco después de la salida, antes de suprimir sus datos de contacto (lección L6.1). Pregunta si tienen unos minutos y, si no quieren hablar, agradece y no insistas. No es para convencerlas, sino para aprender: “¿qué fue lo que más pesó?”. Que llame alguien distinto al entrenador, para que puedan hablar con libertad.</p></div></li>
          <li><div><h4>Cuenta los motivos, no los nombres</h4><p>Para el diagnóstico solo importa cuántos se fueron por cada motivo. Los comentarios de una familia sobre un entrenador se tratan con reserva.</p></div></li>
          <li><div><h4>Actúa sobre lo que depende del club</h4><p>Empieza por el motivo más frecuente que el club puede cambiar. Por ejemplo, si son los pocos minutos, el club puede escribir un criterio de minutos para las categorías formativas: cuánto juega como mínimo cada jugador convocado, según su edad, y qué se tiene en cuenta (asistencia, actitud). Se explica a las familias al inicio de la temporada. El método para repartir los minutos se ve en el bloque Deportivo.</p></div></li>
        </ol>
        <p>Cuando un jugador se va, actualiza el listado de afiliados del club (lección L3.2) y suprime los datos que ya no se necesitan (lección L6.1).</p>
        <p class="tip">No esperes a que se vayan para preguntar: una vez al año, una encuesta corta y anónima a las familias (tres o cuatro preguntas: qué les gusta, qué cambiarían, si recomendarían el club) muestra los problemas a tiempo.</p>`
    },
    {
      titulo: 'Las señales antes de que se vaya',
      html: `<ul>
          <li>Dos faltas seguidas sin aviso (lección A3.1).</li>
          <li>Llega tarde, no quiere jugar, se aísla del grupo.</li>
          <li>La familia deja de responder o se atrasa en la cuota sin decir nada (lección A4.2).</li>
          <li>Frases como “ya no me gusta” o “el profe no me tiene en cuenta”.</li>
        </ul>
        <p>Ante una señal, el entrenador habla con el jugador y alguien del club llama a la familia esa misma semana. Muchas salidas se evitan con una conversación a tiempo.</p>
        <p class="tip">Si el jugador cuenta que lo tratan mal un adulto o sus compañeros, ya no es solo un tema de permanencia: aplica el reglamento del club (lección L10.3) y, si hay maltrato, la ruta de protección (lecciones I3 y L4.3).</p>`
    }
  ],

  herramienta: {
    tipo: 'permanencia',
    titulo: 'Haz el diagnóstico de permanencia',
    intro: 'Escribe cuántos jugadores tenía cada categoría al inicio y cuántos siguen, y cuántos se fueron por cada motivo. Solo cifras, sin nombres. La herramienta calcula, ordena los motivos y propone qué hacer.'
  },

  quiz: [
    {
      q: 'En el caso de la lección, la junta pensaba bajar la cuota para que no se fueran más jugadores. ¿Qué le faltaba antes de decidir?',
      o: [
        ['Nada: la cuota siempre es el motivo principal.', 0, 'En el caso, ninguna de las familias que respondieron mencionó la plata. Bajar la cuota no habría resuelto nada.'],
        ['Preguntar a las familias que se fueron y contar los motivos.', 1, 'Correcto: sin preguntar, el club actúa sobre lo que cree, no sobre lo que pasa. Aquí, la acción era un criterio de minutos escrito y explicado a las familias.'],
        ['Comparar con otros clubes del municipio.', 0, 'Puede servir, pero no reemplaza preguntarle a sus propias familias.']
      ]
    },
    {
      q: 'Un jugador de la sub-15 faltó a los dos últimos entrenamientos sin avisar. ¿Qué haces?',
      o: [
        ['Esperar a la tercera falta para estar seguro.', 0, 'Dos faltas seguidas sin aviso ya son la señal. Si el equipo entrena dos veces por semana, a la tercera lleva casi dos semanas sin venir.'],
        ['Escribirle en el grupo del equipo para que todos vean que se le extraña.', 0, 'Exponerlo frente al grupo puede empeorar las cosas, y la comunicación del club es con la familia.'],
        ['Llamar a la familia esa semana para saber qué pasa, y hablar con el jugador cuando vuelva.', 1, 'Así es: una conversación a tiempo evita muchas salidas.']
      ]
    },
    {
      q: '¿Quién es mejor para llamar a las familias que se fueron?',
      o: [
        ['El entrenador de la categoría, porque conoce al jugador.', 0, 'Si el motivo tiene que ver con el entrenador, la familia no lo va a decir.'],
        ['Alguien del club distinto al entrenador, que escuche sin defenderse y anote solo el motivo.', 1, 'Correcto: así la familia puede hablar con libertad.'],
        ['Nadie: es mejor no incomodar a la familia.', 0, 'Una llamada respetuosa casi nunca incomoda, y es la única forma de saber qué pasó.']
      ]
    }
  ],

  reto: {
    titulo: 'Saber por qué se van',
    texto: 'Lo que no se mide no se puede mejorar.',
    tareas: [
      'Cuenta cuántos jugadores siguen en cada categoría desde el inicio del año.',
      'Llama al menos a tres familias que se fueron y anota solo el motivo.',
      'Elige una acción sobre el motivo más frecuente que dependa del club.'
    ]
  }
};
