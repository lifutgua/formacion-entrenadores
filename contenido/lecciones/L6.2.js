/** Bloque Legal · L6. Datos e imagen · Lección 2: La autorización de las familias. */
export default {
  id: 'L6.2',
  lead: 'La autorización es la base de todo lo que el club hace con los datos y la imagen de sus jugadores. Pero una firma en un papel confuso no sirve. Aquí ves qué debe decir, quién la firma y por qué cada uso opcional va aparte. Al final te llevas el formato de autorización de tu club.',
  momentos: { situacion: 1, clave: 6, herramienta: 3, comprueba: 2 },

  situacion: {
    titulo: 'La letra pequeña',
    nota: 'Caso ilustrativo; los nombres son ficticios.',
    parrafos: [
      'En la planilla de inscripción de un club de Villanueva, al final, decía: “Autorizo al club a usar los datos e imagen de mi hijo para lo que considere necesario”. Todas las familias firmaron sin leer.',
      'Meses después, el club usó la foto de un jugador de 12 años en un afiche de un patrocinador. La mamá reclamó y el presidente le mostró la firma. Ella respondió que nunca le explicaron eso y que quería retirar la autorización.'
    ],
    pregunta: {
      titulo: '¿Sirve esa autorización?',
      texto: 'Piensa en la finalidad, en lo que se le explicó a la familia y en si puede retirar su autorización.'
    }
  },

  tituloClave: 'Una autorización que sí sirve',
  ideas: [
    {
      titulo: 'Qué debe decir',
      html: `<p>Al pedir la autorización, el club debe informar de manera clara (Ley 1581 de 2012, art. 12; Decreto 1377 de 2013, art. 5):</p>
        <ol class="ladder">
          <li><div><h4>Qué datos y para qué</h4><p>Todas las finalidades específicas. “Para lo que el club considere necesario” no es una finalidad. Si después aparece una finalidad nueva, hace falta una nueva autorización.</p></div></li>
          <li><div><h4>Qué es voluntario</h4><p>La ley obliga a decir que las respuestas sobre datos de menores y datos sensibles son facultativas (Ley 1581, art. 12, lit. b). Pero hay dos tipos de datos. Los <b>necesarios para afiliar</b> (documento, contacto, EPS, certificado médico): si la familia no los entrega, el club no puede afiliar al jugador, porque la norma deportiva los exige (lección L3.2). Los <b>opcionales</b> (ficha de salud, fotos, redes): si no los entrega, el jugador participa igual.</p></div></li>
          <li><div><h4>Sus derechos</h4><p>Conocer, actualizar y rectificar los datos, pedir prueba de la autorización, revocarla o pedir que se supriman, y quejarse ante la Superintendencia de Industria y Comercio (art. 8).</p></div></li>
          <li><div><h4>Quién responde</h4><p>El nombre del club y un contacto para consultas y reclamos.</p></div></li>
        </ol>
        <p class="tip">La autorización se pide a más tardar al recoger los datos, es decir, en la inscripción (Decreto 1377, art. 5). Guarda la copia firmada: el club debe poder probarla (Ley 1581, art. 17).</p>`
    },
    {
      titulo: 'Quién la firma y cómo participa el jugador',
      html: `<ul>
          <li>La firma el <b>representante legal</b> del jugador: su papá, su mamá o quien tenga su representación legal. Si los padres están separados, basta la firma de quien la tenga. Si los padres no están de acuerdo (uno autoriza las fotos y el otro no), lo prudente es no publicar.</li>
          <li>Antes, el jugador tiene derecho a ser escuchado, y su opinión se valora según su madurez (Decreto 1377, art. 12). En la práctica: explícale a él también para qué se usan sus datos y sus fotos, y pregúntale si está de acuerdo.</li>
          <li>Si un jugador de 15 años no quiere que publiquen su foto, aunque su familia lo haya autorizado, lo prudente es no publicarla.</li>
          <li>Desde los 14 años, pide que el jugador también firme la autorización de imagen. No es un requisito legal, pero deja constancia de que fue escuchado.</li>
        </ul>`
    },
    {
      titulo: 'Lo opcional va aparte, y se puede retirar',
      html: `<div class="cards">
          <div><h4>Separar las finalidades</h4><p>Afiliar e inscribir al jugador es necesario. Publicar sus fotos o usarlas con un patrocinador no lo es. Cada uso opcional se autoriza por separado, con un “sí” o un “no”.</p></div>
          <div><h4>Sin condiciones</h4><p>La autorización debe ser libre (Ley 1581, art. 4, lit. c), y una autorización que es condición para jugar no lo es. Impedirle jugar por no autorizar fotos tampoco sirve a su interés superior (art. 7). Si no autoriza las fotos, el jugador juega igual.</p></div>
          <div><h4>Revocable, con un límite</h4><p>La familia puede retirar cuando quiera la autorización para los usos opcionales, como las fotos o las redes, y el club deja de usarlos desde ese momento (Ley 1581, art. 8, lit. e). Para los datos que el club necesita por ley mientras el jugador esté afiliado, la revocatoria no procede (Decreto 1377, art. 9): retirarla equivale a pedir la desafiliación.</p></div>
        </div>
        <p>Una autorización general no autoriza cualquier uso. La Corte Constitucional ha advertido contra las autorizaciones que no aclaran la finalidad del uso de la imagen (Sentencia T-634 de 2013), y la ley sobre derechos de autor protege a las personas frente al uso comercial de su retrato sin consentimiento expreso (Ley 23 de 1982, art. 87).</p>`
    }
  ],

  herramienta: {
    tipo: 'autorizacion',
    titulo: 'Arma el formato de autorización de tu club',
    intro: 'Completa los datos del club y escoge las finalidades. Las necesarias van fijas; las opcionales quedan con casillas de “sí” y “no” para que cada familia decida.'
  },

  quiz: [
    {
      q: 'La planilla dice: “Autorizo al club a usar los datos e imagen de mi hijo para lo que considere necesario”. ¿Sirve para usar su foto en el afiche de un patrocinador?',
      o: [
        ['Sí: la familia firmó y la autorización es amplia.', 0, 'La autorización debe informar todas las finalidades específicas (Decreto 1377 de 2013, art. 5).'],
        ['No: no informa una finalidad específica, y el uso comercial necesita una autorización expresa para ese fin.', 1, 'Correcto. Hay que pedir una autorización nueva y aparte.'],
        ['Sí, siempre que el jugador salga en un grupo y no solo.', 0, 'Salir en grupo no cambia la falta de una finalidad informada.']
      ]
    },
    {
      q: 'Una familia no autoriza que publiquen fotos de su hija. ¿Qué hace el club?',
      o: [
        ['La deja jugar y no publica fotos en las que se la pueda reconocer.', 1, 'Así es: las finalidades opcionales no pueden condicionar la participación.'],
        ['Le explica que, sin esa autorización, no puede jugar los partidos que se transmiten.', 0, 'Condicionar la participación a una finalidad opcional desconoce la libertad de la autorización.'],
        ['Publica las fotos, pero sin escribir su nombre.', 0, 'La imagen por sí sola identifica a la jugadora.']
      ]
    },
    {
      q: '¿Quién firma la autorización de un jugador de 14 años?',
      o: [
        ['El jugador, porque ya tiene edad para decidir.', 0, 'Firma su representante legal, después de escucharlo.'],
        ['El entrenador, en nombre del club.', 0, 'El club pide la autorización; no puede darla.'],
        ['Su representante legal, después de que el jugador haya sido escuchado.', 1, 'Correcto (Decreto 1377 de 2013, art. 12).']
      ]
    }
  ],

  reto: {
    titulo: 'Cambia el formato del club',
    texto: 'Una buena autorización evita la mayoría de los problemas con las fotos.',
    tareas: [
      'Genera el formato con la herramienta y reemplaza el texto que usa hoy el club.',
      'Pide a las familias que lo firmen al inscribir a sus hijos y en la próxima reunión.',
      'Guarda las copias firmadas con reserva y anota quién no autorizó fotos.'
    ]
  }
};
