/** Bloque Administrativo · A5. Recursos y patrocinios · Lección 1: 10 formas de generar ingresos propios. */
export default {
  id: 'A5.1',
  lead: 'Un club que solo vive de las mensualidades no alcanza a cubrir sus gastos, y menos las becas. Pero tampoco puede vivir de rifas sin permiso o de colectas de urgencia. Aquí conoces diez formas de generar ingresos propios, con los cuidados de cada una, y armas el plan de ingresos del año.',
  momentos: { situacion: 1, clave: 6, herramienta: 4, comprueba: 2 },

  situacion: {
    titulo: 'Una rifa cada mes',
    nota: 'Caso ilustrativo; los nombres son ficticios.',
    parrafos: [
      'Un club de Maicao financiaba todo con rifas: una cada mes, organizadas por el presidente, con boletas que vendían los jugadores en la calle.',
      'Las familias se cansaron de comprar, los jugadores pasaban las tardes vendiendo en vez de entrenar y un vecino preguntó si la rifa tenía permiso. No lo tenía.'
    ],
    pregunta: {
      titulo: '¿Qué estaba mal en esa forma de conseguir plata?',
      texto: 'Piensa en la ley, en los jugadores y en depender de una sola fuente.'
    }
  },

  tituloClave: 'Varias fuentes, bien hechas',
  ideas: [
    {
      titulo: 'Diez formas de generar ingresos',
      html: `<div class="cards">
          <div><h4>1. Festival o torneo propio</h4><p>Inscripción por equipo, venta de comida y un patrocinador del evento. Pregunta en la alcaldía si necesitas permiso y plan de emergencias para el número de personas que esperas.</p></div>
          <div><h4>2. Escuela de vacaciones</h4><p>Cupos en junio o diciembre para niños que no son del club. Como no los conoces, lo mínimo: inscripción y autorizaciones de cada familia (datos, imagen, quién recoge), adultos verificados y suficientes para el número de niños (lección L4.1), una póliza que los cubra (lección L5.2) y los protocolos de calor y de salida (lección A2.3).</p></div>
          <div><h4>3. Artículos del club</h4><p>Camisetas, gorras o termos con el escudo. Antes, consulta con el contador el IVA y la factura (lección L7.2).</p></div>
          <div><h4>4. Venta de comida</h4><p>En partidos y eventos, con los permisos de la alcaldía y personas con curso de manipulación de alimentos, que suele pedir la secretaría de salud.</p></div>
          <div><h4>5. Rifas y bingos</h4><p>Solo con autorización previa: son juegos de suerte y azar. Los sorteos en redes también, aunque sean gratis (lección A8.2). El premio de una rifa paga impuesto de ganancia ocasional, y puede haber que hacer retención (lección L7.2).</p></div>
          <div><h4>6. Evento social</h4><p>Un bazar, un compartir o una noche cultural con la comunidad. Si hay venta de licor para adultos, en un espacio y un horario sin jugadores menores, y con los permisos correspondientes.</p></div>
          <div><h4>7. Padrinos</h4><p>Una persona o un negocio cubre la cuota de un jugador, sin necesidad de saber quién es ni su situación familiar (lección A4.2).</p></div>
          <div><h4>8. Donaciones</h4><p>En dinero o en especie, siempre con recibo. Lo que llega en especie se anota en el inventario (lección A3.1) y, si es grande, en la rendición de cuentas (lección A4.3).</p></div>
          <div><h4>9. Patrocinio</h4><p>Comercios y empresas que apoyan a cambio de visibilidad (lecciones A5.2 y A5.3).</p></div>
          <div><h4>10. Convocatorias</h4><p>Recursos públicos y de fundaciones para proyectos (lección A5.4).</p></div>
        </div>`
    },
    {
      titulo: 'Cómo escoger',
      html: `<ol class="ladder">
          <li><div><h4>Pocas y bien hechas</h4><p>Tres o cuatro fuentes al año son suficientes para un club pequeño. Cada actividad necesita personas, tiempo y un responsable (lección A1.2).</p></div></li>
          <li><div><h4>En el calendario</h4><p>Ponlas en los meses en que la caja lo necesita (lección A4.1) y lejos de las fechas de torneos y exámenes (lección A2.1).</p></div></li>
          <li><div><h4>Con meta y con informe</h4><p>Cada actividad tiene una meta en pesos, y al final se informa lo recogido, con soportes (lección A4.3).</p></div></li>
        </ol>`
    },
    {
      titulo: 'Los jugadores no son vendedores',
      html: `<ul>
          <li>Los jugadores no salen a vender boletas o comida a la calle: los menores no deben quedar solos ni expuestos para conseguir plata para el club.</li>
          <li>Si los jugadores participan en un evento, que sea con sus familias y en actividades propias de su edad.</li>
          <li>No se le pone a una familia una “cuota” de boletas o de ventas como condición para que su hijo juegue.</li>
          <li>Sin licor en actividades donde estén los jugadores menores.</li>
        </ul>
        <p class="tip">Si tu club no tiene personería, igual puede hacer muchas de estas actividades, pero no puede recibir recursos públicos (lección L1.2) ni dar certificados de donación (lección L7.2).</p>`
    }
  ],

  herramienta: {
    tipo: 'ingresos',
    titulo: 'Arma el plan de ingresos del año',
    intro: 'Elige entre tres y cinco formas de generar ingresos, con responsable, mes y meta. Al final, la herramienta te da las líneas listas para pegar en el presupuesto.'
  },

  quiz: [
    {
      q: 'Para el viaje a la final, el club quiere hacer una rifa de una moto en dos semanas. ¿Qué es lo primero?',
      o: [
        ['Imprimir las boletas y repartirlas entre los jugadores.', 0, 'Sin autorización, la rifa es ilegal, y los jugadores no deben ser los vendedores.'],
        ['Pedir la autorización previa a la entidad que corresponda y ver si alcanza el tiempo; si no, buscar otra actividad.', 1, 'Correcto: las rifas solo se hacen con autorización previa (lección L7.2).'],
        ['Hacerla “entre conocidos” para no necesitar permiso.', 0, 'Una rifa entre conocidos sigue siendo una rifa y necesita autorización.']
      ]
    },
    {
      q: 'Un directivo propone que cada familia venda 20 boletas, y que el jugador cuya familia no las venda no viaje. ¿Qué respondes?',
      o: [
        ['Es justo: todos deben aportar.', 0, 'Condicionar el viaje a las ventas deja por fuera a los jugadores de las familias con menos recursos.'],
        ['Que se invite a las familias a ayudar, pero ningún jugador queda por fuera por lo que su familia pueda vender.', 1, 'Así es: es la misma regla que con las cuotas (lecciones A4.2 y L7.2).'],
        ['Que vendan los jugadores en la calle, así no se carga a las familias.', 0, 'Los jugadores menores no deben salir a vender para el club.']
      ]
    },
    {
      q: 'El club depende en un 90 % de las mensualidades. ¿Cuál es el mejor plan?',
      o: [
        ['Hacer diez actividades distintas este año.', 0, 'Son demasiadas para un club pequeño: se hacen mal y cansan a todos.'],
        ['Escoger tres actividades con responsable, mes y meta, por ejemplo un festival, padrinos y un patrocinio.', 1, 'Correcto: pocas fuentes nuevas, bien organizadas.'],
        ['Subir la mensualidad.', 0, 'Puede sacar a familias del club, y la cuota la aprueba la asamblea.']
      ]
    }
  ],

  reto: {
    titulo: 'Tres fuentes nuevas',
    texto: 'Un club con varias fuentes de ingresos aguanta mejor los meses difíciles.',
    tareas: [
      'Escoge tres formas de generar ingresos y arma el plan.',
      'Pega las metas en el presupuesto del año (lección A4.1).',
      'Si vas a hacer una rifa o un bingo, averigua desde ya cómo se pide la autorización.'
    ]
  }
};
