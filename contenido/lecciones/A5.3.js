/** Bloque Administrativo · A5. Recursos y patrocinios · Lección 3: Cómo presentarte ante un comerciante (con guion). */
export default {
  id: 'A5.3',
  lead: 'Pedir apoyo da pena, y por eso muchos directivos lo improvisan o no lo hacen. Con un guion sencillo, la visita dura cinco minutos, el comerciante entiende la propuesta y el club sale con un sí, un no o una fecha para volver. Aquí preparas la visita y el acuerdo que se firma si dice que sí.',
  momentos: { situacion: 1, clave: 6, herramienta: 4, comprueba: 2 },

  situacion: {
    titulo: 'Dos visitas al mismo almacén',
    nota: 'Caso ilustrativo; los nombres son ficticios.',
    parrafos: [
      'Un sábado al mediodía, con el almacén lleno, un entrenador entró a pedir “una colaboración para el club”. El dueño le dio 20.000 pesos para salir del paso.',
      'Un mes después, dos directivas de otro club pidieron cita, llegaron un martes temprano con el portafolio y propusieron que el almacén pagara los balones de la temporada a cambio de un pendón en la cancha y un informe semestral. Salieron con un acuerdo firmado por 800.000 pesos.'
    ],
    pregunta: {
      titulo: '¿Qué hicieron distinto las directivas?',
      texto: 'Piensa en el momento, la preparación y la petición.'
    }
  },

  tituloClave: 'Cinco minutos bien preparados',
  ideas: [
    {
      titulo: 'Antes de la visita',
      html: `<ul>
          <li><b>Escoge bien:</b> negocios del barrio, cuyos clientes son las familias del club, o que ya apoyan el deporte.</li>
          <li><b>Averigua quién decide</b> y pide una cita en un momento tranquilo, no en la hora de más clientes.</li>
          <li><b>Van dos personas</b> adultas del club, con la camiseta del club, sin llevar jugadores a pedir apoyo (lección A5.1). Llevan el portafolio impreso (lección A5.2).</li>
          <li><b>Escoge un paquete</b> para proponer, según el tamaño del negocio.</li>
        </ul>`
    },
    {
      titulo: 'El guion',
      html: `<ol class="ladder">
          <li><div><h4>Saludo y permiso</h4><p>“¿Tiene cinco minutos ahora, o paso en otro momento?” Respetar su tiempo abre la puerta.</p></div></li>
          <li><div><h4>Por qué usted</h4><p>Lo que une al negocio con el club: es del barrio, sus clientes son familias del club, ya ha ayudado antes.</p></div></li>
          <li><div><h4>El club en 30 segundos</h4><p>Qué hace, a cuántos jugadores y familias llega, y un logro reciente.</p></div></li>
          <li><div><h4>La petición concreta</h4><p>Cuánto, para qué y qué recibe a cambio. Después de pedir, calla y escucha.</p></div></li>
          <li><div><h4>Las objeciones</h4><p>“No tengo plata” abre la puerta a un aporte en especie (agua y bebidas para los partidos, transporte, impresión de uniformes, botiquín) o a otra fecha. “Déjeme pensarlo” se responde con una fecha concreta para volver.</p></div></li>
          <li><div><h4>Cierre y seguimiento</h4><p>Si dice que sí, acuerdo por escrito y recibo. Si dice que no, agradece y deja el portafolio: la puerta queda abierta.</p></div></li>
        </ol>`
    },
    {
      titulo: 'Después del sí',
      html: `<div class="cards">
          <div><h4>Por escrito</h4><p>Un acuerdo con las partes (con el NIT del club si tiene personería), el aporte y su fecha, las contraprestaciones y su duración, el uso de las marcas, la imagen de los jugadores (solo con autorización de las familias, y el patrocinador no la usa en su publicidad sin una autorización expresa para eso, lección L6.2), qué pasa si alguien no cumple y las firmas. Si el club tiene personería, pregunta al contador si el patrocinio se factura; si es una donación, recibo (lección L7.2).</p></div>
          <div><h4>Cumplir</h4><p>Las contraprestaciones a tiempo: el pendón en la cancha, las publicaciones, la invitación.</p></div>
          <div><h4>Rendir cuentas</h4><p>Un informe corto de en qué se usó el aporte, con fotos autorizadas (lecciones A4.3 y L6.2).</p></div>
          <div><h4>Agradecer</h4><p>En público solo si el patrocinador está de acuerdo, y siempre en privado.</p></div>
        </div>
        <p class="tip">Después de la visita, envía un mensaje corto de agradecimiento desde el número del club (lección A3.2), con el portafolio en PDF. Lleva un registro de visitas: negocio, fecha, respuesta y próximo paso. Un “no” de hoy puede ser un “sí” el próximo semestre.</p>`
    }
  ],

  herramienta: {
    tipo: 'guion',
    titulo: 'Prepara la visita y el acuerdo',
    intro: 'Complétalo para un negocio concreto. Ensaya el guion en voz alta con la otra persona que va a la visita.'
  },

  quiz: [
    {
      q: '¿Cuál es el mejor momento para visitar a un comerciante?',
      o: [
        ['El sábado al mediodía, cuando hay más clientes y está de buen ánimo.', 0, 'Con el negocio lleno, no tiene tiempo de escuchar y te despacha rápido.'],
        ['En un momento tranquilo acordado con él, por ejemplo un martes temprano.', 1, 'Correcto: con tiempo, puede escuchar la propuesta completa.'],
        ['Cuando pases por ahí, sin avisar.', 0, 'Llegar sin cita puede caer en un mal momento.']
      ]
    },
    {
      q: 'El comerciante dice: “No tengo plata ahora”. ¿Cuál es la mejor respuesta?',
      o: [
        ['Insistir con un aporte más pequeño hasta que acepte.', 0, 'Presionar daña la relación.'],
        ['Agradecer y preguntar si le serviría aportar en especie o si lo buscas el próximo semestre.', 1, 'Así es: abres otras opciones sin presionar.'],
        ['Irte sin decir nada.', 0, 'Pierdes la oportunidad de dejar la puerta abierta.']
      ]
    },
    {
      q: 'El comerciante aceptó dar 800.000 pesos para balones. ¿Qué sigue?',
      o: [
        ['Recibir la plata en efectivo y darle las gracias.', 0, 'Falta el acuerdo escrito, el soporte y el informe de en qué se usó.'],
        ['Firmar el acuerdo, entregar el soporte que corresponda (factura si el club tiene personería y así lo indica el contador), comprar los balones con soporte y enviarle después un informe con fotos autorizadas.', 1, 'Correcto: así el patrocinador confía y vuelve el próximo año.'],
        ['Publicar enseguida su nombre en redes, aunque no lo haya pedido.', 0, 'Algunos patrocinadores prefieren no aparecer: pregúntale antes.']
      ]
    }
  ],

  reto: {
    titulo: 'La primera visita',
    texto: 'Un guion ensayado le quita el miedo a pedir.',
    tareas: [
      'Escoge un negocio de tu lista y prepara el guion.',
      'Pide una cita y haz la visita con otra persona del club.',
      'Anota el resultado en el registro de visitas y el próximo paso.'
    ]
  }
};
