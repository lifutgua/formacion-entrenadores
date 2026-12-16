/** Bloque Legal · L3. Estatutos y gobierno del club · Lección 3: Asambleas, actas y cambio de junta. */
export default {
  id: 'L3.3',
  lead: 'Una asamblea mal convocada se puede caer, y una junta nueva sin empalme empieza a ciegas. Aquí ves cómo convocar, quién vota, qué debe decir el acta y qué trámites siguen después de elegir una junta. Al final te llevas la convocatoria, el orden del día y la lista de tareas de tu próxima asamblea.',
  momentos: { situacion: 1, clave: 6, herramienta: 4, comprueba: 2 },

  situacion: {
    titulo: 'La elección que nadie reconoció',
    nota: 'Caso ilustrativo; los nombres son ficticios.',
    parrafos: [
      'En el club de Rosa, en Maicao, el período de la junta se venció. El presidente avisó de la asamblea electiva por el grupo de WhatsApp dos días antes, un jueves por la noche. Llegaron doce familias y eligieron una junta nueva.',
      'Otras familias reclamaron: los estatutos pedían quince días de anticipación y nadie las había avisado por otro medio. La oficina de deportes no actualizó el reconocimiento hasta que se aclarara. Mientras tanto, el presidente saliente no entregaba las claves de la página del club ni los recibos, y el banco no reconocía las firmas nuevas.'
    ],
    pregunta: {
      titulo: '¿Qué falló aquí?',
      texto: 'La elección pudo ser justa y aun así quedar en duda. Piensa qué habría hecho falta antes y después de la asamblea.'
    }
  },

  tituloClave: 'Asambleas que se sostienen',
  ideas: [
    {
      titulo: 'Tres clases de asamblea, una sola regla: lo que digan los estatutos',
      html: `<p>La Resolución 410 de 2026 del Ministerio del Deporte deja a los estatutos las clases de asamblea, la convocatoria y el quórum (art. 30). Lo usual es:</p>
        <div class="cards">
          <div><h4>Ordinaria</h4><p>Una vez al año, en la fecha que digan los estatutos: informe de gestión, cuentas del año y presupuesto. Si el club tiene personería, aquí se aprueban los estados financieros firmados por el contador y el revisor fiscal. Conviene hacerla en el primer trimestre, antes de los plazos de la DIAN (lección L2.3).</p></div>
          <div><h4>Extraordinaria</h4><p>Cuando hace falta, para un tema puntual: una reforma de estatutos, un reemplazo, una decisión urgente. Solo se tratan los temas de la convocatoria.</p></div>
          <div><h4>Electiva</h4><p>Cada cuatro años, para elegir la administración, la comisión disciplinaria y el control, si lo hay. Su convocatoria y su acta se piden para renovar o actualizar el reconocimiento (arts. 35 y 36).</p></div>
        </div>
        <p class="tip">Antes de convocar, abre los estatutos y responde cuatro preguntas: ¿quién convoca?, ¿con cuántos días de anticipación?, ¿por qué medio?, ¿cuál es el quórum y si hay segunda convocatoria? Si no tienen respuesta, es hora de reformarlos (lección L3.1).</p>`
    },
    {
      titulo: 'Convocar bien y saber quién vota',
      html: `<ol class="ladder">
          <li><div><h4>La convocatoria por escrito</h4><p>Quien convoca firma una <b>resolución de convocatoria</b> con fecha, hora, lugar y orden del día. Para la electiva, la alcaldía la pide (arts. 35 y 36).</p></div></li>
          <li><div><h4>A todos, con anticipación y con prueba</h4><p>Por el medio que digan los estatutos y con la anticipación que pidan. Guarda la prueba: la captura del mensaje, el correo enviado o una lista firmada.</p></div></li>
          <li><div><h4>Quién vota</h4><p>Los afiliados a paz y salvo y sin suspensión de la comisión disciplinaria (art. 10). Por un afiliado menor de edad actúa su representante legal: la norma no lo detalla, así que conviene que los estatutos digan cómo se vota en ese caso. Lleva la lista de afiliados actualizada.</p></div></li>
          <li><div><h4>Informes antes</h4><p>Envía o muestra antes el informe de gestión y el de cuentas, para que las familias lleguen a decidir y no a preguntar (bloque Administrativo, A4.3).</p></div></li>
          <li><div><h4>Cómo se vota</h4><p>Antes de votar, la asamblea nombra a dos personas que cuentan los votos y no son candidatas. Si los estatutos lo permiten, el voto secreto evita presiones. Decidan antes qué pasa si hay empate. Si se vota por poder, la lista de asistencia anota quién vota por quién y los poderes se anexan al acta.</p></div></li>
        </ol>`
    },
    {
      titulo: 'El acta: lo que no está escrito no se decidió',
      html: `<ul>
          <li>Lugar, fecha y hora; quién convocó, cómo y cuándo.</li>
          <li>Asistentes y quórum, con la lista de asistencia firmada como anexo.</li>
          <li>Cada punto del orden del día, lo que se decidió y con cuántos votos a favor y en contra.</li>
          <li>Firmas de quien presidió y de quien fue secretario de la asamblea.</li>
        </ul>
        <p class="tip">Si el acta no se termina el mismo día, la asamblea puede nombrar a dos asistentes para revisarla y aprobarla con el presidente y el secretario. Escribe el acta durante la reunión o lo antes posible, y guárdala con su lista de asistencia y la prueba de la convocatoria. Las actas de la junta también se guardan: con ellas se prueban las ausencias de un directivo (lección L3.2) y las decisiones de gasto.</p>`
    },
    {
      titulo: 'Después de elegir una junta: trámites y empalme',
      html: `<div class="cards">
          <div><h4>El mismo día</h4><p>Cartas de aceptación de cada persona elegida. Si hay junta, su primera reunión reparte los cargos y nombra el tercer miembro de la comisión disciplinaria, con acta (art. 13).</p></div>
          <div><h4>En las semanas siguientes</h4><p>Actualización del reconocimiento ante la oficina de deportes (art. 36; lección L2.2) y aviso a la liga con el acta de elección y las cartas de aceptación, para que sepa quién firma por el club (capítulo L4). Si hay personería: registro ante la Gobernación, RUT actualizado dentro del mes siguiente y cambio de firmas en el banco (lección L2.3).</p></div>
          <div><h4>El empalme</h4><p>La junta saliente entrega: libros y soportes de cuentas, actas, carpeta de afiliados, contratos y convenios vigentes, inventario y las claves de las redes y del correo del club (bloque Administrativo, A8.1). Que quede en un acta de entrega firmada por las dos juntas. Las constancias de inhabilidades, las autorizaciones de datos y los casos abiertos de protección se entregan en reserva, solo al nuevo responsable de protección: nunca en el acta general.</p></div>
        </div>
        <p class="tip">La carpeta de afiliados tiene datos de menores. Se entrega completa a quien la va a custodiar, no se reparte por WhatsApp.</p>
        <p class="tip"><b>Si la junta saliente no entrega</b>, pídele la entrega por escrito con un plazo. Si no cumple, informa a la asamblea. Si retiene plata o documentos del club, busca asesoría: puede tener consecuencias legales.</p>`
    }
  ],

  herramienta: {
    tipo: 'asamblea',
    titulo: 'Prepara tu próxima asamblea',
    intro: 'Llena los datos de la asamblea. La herramienta arma el borrador de la resolución de convocatoria con el orden del día, te recuerda qué debe decir el acta y, si es electiva, la lista de tareas después de la elección.'
  },

  quiz: [
    {
      q: 'Los estatutos del club de Rosa piden 15 días de anticipación. ¿Qué habría hecho que la elección se sostuviera?',
      o: [
        ['Convocar con 15 días por los medios de los estatutos, guardar la prueba del envío y llevar la lista de afiliados con derecho a voto.', 1, 'Correcto. Una elección se sostiene cuando se puede probar que se convocó como dicen los estatutos.'],
        ['Que asistiera más de la mitad de las familias: con eso cualquier convocatoria vale.', 0, 'Un buen número de asistentes ayuda, pero no corrige una convocatoria que no cumplió los estatutos.'],
        ['Hacer la elección con voto secreto.', 0, 'El voto secreto puede ser una buena práctica, pero no resuelve el problema de la convocatoria.']
      ]
    },
    {
      q: 'Una familia que debe tres mensualidades quiere votar en la asamblea. Los estatutos dicen que la mora empieza a los 30 días sin acuerdo de pago. ¿Qué es correcto?',
      o: [
        ['Puede votar, porque nadie puede quedar por fuera de las decisiones del club.', 0, 'La norma dice que la asamblea la integran los afiliados a paz y salvo (art. 10). En este curso nadie se queda sin entrenar por deudas, pero votar es otra cosa.'],
        ['No vota mientras esté en mora, salvo que tenga un acuerdo de pago o una beca aprobada; si paga, recupera el derecho de inmediato.', 1, 'Así es. La desafiliación por no pago es automática y se recupera al pagar (arts. 7 y 10). Por eso conviene ofrecer acuerdos de pago antes de la asamblea.'],
        ['No vota, y además el jugador queda por fuera de los entrenamientos hasta que paguen.', 0, 'Una cosa es el derecho a voto y otra el derecho del jugador a entrenar. En este curso, nadie se queda sin entrenar por deudas (A4.2).']
      ]
    },
    {
      q: 'La asamblea eligió una junta nueva. El club tiene personería jurídica. ¿Qué trámite tiene el plazo más corto?',
      o: [
        ['La actualización del RUT ante la DIAN, que se hace dentro del mes siguiente al cambio de representante legal.', 1, 'Correcto. Si no se actualiza a tiempo, hay sanción por cada día de retraso (Estatuto Tributario, art. 658-3).'],
        ['La renovación del reconocimiento deportivo.', 0, 'Un cambio de junta no renueva el reconocimiento: se pide la actualización, que no cambia la vigencia.'],
        ['El aviso a la liga, que debe hacerse antes de la elección.', 0, 'El aviso a la liga va después, con el acta de elección.']
      ]
    }
  ],

  reto: {
    titulo: 'Pon en el calendario la próxima asamblea',
    texto: 'Las asambleas que se improvisan son las que se impugnan.',
    tareas: [
      'Busca en los estatutos quién convoca, con cuánta anticipación, por qué medio y con qué quórum.',
      'Llena la herramienta para la próxima asamblea del club.',
      'Si es electiva, asigna desde ya quién se encarga de cada trámite de la lista de después.'
    ]
  }
};
