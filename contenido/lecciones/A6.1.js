/** Bloque Administrativo · A6. Captación · Lección 1: Escuela de iniciación como semillero. */
export default {
  id: 'A6.1',
  lead: 'Los clubes que se sostienen en el tiempo no esperan a que los jugadores lleguen a la sub-13: los reciben desde pequeños, en una escuela de iniciación donde lo importante es jugar y disfrutar. Esa escuela es el semillero del club y, bien hecha, también lo acerca a las familias del barrio. Aquí planeas la de tu club.',
  momentos: { situacion: 1, clave: 6, herramienta: 4, comprueba: 2 },

  situacion: {
    titulo: 'La sub-11 que no se pudo armar',
    nota: 'Caso ilustrativo; los nombres son ficticios.',
    parrafos: [
      'Un club de Barrancas tenía buenas categorías sub-15 y sub-17, pero cada año le costaba más armar la sub-11: los niños de esa edad ya estaban en otros clubes o habían dejado el fútbol.',
      'El club vecino había abierto tres años antes una escuela para niños y niñas de 5 a 8 años los sábados en la mañana. Ahora tenía lista de espera en todas sus categorías.'
    ],
    pregunta: {
      titulo: '¿Qué tenía el club vecino que este no?',
      texto: 'Piensa en de dónde salen los jugadores de las categorías.'
    }
  },

  tituloClave: 'Una escuela para jugar',
  ideas: [
    {
      titulo: 'Para qué sirve una escuela de iniciación',
      html: `<div class="cards">
          <div><h4>Para los niños</h4><p>Jugar, moverse, aprender a manejar el balón y hacer amigos, en un lugar seguro.</p></div>
          <div><h4>Para el club</h4><p>Los jugadores de las categorías de mañana, que ya conocen el club y sus valores (lección A1.1).</p></div>
          <div><h4>Para las familias</h4><p>Conocer el club con poco compromiso. Muchos padres y madres que llegan por la escuela terminan siendo voluntarios.</p></div>
        </div>`
    },
    {
      titulo: 'Cómo se organiza',
      html: `<ol class="ladder">
          <li><div><h4>Edades y horario</h4><p>Como ejemplo, de 5 a 8 años, una o dos veces por semana, en un horario que no choque con el colegio ni con el calor: en La Guajira, temprano en la mañana o al final de la tarde (lección A2.3). Niñas y niños juntos: una escuela mixta desde los 5 años es la mejor puerta de entrada a la rama femenina (lección A6.3).</p></div></li>
          <li><div><h4>Adultos suficientes</h4><p>Siempre al menos dos adultos verificados (lección L4.1). Como referencia, no más de 10 a 12 niños por adulto, y menos con los de 5 y 6 años (por ejemplo, 8 por adulto): los pequeños necesitan atención. El bloque Deportivo profundiza en cómo organizar los grupos.</p></div></li>
          <li><div><h4>Juego, no competencia</h4><p>Juegos con balón y partidos reducidos donde todos juegan el mismo tiempo. Sin tablas de posiciones ni gritos desde la tribuna. El método de entrenamiento se ve en el bloque Deportivo.</p></div></li>
          <li><div><h4>Costo e inclusión</h4><p>Una cuota baja o una cuota social, y siempre una forma de entrar para quien no puede pagar (lección A4.2).</p></div></li>
          <li><div><h4>Afiliados o participantes</h4><p>Decide si los niños de la escuela se afilian al club, con los requisitos de la lección L3.2 (solicitud del acudiente, documento, certificado de EPS y certificado médico, y aviso a la entidad de deportes del municipio en cinco días), o si participan en un programa del club. En los dos casos, pide la inscripción con las autorizaciones de la familia y confirma que la póliza los cubre expresamente (lección L5.2).</p></div></li>
          <li><div><h4>Antes de empezar</h4><p>Inscripción solo con los datos necesarios (lección L6.1); la ficha de salud sigue siendo voluntaria (lección L5.1). Póliza, botiquín y lista de quién recoge a cada niño (lección A2.3).</p></div></li>
        </ol>`
    },
    {
      titulo: 'De la escuela a las categorías',
      html: `<ul>
          <li>Define desde el inicio cuándo pasa un niño a la primera categoría del club: por año de nacimiento, que es como se definen las categorías (lección L3.3), no por talento.</li>
          <li>Que el entrenador de la categoría conozca a los niños antes del paso, por ejemplo en una sesión conjunta.</li>
          <li>Habla con la familia: qué cambia (horarios, cuota, partidos) y qué se mantiene.</li>
          <li>Da a conocer la escuela en colegios, jardines, juntas de acción comunal y entre las familias del club. Un festival abierto de iniciación es la mejor vitrina.</li>
        </ul>
        <p class="tip">Si tu club no tiene entrenadores para una escuela, empieza con una sesión los sábados, con un entrenador y un padre o una madre verificados como voluntarios.</p>`
    }
  ],

  herramienta: {
    tipo: 'semillero',
    titulo: 'Planea la escuela de iniciación',
    intro: 'Escribe cómo funcionaría la escuela de tu club. La herramienta te avisa si hay pocos adultos para el número de niños o si la escuela se está pensando para competir.'
  },

  quiz: [
    {
      q: 'La escuela tiene 30 niños de 5 a 8 años y un solo entrenador. ¿Qué es lo primero que cambias?',
      o: [
        ['Nada: si los niños se divierten, está bien.', 0, 'Un solo adulto no puede atender una lesión sin dejar al grupo solo, y queda expuesto a estar a solas con un niño.'],
        ['Sumar adultos verificados hasta tener uno por cada 10 a 12 niños (aquí, al menos tres), o bajar el cupo.', 1, 'Correcto: al menos dos adultos siempre, y grupos que cada adulto pueda atender (lección L4.1).'],
        ['Sumar un segundo adulto: con eso ya se cumple la regla de los dos adultos.', 0, 'Se cumple la regla de no estar a solas, pero quedan 15 niños por adulto, más de lo que la lección recomienda.']
      ]
    },
    {
      q: 'Un directivo propone inscribir la escuela en un torneo para niños de 6 años, con tabla de posiciones y premiación al campeón. ¿Qué respondes?',
      o: [
        ['Buena idea: así se acostumbran a competir.', 0, 'En iniciación, lo importante es que jueguen y quieran volver. La presión por ganar aleja a muchos.'],
        ['Mejor festivales donde todos juegan el mismo tiempo, sin tablas ni campeones.', 1, 'Así es: el festival mantiene el juego y quita la presión del resultado.'],
        ['Llevar solo a los mejores.', 0, 'Dejar a otros por fuera a esa edad contradice el propósito de la escuela.']
      ]
    },
    {
      q: '¿Cómo debería pasar un niño de la escuela a la primera categoría?',
      o: [
        ['Cuando el entrenador vea que es bueno.', 0, 'Pasar por talento deja atrás a los que maduran más tarde, que muchas veces terminan siendo buenos jugadores.'],
        ['Por edad, con una sesión conjunta antes y una conversación con la familia sobre lo que cambia.', 1, 'Correcto: un paso claro, igual para todos y acompañado.'],
        ['Cuando la familia lo pida.', 0, 'La familia debe participar, pero el criterio tiene que ser claro e igual para todos.']
      ]
    }
  ],

  reto: {
    titulo: 'Sembrar para mañana',
    texto: 'La escuela de hoy son las categorías de dentro de tres años.',
    tareas: [
      'Planea la escuela con la junta y busca los adultos verificados que hagan falta.',
      'Revisa que la póliza cubra a los niños de la escuela.',
      'Escoge cómo la vas a dar a conocer y pon la fecha de inicio en el calendario.'
    ]
  }
};
