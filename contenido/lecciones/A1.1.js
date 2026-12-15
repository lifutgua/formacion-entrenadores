/** Bloque Administrativo · A1. Identidad del club · Lección 1: El ADN de tu club en una hoja. */
export default {
  id: 'A1.1',
  lead: 'Las familias eligen un club, los patrocinadores apoyan a un club y los entrenadores se quedan en un club por lo que ese club es, no solo por los resultados. Si el club no sabe decir quién es, cada entrenador hace las cosas a su manera. Aquí escribes la identidad de tu club en una sola hoja, con palabras que se puedan ver en la cancha.',
  momentos: { situacion: 1, clave: 6, herramienta: 4, comprueba: 2 },

  situacion: {
    titulo: 'El cartel de la entrada',
    nota: 'Caso ilustrativo; los nombres son ficticios.',
    parrafos: [
      'En la entrada de la cancha de un club de Fonseca hay un cartel que dice: “Formamos personas íntegras con valores y excelencia deportiva”.',
      'Ese sábado, el entrenador de la sub-13 le gritó a un jugador por fallar un pase y protestó cada decisión del árbitro. Al final del partido, una mamá que había llegado hace un mes le dijo al presidente: “El cartel dice una cosa y la cancha otra. Nos vamos para otro club”.'
    ],
    pregunta: {
      titulo: '¿Para qué sirvió el cartel?',
      texto: 'Piensa en qué le faltó a esa frase para guiar al entrenador.'
    }
  },

  tituloClave: 'Una identidad que se ve en la cancha',
  ideas: [
    {
      titulo: 'Las cuatro preguntas de la hoja',
      html: `<ol class="ladder">
          <li><div><h4>¿Por qué existimos?</h4><p>Qué hace el club, con quién y para qué. Escríbelo como se lo contarías a una familia nueva en la cancha.</p></div></li>
          <li><div><h4>¿A quiénes servimos?</h4><p>Edades, barrios o corregimientos, ramas. Un club que dice servir a todos no sabe a quién buscar.</p></div></li>
          <li><div><h4>¿Hacia dónde vamos?</h4><p>Una meta a tres años con un número: jugadores, categorías, una rama femenina, un torneo.</p></div></li>
          <li><div><h4>¿Qué nos hace distintos?</h4><p>Lo que una familia no encuentra en el club de al lado: horarios, acompañamiento escolar, transporte, la calidad de los entrenadores.</p></div></li>
        </ol>`
    },
    {
      titulo: 'Valores que se pueden ver',
      html: `<p>Un valor solo sirve si cualquiera puede ver si se cumple o no. Por eso cada valor va con una conducta concreta.</p>
        <div class="cards">
          <div><h4>Así no</h4><p>“Respeto.” “Disciplina.” “Excelencia.” Todos los clubes los dicen y nadie sabe qué significan en la práctica.</p></div>
          <div><h4>Así sí</h4><p>“Respeto: saludamos al árbitro y al rival antes y después de cada partido, y nadie del club protesta las decisiones.”</p></div>
          <div><h4>Así sí</h4><p>“Compromiso: el que no puede venir avisa antes de las 2 de la tarde por el grupo de su categoría.”</p></div>
        </div>
        <p class="tip">Con tres valores basta. Si son más, nadie los recuerda.</p>`
    },
    {
      titulo: 'Para qué sirve la hoja',
      html: `<ul>
          <li><b>Para elegir entrenadores:</b> en la entrevista, pregúntale cómo viviría cada valor con sus jugadores.</li>
          <li><b>Para hablar con las familias:</b> se entrega en la inscripción y se repasa en la primera reunión (capítulo A7).</li>
          <li><b>Para buscar apoyo:</b> es la primera página del portafolio de patrocinio (capítulo A5).</li>
          <li><b>Para decidir:</b> cuando haya una duda, como aceptar o no un torneo que choca con el colegio, la hoja ayuda a responder.</li>
        </ul>
        <p class="tip">La hoja debe ser coherente con el objeto del club en sus estatutos (lección L2.3). Si el club cambia mucho de rumbo, revisa también los estatutos.</p>`
    }
  ],

  herramienta: {
    tipo: 'identidad',
    titulo: 'Escribe la hoja de identidad',
    intro: 'Hazla con la junta o con otro entrenador del club: es mejor si no la escribe una sola persona. La herramienta te avisa si una frase suena bonita pero no dice nada concreto.'
  },

  quiz: [
    {
      q: '¿Cuál de estos valores sirve de verdad para guiar a los entrenadores de un club?',
      o: [
        ['“Formamos personas íntegras con excelencia.”', 0, 'Suena bien, pero nadie puede ver si se cumple o no.'],
        ['“Respeto: nadie del club protesta las decisiones del árbitro, y saludamos al rival antes y después del partido.”', 1, 'Correcto: dice qué conducta se espera, y cualquiera puede comprobarla.'],
        ['“Ser el mejor club de La Guajira.”', 0, 'Es una aspiración, no un valor, y no dice cómo comportarse.']
      ]
    },
    {
      q: 'El club escribió como meta “crecer y ser un referente”. ¿Cómo la mejorarías?',
      o: [
        ['Así está bien: es ambiciosa.', 0, 'Sin un número y un plazo, no se puede saber si se cumplió.'],
        ['“En 2029, tener 120 jugadores en cinco categorías y una rama femenina sub-15.”', 1, 'Así es: tiene número, plazo y se puede comprobar.'],
        ['“Ganar todos los torneos.”', 0, 'Depende de factores que el club no controla, y no dice nada de la formación.']
      ]
    },
    {
      q: 'Un entrenador nuevo grita y humilla a los jugadores, aunque gana partidos. La hoja del club dice “Respeto: corregimos sin gritos ni burlas”. ¿Qué hace el club?',
      o: [
        ['Nada, porque los resultados son buenos.', 0, 'Si el club no actúa, la hoja pierde todo valor, y además el trato humillante está prohibido (lección L10.3).'],
        ['Hablar con él con la hoja en la mano y acordar cómo corregir sin gritos, con seguimiento.', 1, 'Correcto: la hoja sirve para dar retroalimentación concreta. Si hay maltrato, aplica la ruta de L4.2.'],
        ['Cambiar el valor para que se ajuste a su estilo.', 0, 'Eso le dice a las familias que los valores solo son un cartel.']
      ]
    }
  ],

  reto: {
    titulo: 'Que la hoja salga del papel',
    texto: 'Una identidad que solo está en un cartel no forma a nadie.',
    tareas: [
      'Escribe la hoja con al menos otra persona del club.',
      'Compártela con los entrenadores y pregúntale a cada uno cómo vivirá cada valor en su categoría.',
      'Entrégala a las familias en la próxima inscripción o reunión.'
    ]
  }
};
