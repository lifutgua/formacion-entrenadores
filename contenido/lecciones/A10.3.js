/** Bloque Administrativo · A10. Liderazgo · Lección 3: Evalúa tu club con 10 indicadores. */
export default {
  id: 'A10.3',
  lead: 'Un club formador no se mide solo por los partidos que gana. Se mide por los jugadores que siguen, por lo protegidos que están, por sus cuentas claras y por la confianza de sus familias. Con diez indicadores sencillos puedes ver cada semestre cómo va tu club y qué mejorar primero. Es el cierre del bloque Administrativo.',
  momentos: { situacion: 1, clave: 6, herramienta: 4, comprueba: 2 },

  situacion: {
    titulo: '“Vamos bien, ganamos el torneo”',
    nota: 'Caso ilustrativo; los nombres son ficticios.',
    parrafos: [
      'La junta de un club de Dibulla estaba feliz: la sub-15 había ganado el torneo departamental. “Vamos bien”, dijo el presidente en la asamblea.',
      'Una mamá preguntó cuántos jugadores seguían desde el inicio del año. Nadie sabía. Cuando contaron, era poco más de la mitad. Tampoco se había rendido cuentas a las familias y la mitad de los adultos no estaba verificada.'
    ],
    pregunta: {
      titulo: '¿Qué significa que un club “vaya bien”?',
      texto: 'Piensa en lo que se ve el domingo y en lo que no se ve.'
    }
  },

  tituloClave: 'Lo que no se mide no se mejora',
  ideas: [
    {
      titulo: 'Medir para decidir',
      html: `<ul>
          <li>Ganar dice algo del equipo, pero un club formador también se mide por cuántos jugadores siguen, si están protegidos y si las cuentas son claras.</li>
          <li>Pocos indicadores y fáciles de medir con lo que el club ya tiene: las listas de asistencia, el listado de afiliados, el registro de adultos, la tesorería.</li>
          <li>Cada indicador con una referencia escrita desde el inicio. Las de este curso son ejemplos: ajústalas a tu club, pero no las cambies a mitad de año para “cumplir”.</li>
          <li>Cada semestre, con las mismas preguntas. Así se compara el club consigo mismo, no con otros clubes.</li>
        </ul>`
    },
    {
      titulo: 'Los 10 indicadores',
      html: `<div class="cards">
          <div><h4>Jugadores</h4><p>1. Permanencia: cuántos siguen desde el inicio de la temporada (lección A7.1).<br>2. Asistencia promedio a los entrenamientos (lección A3.1).</p></div>
          <div><h4>Legal y protección</h4><p>3. Reconocimiento deportivo y afiliación a la liga al día (lecciones L2.2 y L3.1).<br>4. Adultos verificados en los últimos cuatro meses (lección L4.1).<br>5. Ruta de protección escrita, con responsable y suplente (lecciones I3 y L4.3).<br>6. Autorizaciones de datos e imagen firmadas (lección L6.2).</p></div>
          <div><h4>Plata</h4><p>7. Familias al día con las mensualidades (lección A4.2).<br>8. Ingresos que no vienen de mensualidades (lección A5.1).<br>9. Rendición de cuentas en el último semestre (lección A4.3).</p></div>
          <div><h4>Familias</h4><p>10. Asistencia a la última reunión de padres (lección A7.2).</p></div>
        </div>
        <p class="tip">Si un dato no existe, ese ya es un hallazgo: el club no lo está midiendo. Empieza a medirlo desde ahora.</p>`
    },
    {
      titulo: 'Leer el resultado',
      html: `<ol class="ladder">
          <li><div><h4>Primero lo que protege</h4><p>La verificación de adultos, la ruta de protección y las autorizaciones van antes que todo: protegen a los jugadores y casi no cuestan plata.</p></div></li>
          <li><div><h4>Tres prioridades, no diez</h4><p>Elige los tres indicadores que más hay que mejorar. Diez al tiempo no se mejoran.</p></div></li>
          <li><div><h4>Responsable y meta</h4><p>Cada prioridad con una persona a cargo y una meta para la próxima evaluación.</p></div></li>
          <li><div><h4>Compartir</h4><p>Con la junta, el cuerpo técnico y las familias, en la reunión de padres o en la rendición de cuentas. Solo cifras totales, sin datos de ningún jugador ni de ninguna familia (lección L6.1).</p></div></li>
        </ol>`
    },
    {
      titulo: 'Más allá de los números',
      html: `<ul>
          <li>Los indicadores dicen qué pasa, no por qué. Para eso sirven la encuesta anual a las familias y las llamadas a quienes se van (lección A7.1).</li>
          <li>Pregunta también a los jugadores qué les gusta del club y qué cambiarían, según su edad.</li>
          <li>Cada indicador apunta a una lección de este bloque: cuando uno sale mal, vuelve a esa lección y a su herramienta.</li>
        </ul>
        <p class="tip">Con esta lección cierras el bloque Administrativo. Los productos que construiste en cada lección son el manual de funcionamiento de tu club: guárdalos en la carpeta del club y revísalos cada temporada.</p>`
    }
  ],

  herramienta: {
    tipo: 'indicadores',
    titulo: 'Evalúa tu club',
    intro: 'Escribe el valor de cada indicador con los datos del club. La herramienta compara cada uno con su referencia, cuenta cuántos cumple y propone los tres que hay que mejorar primero.'
  },

  quiz: [
    {
      q: 'El club ganó el torneo departamental. ¿Eso dice que el club va bien?',
      o: [
        ['Sí: en el fútbol, el resultado es lo que cuenta.', 0, 'Para un club formador no basta: puede ganar y perder a la mitad de sus jugadores.'],
        ['Dice algo del equipo, pero un club formador también se mide por cuántos jugadores siguen, si están protegidos y si las cuentas son claras.', 1, 'Correcto: los resultados son una parte, no todo.'],
        ['No significa nada: los resultados no importan.', 0, 'Sí importan: muestran trabajo. Pero no son el único indicador.']
      ]
    },
    {
      q: 'La evaluación muestra: adultos verificados 50 %, ingresos propios 10 %, asistencia a la reunión de padres 30 %. ¿Por dónde empiezas?',
      o: [
        ['Por los ingresos propios: sin plata no hay nada.', 0, 'Es importante, pero la verificación protege a los jugadores y no depende de la plata.'],
        ['Por la verificación de adultos: protege a los jugadores y casi no cuesta.', 1, 'Así es: lo que protege va primero (lección L4.1).'],
        ['Por los tres a la vez, con la misma fuerza.', 0, 'Todo al tiempo suele terminar en nada. Se prioriza.']
      ]
    },
    {
      q: 'A mitad de año, la junta propone bajar la referencia de permanencia de 80 % a 50 % “para cumplir”. ¿Qué dices?',
      o: [
        ['Está bien: las referencias son solo ejemplos.', 0, 'Son ejemplos para fijar al inicio. Cambiarlas a mitad de año para cumplir es engañarse.'],
        ['Las referencias se fijan al inicio y se mantienen. Si no se cumple, se busca por qué y se mejora.', 1, 'Correcto: el indicador sirve para mejorar, no para quedar bien.'],
        ['Mejor dejar de medir la permanencia.', 0, 'Lo que no se mide no se mejora.']
      ]
    }
  ],

  reto: {
    titulo: 'La foto del club',
    texto: 'Una evaluación honesta cada semestre vale más que muchas opiniones.',
    tareas: [
      'Reúne los datos y llena los diez indicadores con la junta y la coordinación.',
      'Elige las tres prioridades, con responsable y meta.',
      'Comparte el resultado con las familias, solo con cifras totales, y fija la fecha de la próxima evaluación.'
    ]
  }
};
