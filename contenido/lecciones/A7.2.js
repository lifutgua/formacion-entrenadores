/** Bloque Administrativo · A7. Fidelización y familias · Lección 2: Informe de progreso y reunión de padres. */
export default {
  id: 'A7.2',
  lead: 'Muchas familias solo saben de su hijo por lo que ven el domingo: si jugó o no, si ganó o perdió. Un informe de progreso sencillo y una reunión de padres bien llevada les muestran lo que pasa en los entrenamientos y por qué vale la pena seguir. Aquí armas el formato de informe de tu club y la agenda de la reunión.',
  momentos: { situacion: 1, clave: 6, herramienta: 4, comprueba: 2 },

  situacion: {
    titulo: 'Lo que la mamá no sabía',
    nota: 'Caso ilustrativo; los nombres son ficticios.',
    parrafos: [
      'La mamá de un jugador de la sub-11 de un club de Uribia quería sacarlo porque “casi no juega y no está aprendiendo nada”. Antes de decidir, fue a la reunión de padres.',
      'Ahí recibió un informe corto: había mejorado mucho el control del balón, era de los que más ayudaba a sus compañeros y su meta del semestre era el pase con la pierna izquierda. Salió contenta y su hijo siguió en el club.'
    ],
    pregunta: {
      titulo: '¿Qué cambió con el informe?',
      texto: 'Piensa en lo que la mamá veía el domingo y lo que no veía.'
    }
  },

  tituloClave: 'Contarle a la familia lo que no ve',
  ideas: [
    {
      titulo: 'Un informe que se entiende',
      html: `<ol class="ladder">
          <li><div><h4>Corto</h4><p>Una hoja, de tres a seis aspectos. No solo fútbol: la asistencia, la actitud y el trato a los compañeros también cuentan.</p></div></li>
          <li><div><h4>Lo positivo primero</h4><p>Lo que más ha mejorado. Todo jugador tiene algo que ha mejorado.</p></div></li>
          <li><div><h4>Una o dos metas</h4><p>Lo que se va a trabajar, dicho de forma concreta: “el pase con la izquierda”, no “mejorar la técnica”.</p></div></li>
          <li><div><h4>Cómo ayuda la familia</h4><p>Algo sencillo: que llegue a tiempo, que duerma bien antes del partido, que lo anime sin dar instrucciones desde la tribuna.</p></div></li>
          <li><div><h4>Una escala sencilla</h4><p>Para los más pequeños, en palabras (“lo está aprendiendo”, “lo hace bien”); los números invitan a comparar. Para los mayores, una escala de 1 a 4.</p></div></li>
        </ol>
        <p class="tip">Si tu club no tiene tiempo para un informe por jugador cada semestre, empieza con una sola categoría, o con un mensaje corto a cada familia con lo que más ha mejorado su hijo. Cómo evaluar a cada jugador se ve en el bloque Deportivo.</p>`
    },
    {
      titulo: 'Cómo se entrega',
      html: `<ul>
          <li>En privado, a cada familia. Nunca se leen informes en voz alta ni se publican.</li>
          <li>Sin comparaciones ni rankings entre jugadores.</li>
          <li>Si el informe trae algo difícil (muchas faltas, una actitud que preocupa), mejor en una cita, no en una hoja (lección A7.3).</li>
          <li>Los informes son datos de menores: se guardan en la carpeta del jugador con acceso restringido (lecciones L6.1 y A3.2).</li>
          <li>En sub-15 y sub-17, el jugador también lo recibe y lo conversa: es su proceso.</li>
          <li>Si una familia no lee con facilidad, explica el informe en persona o con una nota de voz. Lo importante es que entienda qué mejoró su hijo y en qué lo puede ayudar.</li>
          <li>Los informes se guardan mientras el jugador esté en el club; cuando se va, se le entregan a la familia o se destruyen (lección L6.1).</li>
        </ul>
        <p class="tip">Que los llene el entrenador, por semestre, y que la coordinación deportiva los lea antes de entregarlos, para que no haya comparaciones ni frases que humillen.</p>`
    },
    {
      titulo: 'Una reunión de padres que sirve',
      html: `<div class="cards">
          <div><h4>Cuándo</h4><p>Al inicio de la temporada y una o dos veces más en el año, en un horario en que las familias puedan ir.</p></div>
          <div><h4>Cuánto</h4><p>No más de una hora, con agenda que se envía antes.</p></div>
          <div><h4>De qué se habla</h4><p>Cómo va el grupo, el calendario (lección A2.1), los temas del club. No se habla de ningún jugador en particular. En la reunión de inicio de temporada va lo que se cuenta una vez al año: identidad del club (A1.1), política de pagos (A4.2), reglas de salida y de comunicación (A2.3 y L4.1), ruta de protección y su responsable (L4.3), autorización de datos e imagen (L6.2). En otra, la rendición de cuentas (A4.3).</p></div>
          <div><h4>Lo individual, aparte</h4><p>Quien tenga una inquietud sobre su hijo, pide una cita. Así nadie queda expuesto.</p></div>
          <div><h4>Lo que queda</h4><p>Lista de asistencia, que se guarda en la carpeta del club y no se publica, y un acta corta con los acuerdos (lección A3.1), que se envía a todas las familias.</p></div>
          <div><h4>Para todas las familias</h4><p>Quien no pudo ir recibe un resumen corto, por escrito o en audio. Si muchas familias hablan wayuunaiki, pide a una madre, un padre o un líder de la comunidad que ayude a explicar los temas principales.</p></div>
        </div>`
    }
  ],

  herramienta: {
    tipo: 'informe',
    titulo: 'Arma el formato de informe y la reunión',
    intro: 'Elige los aspectos y la escala: la herramienta arma el formato en blanco que llenarás para cada jugador, y la agenda de la reunión de padres. Los datos de cada jugador no se escriben aquí.'
  },

  quiz: [
    {
      q: 'Un entrenador quiere entregar los informes en la reunión de padres, leyendo en voz alta lo de cada jugador para ahorrar tiempo. ¿Qué le dices?',
      o: [
        ['Está bien si solo lee lo positivo.', 0, 'Aun así compara a unos con otros frente a todos, y deja expuestos a los que tienen menos que decir.'],
        ['Los informes se entregan en privado a cada familia; en la reunión se habla del grupo.', 1, 'Correcto: lo individual va aparte, al final o en cita.'],
        ['Mejor publicarlos en el grupo de WhatsApp para que todos los tengan.', 0, 'Es publicar datos de menores frente a todas las familias (lección L6.1).']
      ]
    },
    {
      q: '¿Cuál de estas metas es mejor para un informe?',
      o: [
        ['“Debe mejorar en general.”', 0, 'No dice qué ni cómo. La familia no sabe en qué ayudar.'],
        ['“Pasar con la pierna izquierda en los juegos de posesión.”', 1, 'Así es: concreta y fácil de seguir.'],
        ['“Tiene que ser como su compañero Andrés.”', 0, 'Comparar con otro jugador es justo lo que no se hace.']
      ]
    },
    {
      q: 'Para la sub-9, el club usa una escala de 1 a 10 en cada aspecto. ¿Qué cambiarías?',
      o: [
        ['Nada: los números son más claros.', 0, 'A esa edad, los números invitan a comparar y a sentirse “el peor”.'],
        ['Una escala en palabras, como “lo está aprendiendo” o “lo hace bien”.', 1, 'Correcto: dice lo mismo sin poner una nota al niño.'],
        ['No hacer informes para los pequeños.', 0, 'Las familias de los pequeños también necesitan saber cómo van sus hijos.']
      ]
    }
  ],

  reto: {
    titulo: 'Que la familia vea lo que pasa',
    texto: 'Una familia que sabe cómo va su hijo es una familia que se queda.',
    tareas: [
      'Arma el formato de informe y llénalo para una categoría.',
      'Convoca la reunión de padres con la agenda de la herramienta.',
      'Entrega los informes en privado y anota las inquietudes que salgan.'
    ]
  }
};
