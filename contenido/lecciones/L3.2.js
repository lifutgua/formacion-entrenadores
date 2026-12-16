/** Bloque Legal · L3. Estatutos y gobierno del club · Lección 2: Los órganos del club y la verificación de los adultos. */
export default {
  id: 'L3.2',
  lead: 'Muchos clubes tienen una junta que solo existe en el papel. Aquí ves qué órganos exige la norma, quién puede estar en cada uno, qué hacer con el directivo que desaparece y qué le exige la ley a la junta para proteger a los jugadores. Al final te llevas la estructura de tu club con alertas de lo que falta.',
  momentos: { situacion: 1, clave: 7, herramienta: 3, comprueba: 2 },

  situacion: {
    titulo: 'La sanción que nadie podía decidir',
    nota: 'Caso ilustrativo; los nombres son ficticios.',
    parrafos: [
      'En el club de Hernán, un jugador de la sub-17 insultó a un árbitro y la liga pidió que el club tomara medidas. La comisión del torneo ya lo había suspendido dos fechas; para la medida interna, Hernán buscó a la comisión disciplinaria del club: uno de sus miembros era el papá del jugador, otro era el tesorero del club y el tercero nunca se nombró.',
      'Sin una comisión que pudiera decidir, la sanción la puso el entrenador “a dedo”. La familia reclamó que era injusta, y tenía un punto: el club no había seguido su propio procedimiento. Para completar, el vicepresidente llevaba seis meses sin ir a una reunión y nadie sabía si seguía en el cargo.'
    ],
    pregunta: {
      titulo: '¿Qué habría cambiado una estructura bien conformada?',
      texto: 'Piensa en quién debería decidir una sanción, quién no debería estar en esa decisión y qué se hace con un directivo que dejó de ir.'
    }
  },

  tituloClave: 'Los órganos del club y sus reglas',
  ideas: [
    {
      titulo: 'Cuatro órganos, cada uno con su papel',
      html: `<p>La Resolución 410 de 2026 del Ministerio del Deporte (arts. 9 a 27) fija la estructura mínima:</p>
        <ol class="ladder">
          <li><div><h4>Asamblea de afiliados</h4><p>Es el máximo órgano del club. La integran los afiliados a paz y salvo y sin suspensión de la comisión disciplinaria (art. 10). Aprueba los estatutos y elige a los demás órganos.</p></div></li>
          <li><div><h4>Administración</h4><p>Un <b>presidente</b> o una <b>junta de mínimo 3 miembros</b>, elegidos por votación uninominal; en la junta, las decisiones se toman por resolución, quedan en actas y el quórum es la mitad más uno (arts. 11 a 13). Período de 4 años, reelección hasta por dos períodos seguidos, y nadie puede tener cargo de elección en más de un organismo deportivo (arts. 14 y 15). Sus miembros acreditan la capacitación en administración deportiva (art. 18).</p></div></li>
          <li><div><h4>Comisión disciplinaria</h4><p><b>Tres miembros</b>: dos los elige la asamblea y uno la administración, con el mismo período de 4 años (arts. 24 y 25). No pueden integrarla los afiliados ni los miembros de la administración o del control (art. 27). Decide con base en la Ley 49 de 1993 y en un código disciplinario acorde con el de la Federación (art. 26).</p></div></li>
          <li><div><h4>Control (revisor fiscal)</h4><p>No se exige, salvo que el club tenga personería jurídica (arts. 19 y 23). Si lo hay, lo integran uno o dos contadores públicos con tarjeta vigente (art. 20).</p></div></li>
        </ol>`
    },
    {
      titulo: 'Una junta que funciona de verdad',
      html: `<ul>
          <li><b>Pocos cargos, pero reales.</b> Un club pequeño puede funcionar con un presidente. Es mejor uno que trabaja que siete cargos vacíos.</li>
          <li><b>El directivo que desaparece.</b> Si un miembro de la junta renuncia, o falta sin justa causa a <b>5 reuniones seguidas o 7 no seguidas</b>, los demás nombran su reemplazo, siempre que conserven la mayoría elegida por la asamblea; si no, la asamblea elige los reemplazos (art. 16). Antes de nombrarlo, escríbele al directivo: cuántas reuniones ha faltado y un plazo corto para explicar si tuvo una justa causa. Si no responde o no la tuvo, la junta deja constancia en el acta y nombra el reemplazo. Por eso cada reunión necesita su lista de asistencia. Si el club tiene un presidente y falta, lo reemplaza la asamblea (art. 12).</li>
          <li><b>Cada reemplazo completa el período</b>: no empieza uno nuevo (art. 14). Y cada cambio en la administración obliga a actualizar el reconocimiento (lección L2.2).</li>
          <li><b>La comisión disciplinaria, fuera del club.</b> Personas respetadas que no sean afiliadas ni directivas: un profesor, un líder comunal, un abogado conocido. Lo que la comisión conoce de un jugador menor no se comenta fuera de ella.</li>
          <li><b>El entrenador decide lo deportivo, no lo disciplinario.</b> Puede dejar a un jugador fuera de un partido por una razón deportiva acordada, pero una sanción disciplinaria la decide la comisión, con su procedimiento.</li>
        </ul>`
    },
    {
      titulo: 'La junta responde por los adultos que trabajan con los jugadores',
      html: `<div class="cards">
          <div><h4>A quién se verifica</h4><p>La Ley 1918 de 2018, modificada por la Ley 2375 de 2024, inhabilita para trabajar con niños a las personas condenadas por delitos sexuales contra menores, e incluye expresamente a los <b>clubes deportivos</b>. Cubre a quien tenga contacto directo con los jugadores, con pago o sin pago: entrenadores, asistentes, utileros, conductores y voluntarios, y también a los directivos.</p></div>
          <div><h4>Cómo y cada cuánto</h4><p>Con la <b>autorización previa</b> de la persona, el club consulta el registro de inhabilidades de la Policía Nacional antes de que empiece, y actualiza la consulta <b>cada cuatro meses</b> (Ley 1918 de 2018, art. 4). La constancia es reservada: la guarda el responsable de protección, no se publica ni se comparte en grupos, y si cambia el responsable se entrega en el empalme (lección L3.3).</p></div>
          <div><h4>Lo que cuesta no hacerlo</h4><p>No verificar, o vincular a una persona inhabilitada, se sanciona con multas de 50 a 500 salarios mínimos (Ley 2375 de 2024). Si el club no tiene personería jurídica, pueden responder los directivos.</p></div>
        </div>
        <p class="tip">La consulta pide datos de la entidad. Si tu club no tiene NIT, pregunta en la liga o en la oficina de deportes del municipio cómo hacerla. Y recuerda que el registro solo muestra condenas: el código de conducta (inducción I2) y las reglas de los dos adultos siguen siendo necesarios.</p>`
    },
    {
      titulo: 'Lo que la comisión disciplinaria no decide',
      html: `<p>La comisión del club conoce las faltas de sus miembros y las de los eventos que organiza el club (art. 26). Hay dos cosas que no decide sola:</p>
        <ul>
          <li><b>Las faltas en los partidos de la liga</b> las juzga primero la comisión disciplinaria del torneo, con su código: suspensiones y multas. El club puede tomar además una medida interna, con su procedimiento, pensada para formar al jugador y no para castigarlo dos veces.</li>
          <li><b>Un caso de abuso o violencia contra un jugador no se “arregla internamente”.</b> Toda persona debe denunciar los delitos que conozca y que deban investigarse de oficio (Ley 906 de 2004, art. 67).</li>
        </ul>
        <p>En los casos de abuso:</p>
        <ul>
          <li>Se sigue la ruta de protección y se denuncia ante las autoridades (inducción I3). El entrenador tiene el deber legal de denunciar los hechos que puedan ser delito (Ley 2521 de 2025, art. 6).</li>
          <li>En los casos de explotación sexual de menores, quien lo sabe por su oficio y no lo informa comete un delito (Código Penal, art. 219-B).</li>
          <li>La comisión puede tomar medidas internas, como separar a un adulto mientras se investiga, pero no reemplaza a la autoridad.</li>
        </ul>`
    }
  ],

  herramienta: {
    tipo: 'estructura',
    titulo: 'Revisa la estructura de tu club',
    intro: 'Llena cómo está organizado tu club, con cargos y sin nombres. La herramienta te avisa si algo no cumple la norma y calcula cuándo termina el período de la administración.'
  },

  quiz: [
    {
      q: 'Hernán quiere arreglar la comisión disciplinaria. ¿Cuál de estas personas SÍ puede integrarla?',
      o: [
        ['El papá del jugador sancionado, porque conoce el caso mejor que nadie.', 0, 'Aunque no esté afiliado, tiene interés directo en la decisión: la comisión pierde toda credibilidad. Y si actúa como afiliado, la norma no lo permite.'],
        ['El tesorero, porque ya está comprometido con el club.', 0, 'Los miembros de la administración no pueden estar en la comisión disciplinaria (art. 27).'],
        ['Una profesora del barrio que no es afiliada ni directiva del club.', 1, 'Correcto. La comisión no puede tener afiliados ni miembros de la administración o del control.']
      ]
    },
    {
      q: 'El vicepresidente de una junta de 5 lleva seis reuniones seguidas sin asistir y no ha dado explicaciones. Los otros cuatro siguen activos. ¿Qué puede hacer el club?',
      o: [
        ['Esperar a la próxima asamblea electiva, porque solo la asamblea puede cambiar a un directivo.', 0, 'La norma permite algo más ágil: si conservan la mayoría elegida por la asamblea, los demás miembros nombran el reemplazo (art. 16).'],
        ['Después de avisarle por escrito y darle un plazo para justificar, los otros cuatro nombran su reemplazo, que completa el período, y el club pide la actualización del reconocimiento.', 1, 'Así es. Faltar sin justa causa a 5 reuniones seguidas permite el reemplazo (art. 16); quien entra completa el período (art. 14) y el cambio se reporta (art. 36). Avisarle antes y dejar todo en actas, con las listas de asistencia, evita que el reemplazo se impugne.'],
        ['Nombrar el reemplazo por un período nuevo de 4 años.', 0, 'Cualquier reemplazo dentro del período es para completarlo (art. 14).']
      ]
    },
    {
      q: 'Un papá que ayuda como utilero los fines de semana, sin cobrar, empieza a acompañar a la sub-11 en los viajes. ¿Qué debe hacer el club?',
      o: [
        ['Nada: la verificación de inhabilidades es solo para quienes tienen contrato o reciben pago.', 0, 'La Ley 2375 de 2024 aplica también a quienes trabajan con los jugadores sin remuneración.'],
        ['Pedirle autorización, consultar el registro de inhabilidades antes de que empiece y repetir la consulta cada cuatro meses.', 1, 'Correcto. Todo adulto con contacto directo con los jugadores se verifica, sea pagado o voluntario.'],
        ['Pedirle que firme el código de conducta; con eso es suficiente, porque lo conocen hace años.', 0, 'El código de conducta ayuda, pero no reemplaza la consulta. “Lo conocemos hace años” no es una verificación.']
      ]
    }
  ],

  reto: {
    titulo: 'Revisa la junta de tu club',
    texto: 'Una estructura que cumple en el papel y funciona en la práctica evita la mayoría de los conflictos.',
    tareas: [
      'Llena la herramienta con la estructura real del club.',
      'Si la comisión disciplinaria está incompleta o tiene afiliados, propón en la junta dos o tres personas que podrían integrarla.',
      'Haz la lista, por cargo, de todos los adultos que tienen contacto con los jugadores y verifica la fecha de la última consulta de inhabilidades de cada uno.'
    ]
  }
};
