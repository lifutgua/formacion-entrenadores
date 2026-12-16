/** Bloque Legal · L1. El club dentro del fútbol colombiano · Lección 1: Quién es quién en el fútbol colombiano. */
export default {
  id: 'L1.1',
  lead: 'Ministerio, instituto departamental, alcaldía, liga, Difútbol, Federación… Cada una cumple un papel distinto con tu club. Al final te llevas el mapa de las entidades que te tocan, con sus contactos.',
  momentos: { situacion: 1, clave: 5, herramienta: 2, comprueba: 2 },

  situacion: {
    titulo: 'Tres llamadas en una misma semana',
    nota: 'Caso ilustrativo; los nombres son ficticios.',
    parrafos: [
      'Rafael dirige una escuela de fútbol en su barrio con 40 jugadores, de la sub-9 a la sub-15. El lunes, un papá le pregunta si el club “está legal”. El miércoles, la alcaldía anuncia apoyos para clubes “con reconocimiento vigente”. El viernes, otro entrenador le dice que para jugar el torneo de la liga hay que “estar afiliado a Difútbol”.',
      'Rafael no sabe a quién llamar primero. Llama a la liga para pedir el reconocimiento, y en la liga le explican que eso no lo dan ellos.'
    ],
    pregunta: {
      titulo: '¿A quién habrías llamado tú?',
      texto: 'Antes de seguir, piensa: ¿quién le da el reconocimiento a un club? ¿Quién organiza el torneo oficial? ¿Son la misma entidad?'
    }
  },

  tituloClave: 'Dos líneas que se cruzan en tu club',
  ideas: [
    {
      titulo: 'La línea del Estado: reconoce, vigila y apoya',
      html: `<p>La Ley 181 de 1995 creó el <b>Sistema Nacional del Deporte</b>: el conjunto de entidades públicas y privadas que organizan el deporte en el país. En la parte pública hay tres niveles:</p>
        <ol class="ladder">
          <li><div><h4>Ministerio del Deporte</h4><p>Dirige el sector en todo el país. Antes se llamaba Coldeportes; la Ley 1967 de 2019 lo convirtió en ministerio. Es quien fija los requisitos para los clubes: hoy están en su Resolución 410 de 2026.</p></div></li>
          <li><div><h4>Instituto Departamental del Deporte de La Guajira (IDDG)</h4><p>Es el ente deportivo del departamento: apoya programas y competencias en La Guajira.</p></div></li>
          <li><div><h4>El ente deportivo de tu municipio o distrito</h4><p>El instituto o la oficina de deportes de la alcaldía municipal o distrital (Riohacha es distrito). <b>Es el que le da el reconocimiento deportivo a tu club</b>, a nombre del alcalde.</p></div></li>
        </ol>
        <p class="tip">Si en tu municipio no hay instituto de deportes, el trámite lo hace la dependencia de la alcaldía que maneja el deporte. Pregunta en la alcaldía quién otorga el reconocimiento deportivo.</p>
        <p>Hay una cuarta entidad del Estado que el club puede necesitar: la <b>Gobernación de La Guajira</b>, que otorga la personería jurídica a los clubes que la necesitan (lección L2.3). Es un trámite distinto del reconocimiento deportivo.</p>`
    },
    {
      titulo: 'La línea del fútbol: organiza la competencia oficial',
      html: `<p>La parte privada son los organismos deportivos, que funcionan en escalera:</p>
        <div class="cards">
          <div><h4>Tu club</h4><p>Se afilia a la liga de su departamento.</p></div>
          <div><h4>La liga departamental</h4><p>En La Guajira es la Liga de Fútbol de La Guajira (LIFUTGUA). Por ley, solo puede haber una liga por deporte en cada departamento. La liga también tiene sus propias obligaciones: reconocimiento deportivo y personería jurídica.</p></div>
          <div><h4>Federación Colombiana de Fútbol</h4><p>Tiene dos divisiones: <b>Dimayor</b> (fútbol profesional) y <b>Difútbol</b> (fútbol aficionado y juvenil). La Federación es miembro de la CONMEBOL y de la FIFA.</p></div>
        </div>
        <p>Por eso, cuando alguien dice “hay que estar en Difútbol”, en la práctica tu club llega a los torneos oficiales a través de la liga: la liga es la puerta de entrada.</p>`
    },
    {
      titulo: 'Tu club necesita las dos líneas',
      html: `<p>Las dos líneas piden cosas distintas y no se reemplazan:</p>
        <ul>
          <li><b>Sin reconocimiento deportivo</b> (alcaldía), el club no existe para el Sistema Nacional del Deporte: no accede a los beneficios que exigen reconocimiento vigente.</li>
          <li><b>Sin afiliación a la liga</b>, el club no juega los torneos oficiales ni inscribe jugadores en ellos.</li>
        </ul>
        <p class="tip">Regla práctica: <b>papeles del club → alcaldía</b>; <b>competencia y jugadores → liga</b>; <b>plata pública y contratos → personería jurídica (Gobernación)</b>. Si dudas a quién llamar, empieza por esa pregunta.</p>`
    }
  ],

  herramienta: {
    tipo: 'mapa',
    titulo: 'Arma el mapa de entidades de tu club',
    intro: 'Llena los contactos de las entidades que te tocan: las del deporte y las de la ruta de protección de tu municipio (ICBF, comisaría de familia, Policía de Infancia y Adolescencia). Te queda un mapa para tener en el celular y saber a quién llamar en cada caso.'
  },

  quiz: [
    {
      q: 'Rafael necesita el reconocimiento deportivo para su club. ¿A quién debe pedirlo?',
      o: [
        ['A la Liga de Fútbol de La Guajira, porque es la autoridad del fútbol en el departamento.', 0, 'La liga organiza la competencia y afilia clubes, pero no otorga el reconocimiento deportivo.'],
        ['Al Ministerio del Deporte, porque fija los requisitos de los clubes.', 0, 'El Ministerio fija las reglas, pero el trámite de un club municipal se hace en el municipio.'],
        ['Al alcalde de su municipio, a través del ente deportivo municipal.', 1, 'Correcto. El reconocimiento de los clubes lo otorga el alcalde por medio de la entidad de deportes del municipio.']
      ]
    },
    {
      q: 'Un club de Maicao quiere inscribir su sub-15 en el torneo oficial. ¿Cuál es el camino correcto?',
      o: [
        ['Afiliarse a la liga del departamento e inscribir el equipo a través de ella.', 1, 'Así es. La liga es la puerta de entrada a la competencia oficial.'],
        ['Inscribirse directamente en Difútbol, que es la que maneja el fútbol aficionado.', 0, 'Difútbol está arriba en la escalera, pero el club no llega directo: entra por la liga de su departamento.'],
        ['Pedir permiso al Instituto Departamental del Deporte.', 0, 'El instituto es de la línea del Estado: apoya y fomenta, pero no organiza el torneo oficial de la liga.']
      ]
    },
    {
      q: 'Alguien propone crear una segunda liga de fútbol en La Guajira para tener “más torneos”. ¿Qué pasa?',
      o: [
        ['Se puede, si la nueva liga reúne suficientes clubes.', 0, 'El número de clubes no es el problema: la norma no permite dos ligas del mismo deporte en un departamento.'],
        ['Se puede, pero solo para categorías infantiles.', 0, 'No hay una excepción por categorías.'],
        ['No se puede: solo puede existir una liga por deporte en cada departamento.', 1, 'Correcto. Lo dice el Decreto Ley 1228 de 1995. Más torneos se logran dentro de la liga, no creando otra.']
      ]
    }
  ],

  reto: {
    titulo: 'Consigue los contactos que te faltan',
    texto: 'Un mapa sin teléfonos no sirve el día que lo necesitas.',
    tareas: [
      'Averigua el nombre exacto de la entidad de deportes de tu municipio y un teléfono de contacto.',
      'Consigue el contacto de la secretaría de la liga.',
      'Completa el mapa en la herramienta y compártelo con la junta o el presidente del club. Revísenlo cada año, sobre todo en enero: con cada administración cambian funcionarios y teléfonos.'
    ]
  }
};
