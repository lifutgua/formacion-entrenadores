/** Bloque Legal · L2. Conformación del club · Lección 1: Fundar el club paso a paso. */
export default {
  id: 'L2.1',
  lead: 'Un club nace en una reunión: la asamblea de constitución. Aquí ves cómo prepararla, qué debe quedar en el acta y cómo se afilian los jugadores después. Al final te llevas el borrador del acta de tu club.',
  momentos: { situacion: 1, clave: 6, herramienta: 4, comprueba: 2 },

  situacion: {
    titulo: 'La reunión que hubo que repetir',
    nota: 'Caso ilustrativo; los nombres son ficticios.',
    parrafos: [
      'Jhon entrena a 18 jugadores en Albania y decidió legalizar la escuela. Un sábado reunió a las familias en la cancha, contó la idea y pasó una hoja para que firmaran “los que están de acuerdo”. Ese mismo día eligieron presidente a la mamá que más ayuda y nombraron la comisión disciplinaria con dos papás y el tesorero.',
      'En la oficina de deportes le explicaron que esa hoja no era un acta: no decía nombre, objeto ni domicilio del club, no aprobaba estatutos y no hablaba de cuotas. Además, la comisión disciplinaria no podía tener afiliados ni directivos, y la presidenta no tenía el curso de administración deportiva. Tuvieron que repetir la reunión.'
    ],
    pregunta: {
      titulo: 'Antes de seguir',
      texto: '¿Qué tendría que haber llevado Jhon preparado a esa reunión para que todo quedara bien desde la primera vez?'
    }
  },

  tituloClave: 'Constituir el club, según la Resolución 410 de 2026',
  ideas: [
    {
      titulo: 'Antes de la asamblea: lo que se prepara',
      html: `<ol class="ladder">
          <li><div><h4>Los deportistas</h4><p>Mínimo 10 para un club deportivo; en fútbol, mira además lo que reglamente la Federación (Resolución 410 de 2026 del Ministerio del Deporte, art. 3). Los fundadores son deportistas: quedan como <b>afiliados constituyentes</b> y su calidad la prueba el acta (art. 6). Por cada menor de edad actúa su papá, mamá o representante legal: el acta identifica al jugador como afiliado constituyente y al adulto que actúa por él, en calidad de representante legal.</p></div></li>
          <li><div><h4>El nombre y el domicilio</h4><p>El nombre debe decir qué tipo de club es: “Club Deportivo …” o “Club Promotor …” (art. 4). El club funciona en el municipio donde tiene su domicilio (art. 5).</p></div></li>
          <li><div><h4>El borrador de estatutos</h4><p>Se lleva escrito para leerlo y votarlo. Qué deben decir, en la lección L3.1.</p></div></li>
          <li><div><h4>Los candidatos</h4><p>Para la administración, personas que <b>ya tengan</b> el certificado de capacitación en administración deportiva (art. 18; lección L2.2). Si nadie lo tiene, primero hagan el curso y después la asamblea: una junta elegida sin capacitación es un problema al radicar. Nadie puede tener cargo de elección en más de un organismo deportivo (art. 15): si un candidato ya es directivo de la liga o de otro club, tiene que escoger. Para la comisión disciplinaria, dos personas que <b>no sean afiliadas</b> ni estén en la administración o el control (art. 27): un profesor, un líder comunal.</p></div></li>
          <li><div><h4>La propuesta de cuotas</h4><p>El acta debe aprobar el valor de las cuotas de afiliación y de sostenimiento (art. 29). Si el club no va a cobrar, que el acta lo diga.</p></div></li>
        </ol>
        <p class="tip">Avisa a todas las familias con anticipación: fecha, hora, lugar y orden del día. Guarda la <b>prueba de la convocatoria</b> (el mensaje enviado o una lista firmada) junto al acta: la piden para la renovación del reconocimiento (art. 35) y es tu mejor defensa si alguien reclama.</p>`
    },
    {
      titulo: 'El acta de constitución: lo que debe decir',
      html: `<p>El artículo 29 pide como mínimo:</p>
        <div class="cards">
          <div><h4>1 a 3 · La reunión y el club</h4><p>Lugar, fecha y hora; los fundadores identificados, indicando que son afiliados deportistas; nombre, objeto y domicilio del club.</p></div>
          <div><h4>4 a 6 · Estatutos y órganos</h4><p>La aprobación de los estatutos, la elección del órgano de administración (un presidente o una junta de mínimo 3) y la del órgano de control, si los estatutos lo prevén. La junta se elige por <b>votación uninominal</b>: se vota por personas, no por planchas, y después los elegidos se reparten los cargos (art. 13).</p></div>
          <div><h4>7 a 9 · Disciplina y cuotas</h4><p>La elección de dos miembros de la comisión disciplinaria (el tercero lo nombra la administración), la de la comisión especializada si aplica, y el valor de las cuotas.</p></div>
        </div>
        <p>Al acta se anexan la lista de asistencia firmada, los estatutos aprobados y una <b>carta de aceptación del cargo</b> firmada por cada persona elegida: la alcaldía la pide para el reconocimiento (art. 34).</p>
        <p class="tip">La norma no dice quién firma el acta. Lo usual es que la firmen el presidente y el secretario de la reunión, con la lista de asistencia como anexo. Pregunta en la oficina de deportes de tu municipio si tienen un formato.</p>`
    },
    {
      titulo: 'Después: afiliar a los jugadores que llegan',
      html: `<p>Quien entra después de la fundación se afilia con un <b>documento de afiliación</b> que expide la administración del club (arts. 6 y 7). El jugador, o su representante si es menor, presenta (art. 8):</p>
        <ul>
          <li>Una petición escrita con nombre, documento, dirección, fecha y lugar de nacimiento, y el deporte.</li>
          <li>Copia del documento de identidad y el <b>certificado de afiliación a salud</b>.</li>
          <li>Un <b>certificado médico</b> de salud general y aptitud deportiva. Si una familia no puede pagarlo, pregunta en la EPS o en la secretaría de salud si lo expiden en una consulta de rutina o si hay jornadas de valoración para escuelas deportivas.</li>
          <li>Si viene de otro club, la autorización de transferencia de ese club (capítulo L5).</li>
          <li>El compromiso de participación, la aceptación de las normas antidopaje y la cuota de afiliación, si la hay.</li>
        </ul>
        <p class="tip"><b>Si un jugador no tiene EPS</b>, oriéntalo antes de afiliarlo: un migrante con Permiso por Protección Temporal puede afiliarse a salud, y los jugadores wayuu pueden estar en una EPS indígena. Pregunta en la secretaría de salud del municipio.</p>
        <p class="tip"><b>La plata y la afiliación.</b> Si un afiliado no paga, la desafiliación es automática y se recupera al pagar (art. 7). Por eso conviene que los estatutos digan <b>desde cuándo se considera que alguien no pagó</b>: por ejemplo, después de un plazo o de un acuerdo de pago incumplido. La desafiliación afecta derechos como votar en la asamblea o competir, pero el club decide si el jugador sigue entrenando: en este curso, nadie se queda por fuera de los entrenamientos por deudas (bloque Administrativo, A4.2). Si el club da becas o exonera cuotas, que lo apruebe la asamblea y quede escrito, para que ningún jugador becado figure en mora.</p>
        <p>El certificado médico es un dato de salud: es un <b>dato sensible</b> (Ley 1581 de 2012, art. 5). Guárdalo con la autorización de la familia, en una carpeta con acceso restringido. Cómo afiliar e inscribir jugadores ante la liga lo vemos en el capítulo L4.</p>`
    }
  ],

  herramienta: {
    tipo: 'acta',
    titulo: 'Prepara la asamblea y el borrador del acta',
    intro: 'Llena los datos de la reunión. La herramienta arma el borrador del acta con los puntos que pide la norma y te avisa qué falta. Los nombres no se escriben aquí: el acta deja los espacios para llenarla en papel.'
  },

  quiz: [
    {
      q: 'Jhon quiere repetir la asamblea. ¿Quiénes pueden ser elegidos para la comisión disciplinaria?',
      o: [
        ['Dos papás de jugadores, porque conocen el club y están comprometidos.', 0, 'Es lo que hizo Jhon la primera vez. Si sus hijos están afiliados y ellos actúan como sus representantes, el problema es la independencia: la comisión debe juzgar sin intereses dentro del club.'],
        ['Dos personas que no sean afiliadas al club ni estén en la administración o el control, elegidas por la asamblea; el tercer miembro lo nombra la administración.', 1, 'Correcto. Así lo dicen los artículos 24 y 27 de la Resolución 410 de 2026.'],
        ['El tesorero y el entrenador, porque son quienes ven las faltas.', 0, 'El tesorero hace parte de la administración: no puede estar en la comisión. Y quien ve la falta no debería ser quien la juzga.']
      ]
    },
    {
      q: 'El club no quiere cobrar cuotas por ahora. ¿Qué debe hacer en el acta de constitución?',
      o: [
        ['Nada: si no hay cuotas, el tema no se menciona.', 0, 'La norma pide que el acta apruebe el valor de las cuotas (art. 29). Si no se dice nada, después cualquiera puede proponer un cobro sin que la asamblea lo haya decidido.'],
        ['Fijar una cuota simbólica, porque la norma obliga a cobrar.', 0, 'La norma no obliga a cobrar: pide que la asamblea decida. Cobrar o no es decisión del club.'],
        ['Dejar escrito que la asamblea decidió no cobrar por ahora.', 1, 'Así es. Queda claro qué se decidió, y si después quieren cobrar, lo aprueba la asamblea.']
      ]
    },
    {
      q: 'Una jugadora de 12 años llega al club seis meses después de la fundación. ¿Qué es correcto?',
      o: [
        ['Su mamá presenta la solicitud con los documentos del artículo 8, incluidos el certificado de salud y el médico, y el club le expide el documento de afiliación.', 1, 'Correcto. Si el deportista es menor, la solicitud la presenta su representante legal (art. 8).'],
        ['Firma ella misma la solicitud, porque ya tiene tarjeta de identidad.', 0, 'Tener tarjeta de identidad no la hace mayor de edad: la solicitud la presenta su representante legal.'],
        ['Hay que esperar a la próxima asamblea para que la acepten como afiliada.', 0, 'El documento de afiliación lo expide la administración del club; no hace falta esperar a la asamblea.']
      ]
    }
  ],

  reto: {
    titulo: 'Pon fecha a la asamblea',
    texto: 'El acta se escribe antes de la reunión, no después.',
    tareas: [
      'Llena la herramienta y revisa cada alerta de “PARA REVISAR”.',
      'Consigue las dos personas externas para la comisión disciplinaria.',
      'Pregunta en la oficina de deportes si tienen formato de acta o de carta de aceptación del cargo.'
    ]
  }
};
