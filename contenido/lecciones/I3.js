/** Inducción · Lección 3: Protección del menor: señales de alerta y qué hacer. */
export default {
  id: 'I3',
  lead: 'No eres investigador ni psicólogo. Tu trabajo es notar, escuchar bien y avisar a tiempo a quien corresponde. Esta lección te dice cómo, y te deja la ruta de protección de tu club lista.',
  momentos: { situacion: 1, clave: 6, herramienta: 3, comprueba: 2 },

  situacion: {
    titulo: 'Martes, después del entrenamiento de la sub-11',
    nota: 'Caso ilustrativo; los nombres son ficticios.',
    parrafos: [
      'Sofía, de 10 años, siempre era la primera en llegar. Hace tres semanas llega tarde, casi no habla con nadie y se pone nerviosa cuando cierta persona viene a recogerla.',
      'Hoy, mientras recoges los conos, se te acerca y te dice en voz baja:'
    ],
    cita: '“Profe, ¿le puedo contar algo, pero no le dice a nadie?”',
    pregunta: {
      titulo: 'Antes de seguir: ¿qué le respondes?',
      texto: 'La respuesta más natural, “claro, no le digo a nadie”, es justamente la que no debes dar. En esta lección verás por qué y qué decir en su lugar.'
    }
  },

  tituloClave: 'Cuatro ideas para proteger a tus jugadores',
  ideas: [
    {
      titulo: 'Las señales de alerta',
      html: `<p>Pasas muchas horas con tus jugadores: a veces eres el primer adulto que nota que algo anda mal.</p>
        <div class="cards">
          <div><h4>Cambios bruscos</h4><p>Tristeza, aislamiento, agresividad o un bajón repentino que no tiene explicación.</p></div>
          <div><h4>Miedo a una persona</h4><p>Rechazo o nervios ante alguien en particular, o miedo a volver a la casa.</p></div>
          <div><h4>Lesiones sin explicación</h4><p>Moretones o heridas repetidas, con explicaciones que no cuadran.</p></div>
          <div><h4>Conductas que no son de su edad</h4><p>Lenguaje o comportamientos sexuales que no corresponden a su edad.</p></div>
          <div><h4>Secretos con un adulto</h4><p>Regalos, dinero o mensajes de un adulto que le pide guardar secretos.</p></div>
          <div><h4>Descuido evidente</h4><p>Hambre frecuente, cansancio extremo o falta de cuidado básico.</p></div>
        </div>
        <p class="tip">Una señal sola no prueba nada. Varias señales juntas, o lo que el propio jugador te cuente, sí son motivo para avisar.</p>`
    },
    {
      titulo: 'Si un jugador te cuenta algo',
      html: `<ol class="ladder">
          <li><div><h4>Escucha con calma, en un lugar visible</h4><p>No muestres alarma ni rabia. Déjalo hablar a su ritmo.</p></div></li>
          <li><div><h4>Créele y dile que hizo bien</h4><em>“Hiciste muy bien en contármelo.”</em></div></li>
          <li><div><h4>No prometas guardar el secreto</h4><em>“Te escucho. Si es algo que te pone en riesgo, voy a tener que contárselo a quien pueda ayudarte, siempre para cuidarte.”</em></div></li>
          <li><div><h4>No interrogues ni investigues</h4><p>No pidas detalles ni confrontes a la persona señalada. Investigar es trabajo de las autoridades.</p></div></li>
          <li><div><h4>Escribe lo que te dijo</h4><p>Con sus mismas palabras, con fecha y hora, sin agregar tus opiniones.</p></div></li>
          <li><div><h4>Avisa el mismo día</h4><p>Al responsable de protección del club y a las autoridades. Si hay peligro inmediato, primero el 123.</p></div></li>
        </ol>`
    },
    {
      titulo: 'Las reglas de oro para prevenir',
      html: `<p>Estas reglas protegen a tus jugadores y también te protegen a ti de malentendidos y acusaciones falsas.</p>
        <div class="cards">
          <div><h4>Nunca a solas</h4><p>Ni en un espacio cerrado ni en un carro. Si tienes que hablar a solas con un jugador, hazlo a la vista de otros.</p></div>
          <div><h4>Mensajes a la vista</h4><p>Comunícate por grupos o con la familia al tanto. Nada de conversaciones privadas de noche.</p></div>
          <div><h4>Vestuarios</h4><p>Ningún adulto entra mientras se cambian, salvo una emergencia. Nada de celulares ahí.</p></div>
          <div><h4>Fotos y videos</h4><p>Solo con autorización de la familia y nunca en vestuarios ni en situaciones íntimas.</p></div>
          <div><h4>Transporte</h4><p>Ningún adulto lleva solo a un jugador sin autorización de su familia.</p></div>
          <div><h4>Contacto físico</h4><p>Solo el necesario para enseñar o atender una lesión, y explicado antes.</p></div>
        </div>`
    },
    {
      titulo: 'A quién acudir',
      html: `<p><b>Dentro del club:</b> el responsable de protección. Si tu club no tiene uno, acude al presidente o a la directiva, y propón que se designe una persona para este tema.</p>
        <p><b>Fuera del club:</b></p>
        <div class="cards">
          <div><h4>ICBF · línea 141</h4><p>Gratuita, en todo el país, para reportar cualquier sospecha de maltrato o abuso contra un menor.</p></div>
          <div><h4>Policía · 123</h4><p>Si el jugador está en peligro inmediato.</p></div>
          <div><h4>Comisaría de Familia</h4><p>La de tu municipio, para orientación y medidas de protección.</p></div>
        </div>
        <div class="oscuro"><h4>No necesitas pruebas para reportar</h4><ul>
          <li>Basta con una sospecha razonable. Confirmar o descartar es trabajo de las autoridades.</li>
          <li>Reportar no es acusar: es pedir que alguien con la preparación adecuada revise la situación.</li>
          <li>Guarda reserva: comenta el caso solo con quienes deben actuar, nunca en grupos ni con otros padres.</li>
        </ul></div>`
    }
  ],

  herramienta: {
    tipo: 'proteccion',
    titulo: 'Arma la ruta de protección de tu club',
    intro: 'Llena los datos de tu club y tu municipio. Queda una ruta clara para ti y para cualquier entrenador del club, lista para copiar y compartir.'
  },

  quiz: [
    {
      q: 'Sofía te dice: “¿Le puedo contar algo, pero no le dice a nadie?”. ¿Qué respondes?',
      o: [
        ['“Claro, te lo prometo. Puedes confiar en mí.”', 0, 'Si después tienes que avisar, rompes la promesa y su confianza. Y si la cumples, la dejas desprotegida.'],
        ['“Mejor cuéntaselo a tu mamá, ella sabrá qué hacer.”', 0, 'Puede que el problema esté en la casa, o que no se atreva a contarlo allá. Si te eligió a ti, escúchala.'],
        ['“Claro que te escucho. Si es algo que te pone en riesgo, voy a tener que contarlo a quien pueda ayudarte, siempre para cuidarte.”', 1, 'Correcto. La escuchas sin hacer una promesa que no podrías cumplir.']
      ]
    },
    {
      q: 'Por segunda vez, un jugador llega con moretones en los brazos y dice que “se cayó”. ¿Qué haces?',
      o: [
        ['Anotas lo que viste y lo que te dijo, y lo informas el mismo día al responsable de protección o al ICBF.', 1, 'Así es. No necesitas certeza: dos episodios sin una explicación clara son motivo suficiente para avisar.'],
        ['Hablas directamente con el papá para pedirle una explicación.', 0, 'Si el riesgo está en la casa, confrontar a la familia puede empeorar la situación del jugador. Deja eso a las autoridades.'],
        ['Esperas a ver si vuelve a pasar, para estar seguro antes de decir algo.', 0, 'Esperar a estar seguro puede ser demasiado tarde. Para reportar basta una sospecha razonable.']
      ]
    },
    {
      q: 'Termina el entrenamiento, el papá de un jugador llega tarde y te quedas solo con el muchacho. ¿Qué haces?',
      o: [
        ['Lo llevas en tu carro a la casa para que no tenga que esperar.', 0, 'Un adulto solo con un menor en un carro, sin autorización de la familia, es justo lo que las reglas de oro buscan evitar.'],
        ['Esperas con él en un lugar abierto y visible, y avisas a su familia o a otro adulto del club.', 1, 'Correcto. Lo cuidas sin exponerlo ni exponerte.'],
        ['Te vas: tu horario ya terminó y el responsable es el papá.', 0, 'Dejarlo solo lo pone en riesgo. Espera con él en un lugar visible hasta que llegue alguien.']
      ]
    }
  ],

  reto: {
    titulo: 'Deja lista la ruta de tu club',
    texto: 'El día que la necesites no habrá tiempo de averiguar a quién llamar.',
    tareas: [
      'Llena la ruta de protección con los datos de tu club y tu municipio.',
      'Averigua quién es el responsable de protección del club. Si no hay, propón a la directiva que designe a alguien.',
      'Guarda en tu celular la línea 141 del ICBF y el teléfono de la Comisaría de Familia de tu municipio.',
      'Escoge una regla de oro que hoy no cumplas del todo y cámbiala esta semana.'
    ]
  }
};
