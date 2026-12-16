/** Bloque Legal · L4. Afiliaciones · Lección 2: Afiliar jugadores al club y pedir la autorización de datos. */
export default {
  id: 'L4.2',
  lead: 'Entrenar con el club no es estar afiliado. Aquí ves cómo se afilia un jugador, qué hacer si viene de otro club y cómo pedir bien la autorización para tratar sus datos y su imagen. Al final te llevas el formato de autorización de tu club.',
  momentos: { situacion: 1, clave: 7, herramienta: 3, comprueba: 2 },

  situacion: {
    titulo: 'El jugador que “ya era nuestro”',
    nota: 'Caso ilustrativo; los nombres son ficticios.',
    parrafos: [
      'Kevin, de 13 años, llevaba un año entrenando en el club de Orlando, en Riohacha. Nadie le había pedido documentos: “ya es de los nuestros”. Cuando Orlando quiso inscribirlo en el torneo, la liga encontró que Kevin seguía registrado en su club anterior, que no le había dado la autorización de transferencia.',
      'Además, la familia de Kevin se enteró de que su foto estaba en la página del club, con nombre y colegio, y en una hoja de cálculo que el entrenador compartía con los papás estaban la dirección y la EPS de todos los jugadores. La mamá preguntó quién había autorizado eso.'
    ],
    pregunta: {
      titulo: '¿Qué faltó?',
      texto: 'Piensa en dos cosas distintas: lo que hace falta para que un jugador pertenezca al club, y lo que hace falta para usar sus datos y su imagen.'
    }
  },

  tituloClave: 'Afiliar bien y cuidar los datos',
  ideas: [
    {
      titulo: 'Cómo se afilia un jugador',
      html: `<p>Quien entra después de la fundación se afilia con un <b>documento de afiliación</b> que expide la administración del club (Resolución 410 de 2026 del Ministerio del Deporte, arts. 6 y 7). El jugador, o su representante legal si es menor, presenta (art. 8):</p>
        <ol class="docs">
          <li>Petición escrita con nombre, documento, dirección, fecha y lugar de nacimiento, y el deporte.</li>
          <li>Copia del documento de identidad.</li>
          <li>Certificado de afiliación a salud.</li>
          <li>Certificado médico de salud general y aptitud físico-deportiva.</li>
          <li>Si viene de otro club, la autorización de transferencia de ese club.</li>
          <li>Compromiso de participación y de cumplir las normas del deporte.</li>
          <li>Aceptación de las normas antidopaje.</li>
          <li>Cuota de afiliación, si la asamblea la aprobó.</li>
          <li>Los demás requisitos de los estatutos.</li>
        </ol>
        <p class="tip">Hasta que exista el documento de afiliación, el jugador no hace parte del club y no lo puedes inscribir a su nombre. Si una familia no tiene EPS, oriéntala antes (lección L2.1): un niño migrante con Permiso por Protección Temporal puede afiliarse, y la atención de urgencias no se le niega a ningún niño. Una carta en la que la familia “asume las lesiones” no libera al club de su deber de cuidado.</p>`
    },
    {
      titulo: 'Si el jugador viene de otro club',
      html: `<ul>
          <li>Necesita la <b>autorización de transferencia</b> (renuncia a la afiliación) que expide la administración del club anterior (art. 8, num. 5). Pídela por escrito; si es menor, la firma su representante legal.</li>
          <li>La Resolución 410 no fija condiciones para darla. En el fútbol, además, la transferencia queda registrada en la Federación por medio de la liga, y el Estatuto del Jugador de la FCF tiene sus propias reglas. Lo vemos a fondo en el capítulo L5.</li>
          <li>Si el club anterior se niega o no responde, pide la respuesta por escrito y consulta a la liga. Ayuda que los estatutos de cada club fijen un plazo para responder estas solicitudes (lección L3.1); si se vence, pide a la liga que intervenga.</li>
        </ul>
        <p class="tip">Si la familia debe cuotas al club anterior, la deuda es de la familia, no del jugador: se cobra por las vías normales, pero no se usa para impedir que juegue. Con un menor prima su interés superior (Ley 1098 de 2006, art. 8). Y no inscribas en torneos a un jugador que viene de otro club hasta tener la autorización.</p>`
    },
    {
      titulo: 'Los datos de un menor se pueden tratar, con condiciones',
      html: `<div class="cards">
          <div><h4>La regla</h4><p>La Ley 1581 de 2012 protege especialmente los datos de niños y adolescentes (art. 7). Se pueden tratar cuando el uso responde a su interés superior y respeta sus derechos, con la <b>autorización del representante legal</b>, después de escuchar la opinión del jugador según su madurez (Decreto 1377 de 2013, art. 12).</p></div>
          <div><h4>Lo que se informa</h4><p>Qué datos y para qué (todas las finalidades, concretas), qué respuestas son voluntarias, los derechos de la familia (conocer, actualizar, rectificar, revocar, quejarse ante la Superintendencia de Industria y Comercio) y quién responde por el club (Ley 1581, arts. 8 y 12). Además, el club debe tener una <b>política de tratamiento</b> corta y por escrito, y la autorización remite a ella (Decreto 1377 de 2013, art. 13). La herramienta te deja un borrador.</p></div>
          <div><h4>Datos sensibles</h4><p>Los datos de salud son sensibles (art. 5), y ninguna actividad se puede condicionar a que se entreguen (Decreto 1377, art. 6). La norma deportiva exige el certificado médico de aptitud (Resolución 410, art. 8), pero el club solo necesita saber si el jugador está <b>apto</b>: pide que el certificado diga eso, sin diagnósticos. Cualquier otro dato de salud, como una ficha de alergias o medicamentos, es opcional, se pide con autorización expresa y se guarda con acceso restringido.</p></div>
        </div>
        <p class="tip">La autorización se pide al recoger los datos, es decir, en la afiliación, y el club debe poder probarla: guarda la copia firmada (Decreto 1377, art. 5; Ley 1581, art. 17). Del certificado de afiliación a salud basta saber a qué EPS pertenece el jugador. Y un club pequeño normalmente no tiene que inscribir sus bases de datos en el registro de la Superintendencia, que hoy aplica a entidades con activos altos; si el club crece mucho, consúltalo.</p>`
    },
    {
      titulo: 'Lo necesario y lo opcional, por separado',
      html: `<ul>
          <li><b>Necesario:</b> los datos para afiliar e inscribir al jugador y comunicarse con la familia. Si la familia no los entrega, el club no puede afiliarlo, porque la norma deportiva los exige.</li>
          <li><b>Opcional:</b> la ficha de salud, las fotos para uso interno, las fotos en redes, el nombre junto a la foto. Cada uso se autoriza por separado, con un “sí” o un “no”, y <b>el jugador juega igual</b> si la familia dice que no.</li>
          <li><b>Revocable:</b> la familia puede retirar cuando quiera la autorización de lo opcional, y el club deja de usarlo desde ese momento.</li>
          <li><b>La imagen:</b> una autorización general no permite cualquier uso. Nada de fotos con nombre completo, colegio o barrio, y nada de uso comercial (un patrocinador) sin autorización expresa. Si el jugador no quiere que publiquen su foto, aunque su familia lo haya autorizado, lo prudente es no publicarla. En las fotos de grupo, ubica al jugador sin autorización de espaldas o fuera del cuadro, o no publiques la foto si se le reconoce.</li>
        </ul>
        <p class="tip"><b>Las cinco reglas prácticas:</b> pide solo lo que necesitas; guárdalo en un lugar con acceso restringido; no compartas listas con datos en grupos; borra lo que ya no necesitas (salvo el expediente de formación, que se conserva aunque el jugador se vaya porque sirve para los derechos de formación, capítulo L5); y si los datos se filtran, avisa a las familias y corrige de inmediato. Cómo manejar las redes del club, en el bloque Administrativo (A8.1).</p>`
    }
  ],

  herramienta: {
    tipo: 'autorizacion',
    titulo: 'Arma el formato de autorización de tu club',
    intro: 'Completa los datos del club y escoge las finalidades. Las necesarias van fijas; las opcionales quedan con casillas de “sí” y “no” para que cada familia decida. Debajo sale un borrador de la política de tratamiento del club.'
  },

  quiz: [
    {
      q: 'Kevin entrena hace un año con el club de Orlando, pero sigue registrado en su club anterior. ¿Qué debe hacer Orlando?',
      o: [
        ['Inscribirlo de todas formas: si entrena con el club, ya es del club.', 0, 'Entrenar no es estar afiliado. Sin documento de afiliación y sin la autorización del club anterior, no se puede inscribir.'],
        ['Pedir, con la familia, la autorización de transferencia del club anterior, completar los requisitos del artículo 8 y expedirle el documento de afiliación.', 1, 'Correcto. Primero la transferencia y la afiliación; después la inscripción en el torneo.'],
        ['Pedirle a la familia que firme una carta diciendo que el jugador quiere cambiarse; con eso basta.', 0, 'La voluntad de la familia es necesaria, pero la norma pide la autorización que expide el club anterior (art. 8).']
      ]
    },
    {
      q: 'Una familia no autoriza que publiquen fotos de su hija en las redes del club. ¿Qué es correcto?',
      o: [
        ['La jugadora no puede ser convocada a los partidos, porque en los partidos se toman fotos.', 0, 'Condicionar la participación a la autorización de fotos la vuelve obligatoria, y la autorización debe ser libre.'],
        ['La jugadora participa igual y el club no publica fotos en las que se la reconozca.', 1, 'Así es. Las finalidades opcionales se autorizan por separado y no condicionan la participación.'],
        ['El club puede publicar fotos grupales con su nombre, porque no son individuales.', 0, 'Si se la reconoce, y más con su nombre, se está usando su imagen sin autorización.']
      ]
    },
    {
      q: 'El entrenador quiere guardar en su celular la ficha de salud de cada jugador para actuar en una emergencia. ¿Qué debe tener en cuenta?',
      o: [
        ['Es un dato sensible: necesita autorización expresa y separada de la familia, y debe guardarse con acceso restringido.', 1, 'Correcto. Los datos de salud son sensibles (Ley 1581, art. 5); su entrega es voluntaria y su cuidado, mayor.'],
        ['Nada especial: si es para una emergencia, no hace falta autorización.', 0, 'La finalidad es buena, pero igual se necesita la autorización de la familia y un buen cuidado del dato.'],
        ['Que lo comparta con todos los papás, para que cualquiera pueda ayudar.', 0, 'Compartir datos de salud en un grupo es justo lo que no se debe hacer.']
      ]
    }
  ],

  reto: {
    titulo: 'Revisa los expedientes y el formato',
    texto: 'La afiliación y la autorización se prueban con papeles, no con la palabra.',
    tareas: [
      'Revisa que cada jugador tenga su documento de afiliación y los requisitos del artículo 8.',
      'Arma el formato de autorización con la herramienta y pídelo a las familias que no lo han firmado.',
      'Busca listas con datos de jugadores en grupos o carpetas compartidas y retíralas.'
    ]
  }
};
