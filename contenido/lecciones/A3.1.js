/** Bloque Administrativo · A3. Formatos y herramientas · Lección 1: Los 5 formatos que todo club necesita. */
export default {
  id: 'A3.1',
  lead: 'La mayoría de los problemas de un club pequeño empiezan con algo que no quedó escrito: quién pagó, en qué se gastó, quién vino, qué se decidió, a quién se le prestó el uniforme. No hace falta un sistema costoso: bastan cinco formatos sencillos, usados siempre igual. Aquí armas el kit con el nombre de tu club.',
  momentos: { situacion: 1, clave: 6, herramienta: 4, comprueba: 2 },

  situacion: {
    titulo: '¿Quién pagó marzo?',
    nota: 'Caso ilustrativo; los nombres son ficticios.',
    parrafos: [
      'En la reunión de fin de año de un club de Uribia, la tesorera dijo que faltaban 600.000 pesos de mensualidades. Varias familias juraron que habían pagado en efectivo al entrenador o a ella, pero nadie tenía recibo.',
      'Esa misma noche, alguien preguntó qué se había decidido en la reunión de junio sobre los uniformes. Nadie lo recordaba igual, y no había acta.'
    ],
    pregunta: {
      titulo: '¿Qué papeles habrían evitado esa discusión?',
      texto: 'Piensa en qué tenía que quedar escrito cada vez que pasaba algo.'
    }
  },

  tituloClave: 'Cinco formatos, siempre iguales',
  ideas: [
    {
      titulo: 'El kit básico',
      html: `<ol class="ladder">
          <li><div><h4>Ficha de inscripción</h4><p>Datos del jugador y de su familia, contactos de emergencia y quién puede recogerlo. Se adjuntan los requisitos para afiliar (copia del documento, certificado de EPS y certificado médico, lección L3.2) y la autorización de datos e imagen (lección L6.2). La ficha de salud va aparte y es voluntaria (lección L5.1). Si la ficha incluye los datos y compromisos de la lección L3.2 y la firma el acudiente, sirve también como solicitud de afiliación. Pide solo los datos que vas a usar (lección L6.1).</p></div></li>
          <li><div><h4>Asistencia</h4><p>Una hoja por categoría y por mes. Muestra quién se está alejando antes de que se vaya: como regla práctica, tres faltas seguidas sin aviso son una señal para llamar a la familia (capítulo A7). También es un respaldo de los años de formación, aunque no reemplaza la inscripción oficial del jugador (lección L9.2).</p></div></li>
          <li><div><h4>Recibo y comprobante de pago</h4><p>Cada peso que entra tiene recibo numerado, con copia para el club (lección L7.2): fecha, quién paga y por qué jugador, concepto, valor, forma de pago y quién recibe. Cada peso que sale tiene su comprobante firmado por quien recibe (lección L7.3). Protegen a la familia que pagó, a quien recibió y a la tesorería. Si el club tiene personería, pregúntale al contador si debe facturar las mensualidades: el recibo interno no reemplaza la factura electrónica.</p></div></li>
          <li><div><h4>Acta de reunión</h4><p>Fecha, lugar, asistentes (y quórum, si es junta o asamblea), temas, decisiones con su votación, compromisos con responsable y fecha, y firmas. Las de la junta y la asamblea siguen los estatutos (lección L2.3), se numeran por órgano y se guardan en orden: las actas de elección se presentan para actualizar el reconocimiento (lección L2.2).</p></div></li>
          <li><div><h4>Inventario y préstamo</h4><p>Cuánto material tiene el club, en qué estado, cuál llegó de patrocinadores o donaciones (capítulo A5) y a quién se le prestó cada uniforme, con la firma del acudiente. Si un jugador pierde o daña el uniforme, el club busca una solución con la familia, pero no lo deja por fuera.</p></div></li>
        </ol>`
    },
    {
      titulo: 'Reglas para que funcionen',
      html: `<div class="cards">
          <div><h4>Siempre el mismo formato</h4><p>Nada de papelitos sueltos ni cuadernos distintos por entrenador.</p></div>
          <div><h4>Numerados y fechados</h4><p>Los recibos y las actas llevan número. Si un recibo se daña, se anula y se guarda, no se arranca.</p></div>
          <div><h4>Un lugar para cada cosa</h4><p>En la carpeta del club o en la nube del club, no en la casa de nadie (lección A1.2).</p></div>
          <div><h4>Con cuidado de los datos</h4><p>Las fichas tienen datos de menores: bajo llave o con contraseña, y solo para quien las necesita (lección L6.1).</p></div>
        </div>`
    },
    {
      titulo: 'Papel o celular',
      html: `<p>Los dos sirven. Lo importante es que el club elija uno para cada formato y lo use siempre.</p>
        <ul>
          <li><b>Papel:</b> funciona sin señal ni batería. Toma una foto al final del mes y guárdala en la nube del club.</li>
          <li><b>Celular:</b> una hoja de cálculo para pagos y asistencia, o un formulario para inscripciones (lección A3.2). La ficha firmada y la autorización de datos siguen necesitando la firma del acudiente.</li>
        </ul>
        <p class="tip">Si tu club no usa ningún formato hoy, empieza por dos: el recibo numerado y el acta. Son los que más discusiones evitan.</p>`
    },
    {
      titulo: 'Otros formatos del curso',
      html: `<p>El club ya tiene otros formatos repartidos en el curso. Guárdalos junto con este kit:</p>
        <div class="cards">
          <div><h4>Jugadores</h4><p>Expediente de afiliación (L3.2), ficha de salud voluntaria (L5.1), autorización de datos e imagen (L6.2), expediente de formación (L9.2).</p></div>
          <div><h4>Adultos</h4><p>Registro de adultos verificados (L4.1) y ficha de vinculación (L8.1).</p></div>
          <div><h4>Cuando algo pasa</h4><p>Protocolo de emergencia (I4), informe de lesión (L5.3), protocolo ante un caso de protección (L4.3).</p></div>
          <div><h4>Gestión</h4><p>Mapa de quién hace qué y calendario de vencimientos (A1.2), calendario de la temporada (A2.1), lista del día de partido (A2.3).</p></div>
        </div>`
    }
  ],

  herramienta: {
    tipo: 'formatos',
    titulo: 'Arma el kit de formatos del club',
    intro: 'Elige los formatos y escribe los datos del club. El recibo sale junto con el comprobante de pago. La asistencia sale con las fechas reales de entrenamiento del mes, sin los festivos. Los formatos salen en blanco: la herramienta no guarda datos de jugadores.'
  },

  quiz: [
    {
      q: 'Una mamá dice que pagó la mensualidad de abril en efectivo al entrenador. El entrenador no recuerda, y no hay recibo. ¿Qué cambio evita que esto se repita?',
      o: [
        ['Que el entrenador anote los pagos en su celular.', 0, 'Sigue sin haber soporte para la familia, y la plata sigue en manos del entrenador (lección A1.2).'],
        ['Que solo la tesorería reciba pagos, siempre con recibo numerado y copia para el club, o por transferencia a la cuenta del club.', 1, 'Correcto: la familia tiene su soporte y el club su copia, en orden.'],
        ['Cobrarle de nuevo a la familia, porque no tiene cómo probarlo.', 0, 'El club no tenía un sistema de recibos: la falla no es solo de la familia.']
      ]
    },
    {
      q: '¿Para qué le sirve al club la hoja de asistencia, además de saber quién vino?',
      o: [
        ['Para sancionar a los que faltan.', 0, 'La asistencia sirve para acompañar, no para castigar.'],
        ['Para detectar a tiempo a un jugador que se está alejando y como respaldo de sus años de formación.', 1, 'Así es: tres faltas seguidas sin aviso son una señal para llamar a la familia (capítulo A7). Como respaldo de la formación ayuda, pero no reemplaza la inscripción oficial (lección L9.2).'],
        ['Para probar por sí sola la formación del jugador ante la federación.', 0, 'No basta: la prueba principal es la inscripción oficial del jugador en cada temporada (lección L9.2).']
      ]
    },
    {
      q: 'Se dañó el recibo número 47 al escribirlo. ¿Qué haces?',
      o: [
        ['Lo arrancas y lo botas, y sigues con el 48.', 0, 'Un número que falta despierta dudas cuando se revisan las cuentas.'],
        ['Escribes “ANULADO”, lo guardas en el talonario y sigues con el 48.', 1, 'Correcto: la numeración queda completa y cualquiera puede revisarla.'],
        ['Usas el mismo número en el siguiente recibo.', 0, 'Dos recibos con el mismo número hacen imposible revisar las cuentas.']
      ]
    }
  ],

  reto: {
    titulo: 'El kit en uso',
    texto: 'Un formato que no se usa no protege a nadie.',
    tareas: [
      'Arma el kit y compártelo con la junta y los entrenadores.',
      'Empieza a usar el recibo numerado y el acta desde esta semana.',
      'Define dónde se guarda cada formato y quién lo lleva.'
    ]
  }
};
