/** Inducción · Lección 2: El código de conducta del entrenador. */
export default {
  id: 'I2',
  lead: 'Tus jugadores aprenden más de cómo te comportas que de lo que les dices. Esta lección te da los compromisos básicos de un entrenador de formación y los firmas para tu club.',
  momentos: { situacion: 1, clave: 5, herramienta: 2, comprueba: 2 },

  situacion: {
    titulo: 'Sábado, torneo de la liga, sub-15',
    nota: 'Caso ilustrativo; los nombres son ficticios.',
    parrafos: [
      'Van perdiendo 1 a 0. El profe Julián lleva todo el partido protestándole al árbitro. En el descanso, delante del grupo, le dice a Mateo, el lateral:'
    ],
    cita: '“¡Usted es un desastre! Por su culpa vamos perdiendo.”',
    despues: [
      'Al final, varios papás comentan en el chat que el profe “tiene carácter”. Mateo no vuelve al siguiente entrenamiento.'
    ],
    pregunta: {
      titulo: 'Antes de seguir: ¿hubo algún problema?',
      texto: 'No hubo golpes ni groserías graves, pero sí tres faltas a la conducta de un entrenador de formación. ¿Las identificas? Las verás en la idea 1.'
    }
  },

  tituloClave: 'Tres ideas sobre tu conducta',
  ideas: [
    {
      titulo: 'Eres el ejemplo, aunque no quieras',
      html: `<p>Los jugadores copian cómo tratas al árbitro, cómo reaccionas al error y cómo hablas del rival. Las tres faltas del caso:</p>
        <div class="cards">
          <div><h4>Protestar todo al árbitro</h4><p>Enseña que la culpa siempre es de otro y que el respeto depende del marcador.</p></div>
          <div><h4>Humillar a un jugador en público</h4><p>El error se corrige en privado y sobre la acción, no sobre la persona.</p></div>
          <div><h4>Dejar que el resultado mande</h4><p>En formación, el marcador importa menos que el jugador que vuelve el martes.</p></div>
        </div>`
    },
    {
      titulo: 'Los compromisos básicos',
      html: `<p>Un código de conducta no es una lista de buenas intenciones: son compromisos que cualquiera puede ver si se cumplen o no.</p>
        <div class="cards">
          <div><h4>Con los jugadores</h4><p>Trato respetuoso. Corregir la acción, no la persona. Minutos según un criterio claro. Nada de alcohol ni cigarrillo frente a ellos.</p></div>
          <div><h4>Con su seguridad</h4><p>Nunca a solas con un jugador en un espacio cerrado. Mensajes por grupos o con la familia al tanto. Nada de fotos en vestuarios.</p></div>
          <div><h4>Con el juego</h4><p>Respeto al árbitro y al rival. Juego limpio aunque se pierda. Celebrar sin burlarse.</p></div>
          <div><h4>Con el club y las familias</h4><p>Puntualidad, información clara y reserva sobre los datos y la situación de cada jugador.</p></div>
        </div>`
    },
    {
      titulo: 'Un código solo sirve si se conoce',
      html: `<p>Que lo firmes, que lo conozcan tus jugadores y sus familias, y que la directiva actúe cuando alguien no lo cumple.</p>
        <p class="tip"><b>Si tu club no tiene un código escrito:</b> firma el de esta lección y llévalo a la directiva como propuesta. Es el producto de esta lección.</p>
        <p><b>Y cuando te equivoques</b>, que pasará: reconócelo y repara. Un “me equivoqué contigo el sábado, discúlpame” frente al jugador enseña más que cualquier charla.</p>
        <div class="frase"><b>Así se repara un error con un jugador</b><q>El sábado te hablé mal delante de todos y no estuvo bien. Discúlpame. Hablemos de la jugada.</q></div>`
    }
  ],

  herramienta: {
    tipo: 'codigo',
    titulo: 'Firma tu código de conducta',
    intro: 'Lee cada compromiso y márcalo si estás dispuesto a cumplirlo. Cuando los marques todos, firma. Queda guardado en tu cuenta y lo puedes copiar para compartirlo.',
    compromisos: [
      { grupo: 'Con los jugadores', items: [
        'Tratar a todos los jugadores con respeto, sin insultos, apodos ofensivos ni burlas.',
        'Corregir la acción, no a la persona, y hablar en privado los errores graves.',
        'Repartir los minutos con un criterio claro que el grupo conozca.',
        'No consumir alcohol ni cigarrillo frente a los jugadores ni llegar a entrenar bajo sus efectos.'
      ] },
      { grupo: 'Con su seguridad', items: [
        'No quedarme nunca a solas con un jugador en un espacio cerrado.',
        'Comunicarme con los jugadores por grupos o con su familia al tanto.',
        'No tomar fotos ni videos en vestuarios, y publicar imágenes solo con autorización.',
        'Informar de inmediato cualquier sospecha de maltrato o abuso.'
      ] },
      { grupo: 'Con el juego', items: [
        'Respetar al árbitro, al rival y a su cuerpo técnico, gane o pierda.',
        'Promover el juego limpio y celebrar sin humillar al rival.'
      ] },
      { grupo: 'Con el club y las familias', items: [
        'Llegar puntual y avisar con tiempo cualquier cambio.',
        'Guardar reserva sobre los datos personales y la situación de cada jugador.'
      ] }
    ]
  },

  quiz: [
    {
      q: 'Un jugador comete un error que termina en gol del rival. ¿Qué haces?',
      o: [
        ['Lo cambias de inmediato, para que entienda que eso no se puede repetir.', 0, 'Cambiarlo como castigo enseña miedo a equivocarse. Si lo cambias por razones tácticas, explícale después por qué.'],
        ['Lo regañas fuerte una vez para que aprenda, y luego lo animas.', 0, 'El regaño en público pesa mucho más que el ánimo de después. Corrige la acción, en privado o en la siguiente pausa.'],
        ['En la siguiente pausa le dices qué hacer en esa situación, sin señalarlo frente al grupo.', 1, 'Correcto. Corriges la acción, no a la persona, y el jugador sigue con confianza.']
      ]
    },
    {
      q: 'Un jugador de 14 años te escribe por WhatsApp privado a las 10 p. m. para contarte que está muy triste. ¿Qué haces?',
      o: [
        ['Le respondes brevemente, le propones hablar mañana en el entrenamiento y, si notas algo grave, informas a su familia o al responsable del club.', 1, 'Así es. No lo dejas solo, pero tampoco abres una conversación privada de noche. Si hay riesgo para su vida o su integridad, actúa de inmediato: su familia y el 123.'],
        ['Le respondes por privado todo lo que necesite: es lo humano.', 0, 'La intención es buena, pero las conversaciones privadas de noche con un menor te exponen a ti y a él. Responde con límites y lleva la conversación a un espacio visible.'],
        ['No le respondes: un entrenador no debe hablar con jugadores por WhatsApp.', 0, 'Ignorarlo puede dejarlo solo en un mal momento. Responde, pero con límites.']
      ]
    },
    {
      q: 'Tu equipo gana 6 a 0 en el descanso. ¿Qué haces?',
      o: [
        ['Le pides al equipo que deje de atacar para no humillar al rival.', 0, 'Dejar de jugar también es una falta de respeto al rival, y no forma a nadie. Mejor cambia el reto.'],
        ['Das minutos a quienes menos han jugado y propones un reto, como hacer gol solo después de 5 pases.', 1, 'Correcto. Respetas al rival y conviertes el partido en una oportunidad de aprendizaje.'],
        ['Sigues con los titulares: el rival tiene que aprender a competir.', 0, 'En formación, un 12 a 0 no le enseña nada a nadie, y deja sin minutos a quienes más los necesitan.']
      ]
    }
  ],

  reto: {
    titulo: 'Haz público tu compromiso',
    texto: 'Un código que nadie conoce no obliga a nada.',
    tareas: [
      'Firma tu código de conducta en la herramienta.',
      'Compártelo con el grupo de padres o con la directiva del club.',
      'En el próximo partido, pídele a alguien de confianza que observe una sola cosa: cómo te diriges a los jugadores y al árbitro.',
      'Anota lo que te dijo y qué vas a cambiar.'
    ]
  }
};
