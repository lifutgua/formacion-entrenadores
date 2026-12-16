/** Bloque Administrativo · A3. Formatos y herramientas · Lección 2: Organiza tu club desde el celular. */
export default {
  id: 'A3.2',
  lead: 'Casi todos los entrenadores y directivos tienen un celular, y con él se puede llevar buena parte del club: avisos, archivo, pagos, asistencia e inscripciones. Pero un celular también puede ser la forma más rápida de perder información o de exponer los datos de los jugadores. Aquí armas el plan digital de tu club con herramientas gratuitas y reglas sencillas.',
  momentos: { situacion: 1, clave: 6, herramienta: 4, comprueba: 2 },

  situacion: {
    titulo: 'El celular robado',
    nota: 'Caso ilustrativo; los nombres son ficticios.',
    parrafos: [
      'Al secretario de un club de Barrancas le robaron el celular. Ahí estaban las fotos de los registros civiles, la lista de pagos y el único acceso de administrador al grupo de familias y a la página del club.',
      'Durante una semana, el club no pudo publicar avisos, y nadie sabía si alguien podía ver las fotos de los documentos de los jugadores.'
    ],
    pregunta: {
      titulo: '¿Qué tendría que haber estado fuera de ese celular?',
      texto: 'Piensa en las cuentas, los archivos y los accesos.'
    }
  },

  tituloClave: 'El club en el celular, no en un celular',
  ideas: [
    {
      titulo: 'Una herramienta para cada cosa',
      html: `<div class="cards">
          <div><h4>Comunicación</h4><p>Un número de WhatsApp del club (una línea prepago o WhatsApp Business) que administren dos personas: así las familias escriben al club y no al número personal de un entrenador (lección L3.2). Para los avisos, una comunidad con un canal de anuncios y un grupo por categoría, o grupos donde solo los administradores publican. Una lista de difusión no muestra los números de todos (lección L4.2), pero solo le llega a quien tiene guardado el número del club.</p></div>
          <div><h4>Archivo</h4><p>Una carpeta en la nube a nombre del correo del club, con subcarpetas y acceso solo para quien lo necesita.</p></div>
          <div><h4>Pagos y asistencia</h4><p>Dos archivos separados: pagos para la tesorería y quien revisa; asistencia para la coordinación y los entrenadores (lección A3.1). El entrenador necesita los contactos de emergencia, no las cuotas (lección L4.2).</p></div>
          <div><h4>Inscripciones</h4><p>Un formulario en línea para los datos básicos, con el aviso de privacidad. Para los documentos, lo más sencillo suele ser recibirlos en persona el día de la inscripción o por un chat privado con el número del club, y pasarlos a la carpeta del club el mismo día: en los formularios de Google, subir archivos exige que la familia entre con una cuenta de Google, y muchas no la tienen. La firma del acudiente en la ficha y en la autorización sigue siendo necesaria (lección L4.2).</p></div>
        </div>
        <p class="tip">Usa herramientas gratuitas que la gente ya conoce. Una aplicación nueva que nadie entiende se abandona en un mes.</p>`
    },
    {
      titulo: 'Las cuentas son del club',
      html: `<ol class="ladder">
          <li><div><h4>Primero, los celulares</h4><p>Quien maneje información del club tiene bloqueo de pantalla con clave o huella, el borrado a distancia activado (“Encontrar mi dispositivo” en Android, “Buscar” en iPhone) y la descarga automática de fotos de WhatsApp desactivada, para que los documentos que llegan por chat no queden en la galería.</p></div></li>
          <li><div><h4>Un correo del club</h4><p>Todas las cuentas (nube, redes, formularios) se crean con ese correo, no con el personal de un directivo.</p></div></li>
          <li><div><h4>Dos administradores, mínimo</h4><p>En el correo, la nube, el grupo de familias y las redes. Si uno pierde el celular, el otro sigue.</p></div></li>
          <li><div><h4>Verificación en dos pasos</h4><p>Actívala en el correo del club y en el WhatsApp de quienes administran. Es gratis y evita la mayoría de los robos de cuenta.</p></div></li>
          <li><div><h4>Cambio de claves</h4><p>Cuando alguien deja su función, entrega los accesos con acta y se cambian las claves (lección A1.2).</p></div></li>
        </ol>`
    },
    {
      titulo: 'Cuidar los datos de los jugadores',
      html: `<ul>
          <li>No guardes fotos de registros civiles o fichas de salud en la galería del celular: súbelas a la carpeta del club y bórralas del teléfono.</li>
          <li>Ningún listado con datos de jugadores va en un enlace abierto ni en un grupo (lección L4.2).</li>
          <li>Los grupos son con las familias, no con los jugadores (lección L3.2).</li>
          <li>Una vez al mes, copia de seguridad de lo importante, con una persona encargada y un lugar fijo (por ejemplo, el segundo administrador, en una memoria que se guarda en la sede), y respaldo en papel de lo esencial: la lista de contactos de emergencia debe funcionar aunque no haya señal.</li>
          <li>Los servicios gratuitos guardan la información en servidores que pueden estar fuera de Colombia: la política de datos del club debe decirlo (lección L4.2).</li>
        </ul>
        <p class="tip">Si en tu zona la señal es mala, no pasa nada: el papel sigue siendo el formato principal y el celular sirve para fotografiarlo y guardarlo cuando haya conexión.</p>`
    },
    {
      titulo: 'Si se pierde o roban un celular con información del club',
      html: `<ol class="ladder">
          <li><div><h4>Bloquea la línea</h4><p>Llama al operador para bloquear la línea, así nadie puede usar el WhatsApp con ese número.</p></div></li>
          <li><div><h4>Cambia las claves y borra el celular</h4><p>Desde otro equipo, cambia las claves del correo y la nube del club y, si se puede, borra el celular a distancia.</p></div></li>
          <li><div><h4>Quita el número de las cuentas</h4><p>El otro administrador saca el número perdido del grupo, la comunidad y las redes del club.</p></div></li>
          <li><div><h4>Avisa</h4><p>Si en el celular había documentos o datos de jugadores, avisa a las familias. El club debe informar a la Superintendencia de Industria y Comercio cuando se violan los códigos de seguridad y hay riesgo para la información (lección L4.2).</p></div></li>
        </ol>`
    }
  ],

  herramienta: {
    tipo: 'digital',
    titulo: 'Arma el plan digital del club',
    intro: 'Escribe lo que el club usa hoy para cada cosa y marca lo que ya cumple. La herramienta agrega la estructura de carpetas y te dice qué mejorar primero.'
  },

  quiz: [
    {
      q: 'La página del club en redes la creó hace años un entrenador con su correo personal, y él es el único administrador. Se va del club. ¿Qué es lo primero?',
      o: [
        ['Crear una página nueva y olvidar la anterior.', 0, 'El club pierde sus seguidores, y la página vieja queda en manos de alguien que ya no está.'],
        ['Pedirle, antes de que se vaya, que agregue como administradores a dos personas del club y cambie el correo de la cuenta al del club.', 1, 'Correcto: así la página queda en manos del club. Déjalo en el acta de entrega.'],
        ['Dejarlo como está: es de confianza.', 0, 'Aunque lo sea, si pierde el acceso o el interés, el club pierde la página.']
      ]
    },
    {
      q: 'Para agilizar las inscripciones, un directivo propone pedir por el grupo de familias que cada una envíe la foto del registro civil de su hijo. ¿Qué responderías?',
      o: [
        ['Está bien: es lo más rápido.', 0, 'En un grupo, todos verían los documentos de todos los jugadores.'],
        ['Mejor que cada familia los entregue en persona o en privado al número del club, y que se guarden en la carpeta del club con acceso restringido.', 1, 'Así es: los documentos de menores no circulan en grupos (lección L4.2), y llegan a un número del club, no al de una persona.'],
        ['Pedirlos por correo a la cuenta personal del secretario.', 0, 'Quedan en una cuenta personal, fuera del control del club.']
      ]
    }
  ],

  reto: {
    titulo: 'Cuentas a salvo',
    texto: 'Un club que depende del celular de una persona está a un robo de perder su información.',
    tareas: [
      'Crea el correo del club, si no existe, y pasa a él las cuentas importantes.',
      'Agrega un segundo administrador en cada cuenta, activa la verificación en dos pasos y revisa el bloqueo y el borrado a distancia de los celulares.',
      'Sube a la carpeta del club los documentos que estén en celulares personales y bórralos de ahí.'
    ]
  }
};
