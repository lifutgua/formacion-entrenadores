/** Bloque Legal · L6. Datos e imagen · Lección 1: Los datos de los jugadores: qué pedir, cómo guardarlos y hasta cuándo. */
export default {
  id: 'L6.1',
  lead: 'Un club maneja muchos datos de menores: documentos, direcciones, teléfonos, fichas de salud. La ley permite tratarlos, pero con reglas. Aquí ves cuáles son y qué tiene que tener un club pequeño. Al final te llevas el inventario de datos de tu club y una política de tratamiento lista para completar.',
  momentos: { situacion: 1, clave: 8, herramienta: 3, comprueba: 3 },

  situacion: {
    titulo: 'La hoja de cálculo compartida',
    nota: 'Caso ilustrativo; los nombres son ficticios.',
    parrafos: [
      'En un club de Uribia, el tesorero armó una hoja de cálculo con los datos de los 60 jugadores: nombre, documento, dirección, teléfono de la familia, colegio, EPS y quién estaba al día con la cuota. Para que todos la tuvieran, la compartió con un enlace abierto en el grupo de entrenadores.',
      'Tres años después, la hoja seguía ahí, con jugadores que ya no estaban en el club. Un día, un papá llamó furioso: un desconocido le había escrito por WhatsApp a su hijo diciendo que lo conocía “del club”.'
    ],
    pregunta: {
      titulo: '¿Qué reglas se rompieron?',
      texto: 'Piensa en qué datos se pidieron, quién podía verlos y cuánto tiempo se guardaron. Y piensa también en el mensaje del desconocido: ¿es solo un problema de datos?'
    }
  },

  tituloClave: 'Pocos datos, bien guardados y por el tiempo necesario',
  ideas: [
    {
      titulo: 'Los datos de un menor se pueden tratar, con condiciones',
      html: `<ul>
          <li>La Ley 1581 de 2012 dice que el tratamiento de datos de niños está proscrito, salvo los de naturaleza pública (art. 7). La Corte Constitucional aclaró que sí pueden tratarse cuando el fin responde a su <b>interés superior</b> y se respetan sus derechos (Sentencia C-748 de 2011).</li>
          <li>Afiliar a un jugador, inscribirlo en un torneo o llamar a su familia en una emergencia son fines que lo benefician. Por eso el club puede tratar esos datos, con la autorización de su representante legal y después de escuchar al jugador (Decreto 1377 de 2013, art. 12).</li>
          <li>Esas reglas aplican también al entrenador que guarda en su celular los contactos de los jugadores para el club: la ley solo excluye los archivos de uso exclusivamente personal o doméstico (Ley 1581, art. 2). Y aplican al club sin personería, en el que responden los directivos como personas (lección L2.1).</li>
        </ul>`
    },
    {
      titulo: 'Las cinco reglas prácticas',
      html: `<ol class="ladder">
          <li><div><h4>Solo lo necesario</h4><p>Solo se recogen los datos pertinentes y adecuados para una finalidad que la familia conoce (Ley 1581, art. 4, lit. b; Decreto 1377 de 2013, art. 4). Los que exige la norma deportiva para afiliar son necesarios (lección L3.2); los demás, como la ficha de salud o las fotos, son opcionales. Si no sabes para qué pides un dato, no lo pidas.</p></div></li>
          <li><div><h4>Con autorización</h4><p>Previa, expresa e informada, y en un medio que se pueda consultar después (arts. 4 y 9). El silencio nunca es autorización (Decreto 1377, art. 7). La vemos en la lección L6.2.</p></div></li>
          <li><div><h4>Acceso restringido</h4><p>Los datos personales no pueden estar disponibles en internet sin control de acceso (art. 4, lit. f). Nada de enlaces abiertos ni de listas en grupos.</p></div></li>
          <li><div><h4>Seguridad y reserva</h4><p>Papel bajo llave, archivos con contraseña, y solo quien los necesita para su función (art. 4, lit. g y h). Las cuotas y deudas no se comparten con todos. En los grupos de WhatsApp de familias todos ven el número de todos: avísalo o usa listas de difusión. Y los jugadores no van en grupos con adultos que no sean su familia (lección L4.1).</p></div></li>
          <li><div><h4>Por el tiempo necesario</h4><p>Cumplida la finalidad, los datos se suprimen, salvo que haya un deber de conservarlos (Decreto 1377, art. 11). Por ejemplo, la ficha de salud se destruye cuando el jugador se va, pero el informe de lesión se conserva (lecciones L5.1 y L5.3).</p></div></li>
        </ol>`
    },
    {
      titulo: 'Lo que tiene que tener el club',
      html: `<div class="cards">
          <div><h4>Autorizaciones firmadas</h4><p>Pedirlas y conservar copia (Ley 1581, art. 17, lit. b).</p></div>
          <div><h4>Política de tratamiento</h4><p>Un documento corto en lenguaje sencillo con el responsable, las finalidades, los derechos y cómo reclamar (art. 17, lit. k; Decreto 1377, art. 13). La herramienta te deja un modelo.</p></div>
          <div><h4>Alguien que responda</h4><p>Una persona que atienda consultas en 10 días hábiles y reclamos en 15 (Ley 1581, arts. 14 y 15).</p></div>
          <div><h4>Registro Nacional de Bases de Datos</h4><p>No lo necesita un club pequeño: deben inscribirse las entidades sin ánimo de lucro con activos de más de 100.000 UVT (Decreto 090 de 2018). Pero el club sí debe cumplir todo lo demás.</p></div>
        </div>
        <p class="tip">Las multas de la Superintendencia de Industria y Comercio pueden llegar a 2.000 salarios mínimos (Ley 1581, art. 23). Y quien divulgue o use datos personales sin estar facultado y con provecho propio o de un tercero puede cometer un delito (Código Penal, art. 269F).</p>`
    },
    {
      titulo: 'Si los datos ya se filtraron',
      html: `<p>Que un desconocido contacte a un jugador con información del club no es solo un problema de datos: es una <b>alerta de protección</b>.</p>
        <ol class="ladder">
          <li><div><h4>Protege al jugador</h4><p>Si un desconocido contactó a un jugador, activa la ruta de protección (lección L4.3): que no responda, anota el número sin reenviar nada y denuncia en la línea 141 del ICBF o en la Fiscalía (122).</p></div></li>
          <li><div><h4>Avisa a las familias</h4><p>Cuéntales a las familias de los jugadores cuyos datos estaban expuestos, para que estén atentas.</p></div></li>
          <li><div><h4>Cierra la filtración</h4><p>Quita el enlace o el listado y revisa quién tuvo acceso.</p></div></li>
          <li><div><h4>Informa a la Superintendencia</h4><p>El club debe informar a la Superintendencia de Industria y Comercio cuando se violan los códigos de seguridad y hay riesgos para la información (Ley 1581, art. 17, lit. n).</p></div></li>
        </ol>`
    }
  ],

  herramienta: {
    tipo: 'checklist',
    titulo: 'Haz el inventario de datos de tu club',
    intro: 'Revisa qué datos maneja el club y cómo los cuida. No escribas aquí datos de ningún jugador. Al final queda un modelo de política de tratamiento para completar y entregar a las familias.',
    tituloSalida: 'INVENTARIO DE DATOS DEL CLUB',
    campos: [
      { id: 'responsable', etiqueta: 'Responsable de los datos en el club', placeholder: 'Nombre y cargo' },
      { id: 'donde', etiqueta: 'Dónde se guardan los datos', placeholder: 'Ej.: carpeta en la sede, archivo con contraseña del secretario' }
    ],
    requeridos: ['responsable', 'donde'],
    grupos: [
      { nombre: 'Qué datos pedimos', items: [
        { t: 'Sabemos para qué sirve cada dato que pedimos, y quitamos los que no usamos.', nota: 'Revisa el formulario de inscripción dato por dato.' },
        { t: 'Los datos de salud son voluntarios y van aparte (lección L5.1).', nota: 'Separa la ficha de salud del formulario de inscripción.' }
      ] },
      { nombre: 'Autorización y política', items: [
        { t: 'Cada familia firmó la autorización, y guardamos copia.', nota: 'Usa el formato de la lección L6.2.' },
        { t: 'El club tiene una política de tratamiento escrita, disponible para las familias.', nota: 'Completa el modelo del final.' },
        { t: 'Hay una persona encargada de atender consultas y reclamos.', nota: 'Consultas: 10 días hábiles. Reclamos: 15 días hábiles.' }
      ] },
      { nombre: 'Cómo los guardamos', items: [
        { t: 'Ningún listado con datos de jugadores está en un enlace abierto ni en grupos de WhatsApp.', nota: 'Quita los enlaces públicos y borra los listados de los grupos.' },
        { t: 'Solo acceden quienes los necesitan para su función.', nota: 'El entrenador necesita contactos de emergencia, no las cuotas.' },
        { t: 'Los papeles están bajo llave y los archivos tienen contraseña.', nota: 'Un cajón con llave y una contraseña sirven.' },
        { t: 'En los grupos de familias avisamos que todos ven los números, y ningún jugador está en grupos con adultos que no sean su familia.', nota: 'Usa listas de difusión o grupos solo de familias.' }
      ] },
      { nombre: 'Hasta cuándo', items: [
        { t: 'Cuando un jugador se va, suprimimos los datos que ya no necesitamos.', nota: 'Fija una fecha al final de cada temporada para revisarlo.' },
        { t: 'Conservamos solo lo que hay que guardar: informes de lesión, actas y documentos de afiliación.', nota: 'Lección L5.3.' }
      ] },
      { nombre: 'Si hay una filtración', items: [
        { t: 'Sabemos qué hacer si se filtran los datos: proteger al jugador, avisar a las familias, cerrar la filtración e informar a la Superintendencia.', nota: 'Si un desconocido contactó a un jugador, activa la ruta de la lección L4.3.' }
      ] }
    ],
    veredicto: r => r.si === r.total ? 'El club maneja bien los datos de sus jugadores.' : 'Empieza por quitar los enlaces abiertos y los listados de los grupos: es lo más urgente.',
    anexo: `MODELO DE POLÍTICA DE TRATAMIENTO DE DATOS (completar, imprimir y entregar a las familias)
1. Responsable: [nombre del club], domicilio [dirección], correo [correo], teléfono [teléfono].
2. Qué datos tratamos y para qué: datos de identificación y contacto del jugador y su familia, para afiliarlo al club, inscribirlo en torneos (incluida su entrega a la liga y a los organizadores), comunicarnos con la familia y probar su formación en el club para reclamar los derechos de formación. Con autorización aparte: ficha de salud para urgencias, y fotos y videos según lo que autorice cada familia. Para comunicarnos y guardar información usamos servicios como [WhatsApp, Google Drive, Facebook], cuyos servidores pueden estar fuera de Colombia.
3. Datos de menores: solo los tratamos en su interés superior, con autorización del representante legal y después de escuchar al jugador. Las respuestas sobre datos de menores y datos sensibles son voluntarias; sin los datos que exige la norma deportiva, el club no puede afiliar ni inscribir al jugador.
4. Derechos: conocer, actualizar y rectificar los datos; pedir prueba de la autorización; saber cómo se han usado; revocar la autorización o pedir que se supriman, cuando no haya un deber de conservarlos; acceder a ellos gratis; y quejarse ante la Superintendencia de Industria y Comercio (Ley 1581 de 2012, art. 8). La autorización para los usos opcionales se puede retirar en cualquier momento; la de los datos que el club debe conservar por ley mientras el jugador esté afiliado no, y retirarla equivale a pedir la desafiliación (Decreto 1377 de 2013, art. 9).
5. Quién atiende: [nombre o cargo], en [correo o teléfono].
6. Cómo reclamar: por escrito, con nombre, documento, descripción de lo que pide y forma de contacto. Las consultas se responden en máximo 10 días hábiles y los reclamos en máximo 15 días hábiles.
7. Cuánto tiempo guardamos los datos: mientras el jugador esté en el club. Después se suprimen, salvo los que debamos conservar como prueba (informes de lesión, y las constancias de inscripción del expediente de formación, hasta dos años después de la temporada en que el jugador cumpla 23) y los documentos del archivo del club (actas, resoluciones y listados de afiliación).
8. Vigencia: esta política rige desde [fecha]. Versión [número], actualizada el [fecha]. Se entrega o se muestra a cada familia al momento de la inscripción.`
  },

  quiz: [
    {
      q: 'Un entrenador dice: “La ley prohíbe tratar datos de niños, así que el club no puede guardar ni el teléfono de las familias”. ¿Qué es correcto?',
      o: [
        ['Tiene razón: el art. 7 de la Ley 1581 prohíbe tratar datos de menores.', 0, 'La Corte aclaró que pueden tratarse si el fin responde al interés superior del menor (C-748 de 2011).'],
        ['Se pueden tratar si sirven al interés superior del jugador, con autorización de su representante y escuchándolo.', 1, 'Correcto (Ley 1581, art. 7; Decreto 1377 de 2013, art. 12).'],
        ['Se pueden tratar libremente, porque los datos de los jugadores son públicos.', 0, 'Teléfonos, direcciones y datos de salud no son públicos.']
      ]
    },
    {
      q: 'El club tiene una hoja de cálculo con los datos de los jugadores. ¿Cuál es la forma correcta de compartirla con los entrenadores?',
      o: [
        ['Con un enlace abierto en el grupo de entrenadores, para que todos la tengan.', 0, 'Los datos personales no pueden estar en internet sin control de acceso (Ley 1581, art. 4, lit. f).'],
        ['Dar a cada entrenador solo los datos que necesita, por ejemplo los contactos de emergencia de su categoría.', 1, 'Así es: acceso restringido y solo lo necesario.'],
        ['Imprimirla y pegarla en la sede, para que nadie tenga que pedirla.', 0, 'Así queda a la vista de cualquiera que pase.']
      ]
    },
    {
      q: 'Un jugador se fue del club hace dos años. ¿Qué hace el club con sus datos?',
      o: [
        ['Los guarda siempre, por si vuelve.', 0, 'Cumplida la finalidad, los datos se suprimen (Decreto 1377 de 2013, art. 11).'],
        ['Los borra todos, incluidos los informes de lesión.', 0, 'Los informes de lesión se conservan como prueba (lección L5.3).'],
        ['Suprime los que ya no necesita y conserva solo los que debe guardar como prueba.', 1, 'Correcto: se conservan solo si hay un deber de hacerlo.']
      ]
    },
    {
      q: 'Un papá cuenta que un desconocido le escribió a su hijo diciendo que lo conocía “del club”. El listado del club estaba en un enlace abierto. ¿Qué haces primero?',
      o: [
        ['Quitas el enlace y das el problema por resuelto.', 0, 'Cerrar la filtración es necesario, pero primero está la protección del jugador.'],
        ['Activas la ruta de protección: que el jugador no responda, anotas el número y denuncias; luego avisas a las familias, cierras la filtración e informas a la Superintendencia.', 1, 'Correcto (lección L4.3; Ley 1581, art. 17, lit. n).'],
        ['Le escribes al desconocido para preguntarle quién es.', 0, 'Contactarlo puede alertarlo y poner en riesgo la investigación.']
      ]
    }
  ],

  reto: {
    titulo: 'Limpia los datos del club',
    texto: 'Lo más urgente suele ser lo más fácil de arreglar.',
    tareas: [
      'Busca listados de jugadores en enlaces abiertos o en grupos de WhatsApp y quítalos.',
      'Completa el modelo de política de tratamiento y preséntalo a la junta.',
      'Define quién atiende las consultas de las familias sobre sus datos.'
    ]
  }
};
