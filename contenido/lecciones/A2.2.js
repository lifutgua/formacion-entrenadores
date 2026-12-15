/** Bloque Administrativo · A2. Gestión diaria · Lección 2: Cómo conseguir y negociar canchas. */
export default {
  id: 'A2.2',
  lead: 'Casi ningún club pequeño tiene cancha propia. Entrena donde la alcaldía, un colegio o un vecino le prestan, y ese préstamo suele depender de una llamada o de un favor personal. Aquí aprendes a pedir la cancha por escrito, a ofrecer algo a cambio y a cuidar la relación para que no se pierda cuando cambie el alcalde o el rector.',
  momentos: { situacion: 1, clave: 6, herramienta: 4, comprueba: 2 },

  situacion: {
    titulo: 'La cancha de palabra',
    nota: 'Caso ilustrativo; los nombres son ficticios.',
    parrafos: [
      'Durante tres años, el rector de un colegio de San Juan del Cesar le prestó la cancha a un club los martes y jueves. Era un acuerdo de palabra con el presidente del club.',
      'Llegó un rector nuevo. Encontró la cancha sucia un lunes, no había ningún papel del préstamo y le entregó el horario a otro club que llegó con una carta y una propuesta para pintar las líneas.'
    ],
    pregunta: {
      titulo: '¿Qué hizo distinto el otro club?',
      texto: 'Piensa en qué tenía que ofrecer y qué dejó por escrito.'
    }
  },

  tituloClave: 'Pedir, ofrecer y cuidar',
  ideas: [
    {
      titulo: 'A quién pedir',
      html: `<div class="cards">
          <div><h4>La alcaldía o el ente deportivo municipal</h4><p>Los municipios tienen a su cargo la construcción, administración y mantenimiento de los escenarios deportivos (Ley 181 de 1995, art. 70). Pregunta cómo se asignan los horarios y qué requisitos piden.</p></div>
          <div><h4>Los colegios</h4><p>Muchos tienen cancha libre en las tardes o los fines de semana. En los colegios públicos, el consejo directivo establece el procedimiento para usar las instalaciones en actividades deportivas y recreativas de la comunidad (Decreto 1860 de 1994, art. 23, lit. l). Pregunta por ese procedimiento y pide que el préstamo quede en el acta del consejo: así no depende del rector de turno. A cambio, el club puede abrir cupos para sus estudiantes o apoyar sus eventos.</p></div>
          <div><h4>Empresas, iglesias y juntas de acción comunal</h4><p>A veces tienen espacios que se usan poco. Un comodato o permiso escrito, con duración y causas para terminarlo, les da tranquilidad.</p></div>
          <div><h4>Canchas sintéticas privadas</h4><p>Si el club alquila por horas, pide factura o documento soporte (lección L7.3) y mete el gasto en el presupuesto (capítulo A4).</p></div>
        </div>
        <p class="tip">El reconocimiento deportivo vigente (lección L2.2) abre muchas puertas: es lo primero que piden las entidades públicas.</p>`
    },
    {
      titulo: 'Cómo pedir',
      html: `<ol class="ladder">
          <li><div><h4>Por escrito</h4><p>Una carta corta: quiénes son, cuántos jugadores, qué horario piden, por cuánto tiempo y quién responde. Radícala y guarda la copia con el sello o el correo de recibido.</p></div></li>
          <li><div><h4>Con algo a cambio</h4><p>Aseo, jornadas de mantenimiento, cupos sin costo para niños del barrio o del colegio, apoyo en eventos. Ofrece solo lo que el club puede cumplir.</p></div></li>
          <li><div><h4>Con una reunión</h4><p>Pide que el acuerdo quede en un acta o un permiso escrito a nombre del club, no del presidente ni del entrenador, con horarios, duración, reglas, llaves y a quién avisar si hay daños. Pregunta si piden póliza de responsabilidad civil (lección L5.2).</p></div></li>
        </ol>`
    },
    {
      titulo: 'Cuidar la relación',
      html: `<ul>
          <li>Al menos un adulto responsable del club en cada sesión, que llegue antes y se vaya después de los jugadores, y nunca un solo adulto a solas con un jugador (lección L4.1).</li>
          <li>Si el club abre cupos para estudiantes del colegio, esos niños quedan a su cuidado durante la sesión: autorización de las familias, ficha y las mismas reglas de protección y datos (lecciones L4.1 y L6.1).</li>
          <li>Deja la cancha mejor de lo que la encontraste. Si algo se daña, avisa el mismo día.</li>
          <li>Respeta el horario: si otro grupo entra después, entrega a tiempo.</li>
          <li>Invita a quien presta la cancha a un partido o a la celebración de fin de año, y menciónalo en las redes del club.</li>
          <li>Renueva el permiso antes de que venza, y vuelve a presentarte cuando cambie la administración o la rectoría.</li>
        </ul>
        <p class="tip">Si el escenario tiene riesgos (huecos, arcos sin anclar, poca luz), avísalo por escrito a quien lo administra y no entrenes en la zona peligrosa hasta que se arregle (lección I4).</p>`
    }
  ],

  herramienta: {
    tipo: 'cancha',
    titulo: 'Escribe la carta para pedir la cancha',
    intro: 'Completa los datos y elige qué ofrece el club a cambio. Antes de enviarla, confirma el nombre y el cargo de quien decide.'
  },

  quiz: [
    {
      q: 'El ente deportivo te asignó la cancha los lunes y miércoles. Un lunes llueve, la cancha queda llena de barro y un arco se suelta mientras entrenaban. ¿Qué haces?',
      o: [
        ['Nada: el escenario es responsabilidad del municipio.', 0, 'El municipio lo administra, pero si no avisas, otro grupo puede salir lesionado y el club pierde la confianza.'],
        ['Retirar a los jugadores de esa zona, avisar ese mismo día por escrito a quien administra el escenario y no usar ese arco hasta que lo aseguren.', 1, 'Correcto: proteges a los jugadores y cuidas la relación con quien presta la cancha.'],
        ['Arreglar el arco entre los papás sin decirle a nadie.', 0, 'Un arreglo improvisado puede ser peor. Avisa a quien administra el escenario.']
      ]
    },
    {
      q: '¿Qué propuesta tiene más probabilidades de conseguir la cancha de un colegio?',
      o: [
        ['Una llamada al rector pidiéndole el favor.', 0, 'Un favor de palabra se pierde cuando cambia el rector.'],
        ['Una carta con el reconocimiento deportivo, el horario, un adulto responsable y cupos sin costo para estudiantes del colegio.', 1, 'Así es: es formal, da garantías y ofrece algo concreto a cambio.'],
        ['Ofrecer pagar con lo que se recoja en las mensualidades, sin decir cuánto.', 0, 'Una oferta vaga no da confianza, y el club puede no poder cumplir.']
      ]
    }
  ],

  reto: {
    titulo: 'Cancha con papeles',
    texto: 'El préstamo de la cancha es uno de los activos más valiosos del club. Que no dependa de una persona.',
    tareas: [
      'Escribe la carta y radícala, o actualiza el permiso que ya tienes.',
      'Anota en el mapa de funciones quién lleva la relación con quien presta la cancha, y en el calendario la fecha en que vence el permiso.',
      'Invita a quien presta la cancha a una actividad del club.'
    ]
  }
};
