/** Bloque Legal · L10. Disciplina deportiva · Lección 3: Disciplina dentro del club: corregir sin maltratar. */
export default {
  id: 'L10.3',
  lead: 'Un club también necesita reglas internas: qué pasa si un jugador llega tarde, insulta a un compañero o falta al respeto al árbitro. Pero con jugadores menores, la disciplina tiene límites claros: nunca castigo físico ni humillación. Aquí ves cómo corregir de forma justa y legal. Al final te llevas el reglamento disciplinario interno del club.',
  momentos: { situacion: 1, clave: 6, herramienta: 4, comprueba: 2 },

  situacion: {
    titulo: 'Las vueltas a la cancha',
    nota: 'Caso ilustrativo; los nombres son ficticios.',
    parrafos: [
      'Después de perder un partido, el entrenador de la sub-13 de un club de San Juan del Cesar puso a correr veinte vueltas a los jugadores que, según él, “no metieron”. Al que se quejó lo dejó sin agua y lo llamó “flojo” delante de sus compañeros.',
      'Otro jugador, que había empujado a un rival, fue expulsado del club por el presidente esa misma noche, por mensaje, sin que nadie lo escuchara.'
    ],
    pregunta: {
      titulo: '¿Qué está mal en cada decisión?',
      texto: 'Piensa en la diferencia entre corregir y castigar, y en el derecho a ser escuchado.'
    }
  },

  tituloClave: 'Corregir, no castigar',
  ideas: [
    {
      titulo: 'Los límites de la disciplina con menores',
      html: `<ul>
          <li>Los niños y adolescentes tienen derecho a ser disciplinados con métodos no violentos, y <b>en ningún caso se admiten los castigos físicos como forma de corrección</b> (Ley 1098 de 2006, art. 18A, adicionado por la Ley 2089 de 2021).</li>
          <li>La Ley 2089 de 2021 prohíbe el castigo físico y los tratos crueles, humillantes o degradantes por parte de cualquier persona encargada de su cuidado, en todos los entornos (arts. 1 y 2).</li>
          <li>El entrenador tiene prohibido usar lenguaje ofensivo, intimidante, humillante o degradante con los deportistas o sus padres (Ley 2521 de 2025, art. 7, num. 14). Cualquier forma de maltrato es falta gravísima (art. 21).</li>
        </ul>
        <div class="oscuro"><h4>No son medidas disciplinarias</h4><p>Ejercicio físico como castigo, negar agua o descanso, gritos e insultos, burlas delante del grupo, dejar sin comida o encerrar. Son maltrato (lección L4.2).</p></div>`
    },
    {
      titulo: 'Un proceso justo, aunque sea sencillo',
      html: `<ol class="ladder">
          <li><div><h4>Reglas conocidas</h4><p>Solo se puede sancionar por lo que el reglamento del club dice antes que es falta (Ley 49 de 1993, arts. 5 y 9).</p></div></li>
          <li><div><h4>Escuchar</h4><p>El jugador tiene derecho a ser escuchado y a contar su versión, con su familia informada (Ley 1098 de 2006, art. 26; Ley 49 de 1993, art. 6).</p></div></li>
          <li><div><h4>Proporción</h4><p>La medida debe corresponder a la falta. Las faltas leves no se sancionan: el entrenador las corrige con medidas formativas. Las graves pueden llevar a una sanción, como una suspensión temporal.</p></div></li>
          <li><div><h4>Por escrito y con recurso</h4><p>Solo la comisión disciplinaria del club puede imponer sanciones, por escrito, y se pueden apelar ante la de la liga (Ley 49 de 1993, art. 8; Código Disciplinario Único, art. 183). El entrenador no sanciona: aplica medidas formativas.</p></div></li>
        </ol>
        <p class="tip">Si tu club no tiene comisión disciplinaria, empieza por un reglamento sencillo aprobado por la junta y pregúntale a la liga cómo conformarla según los estatutos. Sus miembros no pueden ser afiliados al club ni integrar sus órganos de administración y control (Ley 49 de 1993, art. 54). Evita también a papás de jugadores del mismo equipo: tendrían conflicto de interés.</p>`
    },
    {
      titulo: 'Medidas formativas',
      html: `<div class="cards">
          <div><h4>Conversar</h4><p>Hablar a solas con el jugador sobre lo que pasó y cómo repararlo.</p></div>
          <div><h4>Reparar</h4><p>Pedir disculpas al compañero o al árbitro, o ayudar a ordenar el material.</p></div>
          <div><h4>Perder un privilegio</h4><p>No ser titular en el próximo partido o no ser capitán por un tiempo.</p></div>
          <div><h4>Acordar con la familia</h4><p>Un compromiso escrito si la conducta se repite.</p></div>
        </div>
        <p>Si la conducta del jugador refleja un problema en casa o una situación de riesgo, no es un asunto disciplinario: activa la ruta de protección (lección L4.3). Lo mismo si hay acoso sexual o digital entre jugadores (fotos, mensajes, grupos): se activa la ruta y las imágenes no se copian ni se reenvían.</p>`
    }
  ],

  herramienta: {
    tipo: 'checklist',
    titulo: 'Arma el reglamento disciplinario interno',
    intro: 'Marca qué tiene tu club. Al final tienes un modelo de reglamento para adaptar y llevar a la junta.',
    tituloSalida: 'REGLAMENTO DISCIPLINARIO INTERNO DEL CLUB (lista de verificación)',
    campos: [
      { id: 'aprobado', etiqueta: 'Quién aprueba el reglamento', placeholder: 'Ej.: Junta directiva, acta del ...' },
      { id: 'comision', etiqueta: 'Quiénes integran la comisión disciplinaria', placeholder: 'Nombres o “por conformar”' }
    ],
    requeridos: ['aprobado'],
    grupos: [
      { nombre: 'Reglas', items: [
        { t: 'El reglamento dice qué conductas son faltas leves, graves y muy graves.', nota: 'Ley 49 de 1993, arts. 5, 9 y 10.' },
        { t: 'Lo conocen los jugadores, las familias y los entrenadores desde la inscripción.', nota: 'Entrégalo con la autorización de datos.' },
        { t: 'Prohíbe expresamente el castigo físico, el ejercicio como castigo y la humillación.', nota: 'Ley 1098, art. 18A; Ley 2089 de 2021.' }
      ] },
      { nombre: 'Proceso', items: [
        { t: 'Antes de una medida, escuchamos al jugador e informamos a su familia.', nota: 'Ley 1098, art. 26.' },
        { t: 'Solo la comisión disciplinaria impone sanciones, por escrito; el entrenador aplica medidas formativas.', nota: 'Ley 49 de 1993, art. 8; Código Disciplinario Único, art. 183.' },
        { t: 'Los miembros de la comisión no son afiliados ni directivos del club.', nota: 'Ley 49 de 1993, art. 54.' },
        { t: 'El jugador puede pedir que se revise la decisión.', nota: 'Apelación ante la comisión de la liga.' }
      ] },
      { nombre: 'Entrenadores', items: [
        { t: 'Los entrenadores conocen las medidas formativas permitidas.', nota: 'Conversar, reparar, perder un privilegio.' },
        { t: 'Sabemos diferenciar una falta disciplinaria de una señal de riesgo que activa la ruta de protección.', nota: 'Lección L4.3.' }
      ] }
    ],
    veredicto: r => r.si === r.total ? 'El club corrige con reglas claras, escucha a los jugadores y no maltrata.' : 'Empieza por prohibir por escrito el castigo físico y la humillación.',
    anexo: `MODELO DE REGLAMENTO DISCIPLINARIO INTERNO (para adaptar y aprobar en la junta)

1. Principios. El club corrige para formar. Nadie será sancionado por una conducta que este reglamento no defina antes como falta. Toda persona será escuchada antes de una medida. Se prohíben el castigo físico, el ejercicio físico como castigo, negar agua o descanso, y todo trato humillante o degradante.

2. Faltas leves (ejemplos): llegar tarde sin aviso, no traer el uniforme, desobedecer una indicación del entrenador. No se sancionan: el entrenador las corrige con medidas formativas (conversación, reparación, pérdida de un privilegio deportivo como la titularidad o la capitanía) e informa a la familia. Si la conducta se repite, se remite a la comisión disciplinaria como falta grave.

3. Faltas graves (ejemplos): insultar a un compañero, un rival o el árbitro; dañar el material del club; repetir faltas leves. Solo la comisión disciplinaria puede imponer sanciones: compromiso escrito con la familia o suspensión de uno a tres partidos, con el procedimiento del punto 5.

4. Faltas muy graves (ejemplos): agresión física, acoso a un compañero, falsificar documentos. Solo la comisión disciplinaria puede imponer sanciones: suspensión temporal o, como última opción, retiro del club. El retiro equivale a la desafiliación: debe ser proporcional y se actualiza el registro de afiliados del club (lección L3.2). Si el hecho puede ser un delito, afecta a un menor o es acoso sexual o digital, primero se activa la ruta de protección y no se copian ni reenvían imágenes.

5. Procedimiento. La comisión, cuyos miembros no son afiliados ni directivos del club (Ley 49 de 1993, art. 54), informa por escrito al jugador y a su familia los hechos, escucha su versión, revisa las pruebas y decide por escrito, con sus razones. La decisión se puede apelar ante la comisión disciplinaria de la liga.

6. Entrenadores y directivos. Las mismas reglas aplican a los adultos del club. Las faltas éticas del entrenador pueden informarse al Tribunal Nacional de Ética en Entrenamiento Deportivo (Ley 2521 de 2025).

Este modelo es un ejemplo. Revísalo con la liga para que sea coherente con los estatutos del club y el Código Disciplinario Único.`
  },

  quiz: [
    {
      q: 'Después de una derrota, un entrenador pone a correr veinte vueltas a los jugadores que “no metieron” y deja sin agua al que se queja. ¿Qué es correcto?',
      o: [
        ['Es válido: el ejercicio físico forma el carácter.', 0, 'El ejercicio como castigo y negar agua son castigo físico y trato degradante (Ley 2089 de 2021; Ley 1098, art. 18A).'],
        ['Es válido si los padres lo aceptan.', 0, 'La prohibición aplica a cualquier persona encargada del cuidado, con o sin permiso de los padres.'],
        ['Es maltrato: la disciplina con menores debe usar métodos no violentos, y para el entrenador es falta gravísima.', 1, 'Correcto (Ley 2521 de 2025, arts. 7 y 21).']
      ]
    },
    {
      q: 'Un jugador empujó a un rival. El presidente lo expulsa del club esa misma noche, por mensaje, sin escucharlo. ¿Qué falló?',
      o: [
        ['Nada: el presidente representa al club.', 0, 'Toda medida exige escuchar antes al jugador y que la falta esté en el reglamento (Ley 49 de 1993, arts. 5 y 6).'],
        ['No se escuchó al jugador, la medida no es proporcional y no la decidió la comisión disciplinaria.', 1, 'Así es. Un empujón puede merecer una medida, pero con un proceso justo.'],
        ['Solo que no se lo dijo en persona.', 0, 'La forma importa, pero el problema principal es la falta de proceso y de proporción.']
      ]
    }
  ],

  reto: {
    titulo: 'Escribe las reglas del club',
    texto: 'Las reglas claras protegen a los jugadores y al entrenador.',
    tareas: [
      'Adapta el modelo de reglamento y llévalo a la junta para aprobarlo.',
      'Repasa con los entrenadores las medidas formativas permitidas.',
      'Entrega el reglamento a las familias en la próxima inscripción.'
    ]
  }
};
