/** Bloque Legal · L5. Derechos deportivos · Lección 3: Derechos de formación y expediente de cada jugador. */
export default {
  id: 'L5.3',
  lead: 'Cuando un jugador que se formó en tu club firma su primer contrato profesional, el club que lo contrata le debe al club formador una indemnización por formación. Pero solo si el club cumplió unas condiciones durante años. Aquí ves qué son los derechos de formación, cuánto valen, cuándo se cobran y qué papeles hay que guardar cada temporada para poder cobrarlos. Al final te llevas el cálculo para un jugador de tu club.',
  momentos: { situacion: 1, clave: 9, herramienta: 3, comprueba: 2 },

  situacion: {
    titulo: 'El contrato de Deiner',
    nota: 'Caso ilustrativo; los nombres son ficticios.',
    parrafos: [
      'Deiner entrenó en un club de Uribia desde los 12 hasta los 16 años. A los 17 firmó su primer contrato profesional con un club de la DIMAYOR.',
      'El presidente del club de Uribia revisó sus papeles: solo lo había inscrito en el torneo oficial de la liga en las temporadas de sus 13, 14 y 16 años. Las otras temporadas Deiner jugó amistosos y festivales. “Nos deben cinco años de formación”, dijo.'
    ],
    pregunta: {
      titulo: '¿Cuántas temporadas puede cobrar el club?',
      texto: 'Piensa en qué temporadas cuentan para la indemnización por formación.'
    }
  },

  tituloClave: 'La formación se cobra con pruebas',
  ideas: [
    {
      titulo: 'Qué es y cuándo se causa',
      html: `<ul>
          <li>La indemnización por formación se causa cuando un jugador <b>firma su primer contrato como profesional</b> y se inscribe como tal en el Sistema Comet antes de terminar la temporada en que cumple 23 años (Estatuto del Jugador de la Federación Colombiana de Fútbol (Resolución 2798 de 2011, con modificaciones hasta la Resolución 4251 de 2021), art. 34). Si el jugador tiene entre 15 y 17 años, su contrato necesita además la autorización del inspector de trabajo y tiene límites de jornada (Ley 1098 de 2006, arts. 113 y 114; lección L5.4).</li>
          <li>La paga el club que lo contrata a los clubes que lo formaron. Se cuentan las temporadas desde la de sus 12 años hasta la de sus 21.</li>
          <li>Solo cobran los clubes afiliados a una liga, inscritos en el Sistema Comet y con <b>reconocimiento deportivo vigente</b> durante esas temporadas y al momento de reclamar (art. 34, num. 1.3).</li>
          <li><b>No se cuentan las temporadas en que el jugador no estuvo inscrito en una competición oficial</b> (art. 34, num. 1.4). Los amistosos y los festivales no cuentan.</li>
        </ul>
        <p class="tip">Según el Estatuto, la indemnización nacional no aplica al fútbol femenino ni al fútbol sala (art. 34, parágrafo). Aun así, conviene documentar la formación de todas las jugadoras y jugadores: las reglas pueden cambiar. Si una jugadora firma su primer contrato en otro país, consulta con un abogado deportivo qué reglas de la FIFA aplican.</p>`
    },
    {
      titulo: 'Cuánto vale',
      html: `<div class="cards">
          <div><h4>De 12 a 15 años</h4><p>6 salarios mínimos por cada temporada de formación.</p></div>
          <div><h4>De 16 a 21 años</h4><p>12 salarios mínimos por cada temporada.</p></div>
          <div><h4>Selección Colombia</h4><p>Si el jugador jugó con una selección Colombia en una competición oficial de la CONMEBOL o la FIFA, el valor se duplica.</p></div>
        </div>
        <p>Se usa el salario mínimo del momento en que el jugador firma y se inscribe como profesional. Se paga dentro de los 30 días siguientes y <b>solo en una cuenta a nombre del club formador</b>, nunca a una persona (art. 35). Los clubes pueden pactar otra cosa por escrito, pero el acuerdo debe registrarse ante la Federación (art. 34, num. 2). Hay dos años para reclamar (art. 36).</p>
        <ul>
          <li><b>Varios clubes formadores.</b> Si el jugador pasó por varios clubes, cada uno cobra solo las temporadas en que lo tuvo inscrito.</li>
          <li><b>Cómo se reclama.</b> Primero, una carta al club profesional con el cálculo y las pruebas. Si no paga en los 30 días, la reclamación ante la Federación (art. 36). El proceso puede tener costos: conviene un abogado deportivo.</li>
          <li><b>Es plata del club.</b> La indemnización es un ingreso del club: entra en su contabilidad y en su declaración de renta (lección L2.3). Que la asamblea decida en qué se usa, como canchas, becas o formación de entrenadores, y que se informe en la rendición de cuentas (bloque Administrativo, A4.3).</li>
        </ul>
        <p class="tip">Ejemplo: cuatro temporadas inscrito entre los 12 y los 15 años y dos entre los 16 y los 17 suman 4 × 6 + 2 × 12 = 48 salarios mínimos. Con el mínimo de 2026 ($1.750.905), son unos $84 millones.</p>
        <p>Aparte, cuando un aficionado se inscribe como profesional, el club profesional paga derechos de inscripción a la liga (1,5 salarios mínimos) y a Difútbol (uno), salvo que el jugador venga de sus propias divisiones menores (Estatuto del Jugador, anexo A, parágrafos I y II). Ese pago es para la liga y Difútbol, no para el club formador.</p>`
    },
    {
      titulo: 'Lo que hay que poder probar',
      html: `<ol class="ladder">
          <li><div><h4>Que el club existía y estaba al día</h4><p>Afiliación a la liga, inscripción en el Sistema Comet y reconocimiento deportivo vigente en cada temporada y al reclamar (Estatuto del Jugador, art. 34, num. 1.3).</p></div></li>
          <li><div><h4>Que el jugador estaba inscrito</h4><p>La inscripción del jugador con el club en una competición oficial, temporada por temporada (art. 34, num. 1.4). Las fotos, las listas de asistencia y los testimonios no la reemplazan.</p></div></li>
          <li><div><h4>Que el club puede recibir el pago</h4><p>Una cuenta bancaria a nombre del club (art. 35). Para eso el club necesita personería jurídica y NIT: el reconocimiento deportivo solo no basta para abrir una cuenta a su nombre (lección L2.3).</p></div></li>
        </ol>
        <p class="tip">La Cámara Nacional de Resolución de Disputas de la Federación ha negado indemnizaciones a clubes aficionados por no probar la inscripción en una competición oficial (por ejemplo, el laudo CNRD 012 de 2021, del 13 de agosto de 2021).</p>
        <p class="tip"><b>La regla de oro del club formador.</b> Cada temporada, inscribe a todos tus jugadores de 12 años en adelante en al menos un torneo oficial de la liga, aunque la categoría no tenga opciones de ganar, y pon esas inscripciones en el presupuesto (bloque Administrativo, A4.1). Si la liga no organiza torneo para una categoría, pregunta por escrito si hay otra competición oficial que cuente. Una temporada sin inscripción no se puede recuperar después.</p>
        <p><b>Qué guardar de cada jugador:</b></p>
        <div class="cards">
          <div><h4>Inscripciones</h4><p>La constancia de inscripción en el Sistema Comet y las planillas oficiales de cada torneo de la liga.</p></div>
          <div><h4>Historial</h4><p>El pasaporte deportivo que expide la Federación, con los clubes en que ha estado el jugador (Estatuto del Jugador, art. 10).</p></div>
          <div><h4>Transferencias</h4><p>Las autorizaciones de transferencia y los acuerdos entre clubes, con la aceptación escrita del jugador (art. 11; lección L5.2).</p></div>
          <div><h4>El club</h4><p>La resolución de reconocimiento deportivo de cada periodo y el certificado de afiliación a la liga.</p></div>
        </div>`
    },
    {
      titulo: 'Cuánto tiempo y con qué cuidado',
      html: `<ul>
          <li>Hay dos años para reclamar (art. 36), y la indemnización se puede causar hasta la temporada en que el jugador cumple 23. Como ejemplo, guarda el expediente por lo menos hasta dos años después de esa temporada.</li>
          <li>Son datos personales de un menor. Guárdalos con acceso restringido e incluye esta finalidad y este plazo en la política de datos y en la autorización, que también debe mencionar los servicios en la nube que usa el club (lección L4.2).</li>
          <li>Si un club profesional quiere pactar otro valor, el acuerdo debe ser escrito y registrarse ante la Federación (art. 34, num. 2). Revísalo con un abogado deportivo antes de firmar.</li>
        </ul>
        <p class="tip">Si tu club no tiene dónde guardar los papeles, empieza con una carpeta por jugador y una copia escaneada en la nube del club, nunca en el celular personal del entrenador.</p>`
    },
    {
      titulo: 'Cuando el jugador sale del país',
      html: `<ul>
          <li>Si el jugador firma su primer contrato profesional en otro país, aplican las reglas de la FIFA: la indemnización por formación (Reglamento sobre el Estatuto y la Transferencia de Jugadores, edición de julio de 2025, art. 20 y anexo 4).</li>
          <li>Cuando un profesional cambia de club antes de que venza su contrato, el 5% de lo que se paga por él se reparte entre los clubes que lo formaron: es el <b>mecanismo de solidaridad</b> (art. 21 y anexo 5). Aplica en transferencias entre países, o dentro de un país si el club formador es de otro.</li>
          <li>El reglamento habla de todos los clubes en que estuvo inscrito el jugador, sin excluir a los aficionados. Estos pagos se tramitan por la Cámara de Compensación de la FIFA, a partir del historial oficial que reporta la Federación: el club solo cobra si aparece en ese historial, y para eso el jugador tiene que haber estado inscrito. Si llega el caso, busca un abogado deportivo.</li>
        </ul>
        <p class="tip">Ningún derecho de formación se le cobra a la familia o al jugador, ni se cobra en la autorización de transferencia (lección L5.2). Lo paga el club que contrata como profesional.</p>`
    }
  ],

  herramienta: {
    tipo: 'formacion',
    titulo: 'Calcula la indemnización de un jugador',
    intro: 'Hazlo con uno de los jugadores de tu club, identificado con un código (dorsal o iniciales), no con su nombre. Marca solo las temporadas en que estuvo inscrito con tu club en una competición oficial.'
  },

  quiz: [
    {
      q: 'Deiner estuvo en el club de los 12 a los 16 años, pero solo fue inscrito en el torneo oficial en las temporadas de sus 13, 14 y 16 años. Firmó su primer contrato profesional a los 17. ¿Cuánto puede cobrar el club?',
      o: [
        ['5 temporadas: 4 × 6 + 1 × 12 = 36 salarios mínimos.', 0, 'Las temporadas sin inscripción en una competición oficial no cuentan (Estatuto del Jugador, art. 34, num. 1.4).'],
        ['3 temporadas: 2 × 6 + 1 × 12 = 24 salarios mínimos, si el club tenía reconocimiento deportivo vigente.', 1, 'Correcto. Y siempre que pueda probar esas inscripciones.'],
        ['Nada, porque Deiner firmó su contrato antes de cumplir 18 años.', 0, 'La indemnización se causa con el primer contrato profesional antes de la temporada de sus 23 años, sin importar si es menor.']
      ]
    },
    {
      q: 'El club profesional ofrece pagar la indemnización en la cuenta personal del presidente del club formador, “para agilizar”. ¿Qué es correcto?',
      o: [
        ['Aceptar, si la junta lo autoriza por escrito.', 0, 'El Estatuto prohíbe consignarla en cuentas de personas distintas al club formador (art. 35).'],
        ['Exigir que se consigne en una cuenta a nombre del club formador.', 1, 'Así es (art. 35). Por eso el club necesita su propia cuenta bancaria.'],
        ['Aceptar, porque lo importante es que el dinero llegue.', 0, 'Además del riesgo de pérdida, el Estatuto del Jugador prohíbe consignarla a alguien distinto del club formador (art. 35). Y en la cuenta de una persona puede convertirse en un problema tributario para ella (lección L2.3).']
      ]
    },
    {
      q: 'Una familia retira a su hijo de 14 años para llevarlo a otro club aficionado. El presidente quiere cobrarle a la familia “los derechos de formación”. ¿Qué es correcto?',
      o: [
        ['Cobrarle, porque el club invirtió en el jugador.', 0, 'La indemnización la paga el club que contrata al jugador como profesional, no la familia.'],
        ['No cobrar nada: la indemnización solo se causa si el jugador firma su primer contrato profesional, y la paga el club que lo contrata.', 1, 'Correcto (Estatuto del Jugador, arts. 34 y 35). Mientras tanto, guarda las pruebas de su formación.'],
        ['Negarle la autorización de transferencia hasta que el nuevo club pague.', 0, 'Un aficionado solo debe las cuotas que aprobó la asamblea, y ni siquiera esas deudas impiden la transferencia (Estatuto del Jugador, anexo D; lección L5.2).']
      ]
    },
    {
      q: 'Un club tiene fotos, listas de asistencia y testimonios de cinco años de formación de un jugador, pero no las inscripciones en competiciones oficiales. ¿Qué es lo más probable?',
      o: [
        ['Que cobre los cinco años, porque los testimonios prueban la formación.', 0, 'La norma cuenta solo las temporadas inscrito en una competición oficial (art. 34, num. 1.4).'],
        ['Que no pueda cobrar esas temporadas, porque no prueba la inscripción en una competición oficial.', 1, 'Correcto. Así se han negado reclamaciones ante la Cámara Nacional de Resolución de Disputas.'],
        ['Que cobre la mitad, por equidad.', 0, 'La norma no prevé ese reparto.']
      ]
    }
  ],

  reto: {
    titulo: 'Haz las cuentas de tu club',
    texto: 'La formación que no se prueba no se cobra.',
    tareas: [
      'Haz el cálculo para los jugadores de tu club con más proyección.',
      'Revisa si el club ha tenido reconocimiento deportivo vigente todos los años.',
      'Verifica que el club tiene una cuenta bancaria a su nombre.',
      'Arma el expediente de tus jugadores con más proyección y pide a la liga las constancias de inscripción que te falten.'
    ]
  }
};
