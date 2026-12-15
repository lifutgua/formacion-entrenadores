/** Bloque Administrativo · A6. Captación · Lección 3: Abrir o fortalecer la rama femenina. */
export default {
  id: 'A6.3',
  lead: 'Cada vez más niñas quieren jugar fútbol, y en muchos municipios de La Guajira no tienen dónde. Abrir una rama femenina no es solo poner un horario más: hay que pensar en la seguridad, en las familias, en las entrenadoras y en que las niñas se sientan bienvenidas. Aquí revisas qué necesita tu club para abrirla o para fortalecerla.',
  momentos: { situacion: 1, clave: 6, herramienta: 4, comprueba: 2 },

  situacion: {
    titulo: 'Tres niñas en un equipo de niños',
    nota: 'Caso ilustrativo; los nombres son ficticios.',
    parrafos: [
      'En un club de Fonseca jugaban tres niñas en la sub-11, junto a veinte niños. No había un lugar para cambiarse, los uniformes eran de talla de niño y algunos compañeros se burlaban cuando fallaban.',
      'A mitad de año, dos de ellas dejaron de ir. La mamá de una le dijo al entrenador que su hija quería seguir jugando, pero que “ahí no se sentía bien”.'
    ],
    pregunta: {
      titulo: '¿Qué podía hacer el club para que se quedaran?',
      texto: 'Piensa en el espacio, el trato y los adultos.'
    }
  },

  tituloClave: 'Que las niñas quieran quedarse',
  ideas: [
    {
      titulo: 'Por dónde empezar',
      html: `<ol class="ladder">
          <li><div><h4>Un grupo propio</h4><p>Aunque sean pocas al principio, un horario o un grupo solo para niñas ayuda a que lleguen más. Muchas se animan cuando ven que no van a ser “la única”.</p></div></li>
          <li><div><h4>Mixto en las edades pequeñas</h4><p>En iniciación, niñas y niños pueden jugar juntos. Para competir, revisa el reglamento de cada torneo: dice si permite equipos mixtos y hasta qué edad.</p></div></li>
          <li><div><h4>Ir a buscarlas</h4><p>Colegios, festivales solo para niñas, invitaciones a las hermanas y amigas de los jugadores. Las primeras jugadoras traen a las siguientes.</p></div></li>
          <li><div><h4>Hablar con las familias</h4><p>Algunas familias dudan. Una reunión para contar cómo se cuida a las niñas, quiénes las entrenan y cómo es el transporte resuelve muchas dudas. Escucha también sus condiciones: muchas familias wayuu y de otras tradiciones tienen ideas propias sobre el vestido, los viajes y el papel de las niñas. Cuando sea pertinente, dialoga con las autoridades o líderes de la comunidad.</p></div></li>
          <li><div><h4>Dónde compiten</h4><p>Una rama sin partidos se desanima pronto. Si en tu zona no hay torneo femenino, organiza festivales con clubes vecinos que tengan niñas y pídele a la liga que abra la categoría: cuantos más clubes lo pidan, más fácil es que la abra.</p></div></li>
        </ol>`
    },
    {
      titulo: 'Lo que hace la diferencia',
      html: `<div class="cards">
          <div><h4>Mujeres adultas</h4><p>Una entrenadora, una asistente o una madre voluntaria verificada (lección L4.1) en cada sesión y en cada viaje. Mientras se consigue, siempre dos adultos verificados y nunca un adulto a solas con una jugadora.</p></div>
          <div><h4>Un lugar para cambiarse</h4><p>Un espacio privado y seguro, y baños en buen estado. Sin celulares ni fotos en el vestuario, y ningún adulto entra mientras las niñas se cambian (lecciones L4.1 y L6.3).</p></div>
          <div><h4>Uniformes que les queden</h4><p>Tallas para niñas, pantalonetas de color oscuro, y la opción de usar licra o pantaloneta larga si lo prefieren.</p></div>
          <div><h4>Respeto</h4><p>Cero burlas, ni de compañeros ni de adultos. Se corrige igual que cualquier falta al reglamento del club (lección L10.3).</p></div>
          <div><h4>Igualdad</h4><p>Mismos horarios buenos, misma cancha, mismo material y misma atención que los niños. También en la plata: uniformes, material e inscripciones de la rama, en el presupuesto como los de los niños (lección A4.1).</p></div>
          <div><h4>Salud</h4><p>Hablar con naturalidad de la menstruación y tener productos de higiene en el botiquín. Que ninguna niña deje de entrenar por vergüenza.</p></div>
        </div>`
    },
    {
      titulo: 'Protección y visibilidad',
      html: `<ul>
          <li>Las reglas de protección aplican igual (lecciones I3 y L4.1): nunca un adulto a solas con una jugadora, comunicación con las familias y no con las jugadoras, y en los viajes, alojamiento separado con una mujer adulta responsable.</li>
          <li>El acoso, también en redes, se atiende con la ruta del club (lección L4.3).</li>
          <li>Las fotos de las jugadoras solo se publican con autorización de sus familias (lecciones L6.2 y L6.3), y solo fotos deportivas: en juego, en grupo, celebrando. Nunca poses o ángulos que las sexualicen, y nunca en el vestuario.</li>
          <li>Hoy la indemnización nacional por formación no aplica al fútbol femenino, pero documenta igual la formación de cada jugadora: las reglas pueden cambiar (lección L9.1).</li>
          <li>Muestra la rama en las redes y en los eventos del club: las niñas que no juegan necesitan ver que pueden.</li>
          <li>Muchas convocatorias y patrocinadores valoran la inclusión de niñas (capítulo A5): la rama femenina también abre puertas.</li>
        </ul>
        <p class="tip">Si tu club no tiene ninguna entrenadora, busca una madre, una exjugadora o una profesora del colegio que quiera acompañar a la rama, verificada como voluntaria (lección L4.1). Si quiere entrenar, necesita inscribirse en el Colegio Colombiano de Entrenamiento Deportivo (COCED; el plazo para ejercer sin inscripción ya terminó, lección L4.1): apóyala en el trámite. Este curso también es para ella.</p>`
    }
  ],

  herramienta: {
    tipo: 'checklist',
    titulo: 'Revisa qué necesita tu club para la rama femenina',
    intro: 'Marca cómo está tu club hoy. Si todavía no tiene rama femenina, la lista te dice por dónde empezar.',
    tituloSalida: 'PLAN PARA LA RAMA FEMENINA',
    campos: [
      { id: 'responsable', etiqueta: 'Quién lidera la rama femenina', placeholder: 'Nombre' },
      { id: 'meta', etiqueta: 'Meta para el próximo año', placeholder: 'Ej.: un grupo de 15 niñas de 8 a 12 años' }
    ],
    requeridos: ['responsable', 'meta'],
    grupos: [
      { nombre: 'Llegar a las niñas', items: [
        { t: 'Hay un horario o un grupo solo para niñas, o un plan para abrirlo.', nota: 'Aunque al principio sean pocas.' },
        { t: 'El club invita a niñas en colegios, festivales y entre las familias del club.', nota: 'Las primeras traen a las siguientes.' },
        { t: 'Se hizo una reunión con las familias para contar cómo se cuida a las niñas y escuchar sus condiciones.', nota: 'Resuelve muchas dudas.' },
        { t: 'Las niñas tienen partidos o festivales al menos una vez al mes.', nota: 'Si no hay torneo, festivales con clubes vecinos.' }
      ] },
      { nombre: 'Condiciones', items: [
        { t: 'En cada sesión y en cada viaje hay al menos una mujer adulta verificada.', nota: 'Mientras tanto, siempre dos adultos verificados (lección L4.1).' },
        { t: 'Quienes entrenan a la rama están inscritos en el COCED.', nota: 'Las acompañantes, verificadas como voluntarias (lección L4.1).' },
        { t: 'Hay un lugar privado para cambiarse y baños en buen estado.', nota: 'Pídelo a quien presta la cancha (lección A2.2).' },
        { t: 'Los uniformes vienen en tallas para niñas.', nota: 'Con opción de licra o pantaloneta larga.' },
        { t: 'Las niñas tienen los mismos horarios, cancha y material que los niños.', nota: 'Revisa el calendario (lección A2.1).' },
        { t: 'El botiquín tiene productos de higiene femenina.', nota: 'Lección I4.' }
      ] },
      { nombre: 'Trato y protección', items: [
        { t: 'Las burlas y el acoso se corrigen con el reglamento del club y, si es grave, con la ruta de protección.', nota: 'Lecciones L10.3 y L4.3.' },
        { t: 'Las fotos de las jugadoras solo se publican con autorización, y solo fotos deportivas.', nota: 'Nunca en el vestuario (lecciones L6.2 y L6.3).' }
      ] }
    ],
    veredicto: r => r.si === r.total ? 'El club tiene las condiciones para que las niñas quieran quedarse.' : 'Empieza por una mujer adulta verificada en cada sesión y un lugar para cambiarse.'
  },

  quiz: [
    {
      q: 'Una niña de 12 años es la única en la sub-13 del club, y en el último viaje tuvo que dormir en el mismo cuarto que el entrenador porque no había otra opción. ¿Qué debió hacer el club?',
      o: [
        ['Nada: el entrenador es de confianza.', 0, 'Un adulto nunca duerme a solas con una jugadora o un jugador, por más confianza que haya (lección L4.1).'],
        ['Prever desde antes una mujer adulta verificada en el viaje y alojamiento separado; si no era posible, que la niña viajara con su familia.', 1, 'Correcto: la protección se planea antes del viaje, no se improvisa.'],
        ['Dejarla en casa la próxima vez.', 0, 'Dejarla por fuera por ser niña es discriminación. El club debe organizarse para que pueda ir.']
      ]
    },
    {
      q: 'El club quiere abrir la rama femenina, pero solo llegan cuatro niñas. ¿Qué haces?',
      o: [
        ['Esperar a tener 15 para empezar.', 0, 'Si no empiezas, no llegan más: las primeras jugadoras traen a las siguientes.'],
        ['Empezar con ellas en un horario propio, invitar a sus amigas y hermanas y hacer un festival para niñas.', 1, 'Así es: se empieza pequeño y se crece.'],
        ['Meterlas en los equipos de niños y cerrar el tema.', 0, 'Puede servir en edades pequeñas, pero sin un espacio propio muchas se van, como en el caso de la lección.']
      ]
    },
    {
      q: 'Las niñas entrenan los viernes a las 2 de la tarde, con el sol más fuerte, porque los mejores horarios son de los niños. ¿Qué dice esto del club?',
      o: [
        ['Es normal: los niños llegaron primero.', 0, 'Llegar primero no da derecho a los mejores horarios.'],
        ['Que no trata igual a la rama femenina. Hay que repartir los horarios, la cancha y el material de forma equitativa.', 1, 'Correcto: la igualdad se ve en el calendario.'],
        ['Que las niñas deben aguantar más.', 0, 'Además de injusto, entrenar a pleno sol es un riesgo para la salud (lección A2.3).']
      ]
    }
  ],

  reto: {
    titulo: 'Un lugar para ellas',
    texto: 'Las niñas que hoy no tienen dónde jugar son las jugadoras que el club puede tener mañana.',
    tareas: [
      'Completa la lista y escoge las dos primeras cosas que vas a mejorar.',
      'Busca a una mujer adulta que acompañe a la rama y verifícala (lección L4.1); si va a entrenar, apóyala con la inscripción en el COCED.',
      'Organiza una sesión o un festival abierto solo para niñas.'
    ]
  }
};
