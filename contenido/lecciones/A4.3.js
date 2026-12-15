/** Bloque Administrativo · A4. Finanzas · Lección 3: Rinde cuentas a los padres en una página. */
export default {
  id: 'A4.3',
  lead: 'Las familias pagan más cumplido cuando saben en qué se usa la plata. La rendición de cuentas no tiene que ser un informe contable de veinte páginas: una página clara, con lo que entró, lo que salió y lo que se logró, genera más confianza que cualquier discurso. Aquí la preparas para presentarla a las familias.',
  momentos: { situacion: 1, clave: 6, herramienta: 4, comprueba: 2 },

  situacion: {
    titulo: '“¿Y la plata qué?”',
    nota: 'Caso ilustrativo; los nombres son ficticios.',
    parrafos: [
      'En la reunión de familias de un club de Fonseca, un papá preguntó en voz alta: “Pagamos 25.000 cada mes y los balones son los mismos de hace dos años. ¿En qué se gasta la plata?”.',
      'La tesorera tenía todos los recibos en orden, pero nunca había mostrado las cuentas. Esa noche se regó el rumor de que alguien se estaba quedando con la plata, y varias familias dejaron de pagar.'
    ],
    pregunta: {
      titulo: '¿Qué le faltó a la tesorera?',
      texto: 'Las cuentas estaban bien. Piensa en qué no hizo.'
    }
  },

  tituloClave: 'Cuentas claras en una página',
  ideas: [
    {
      titulo: 'Qué lleva la página',
      html: `<ol class="ladder">
          <li><div><h4>Saldo al inicio y al final</h4><p>Con cuánto empezó el periodo y con cuánto terminó. El saldo final debe coincidir con lo que hay en caja y en el banco.</p></div></li>
          <li><div><h4>Lo que entró y lo que salió</h4><p>Agrupado en pocos conceptos: mensualidades, patrocinios, actividades; arbitrajes, transporte, material, póliza. Si tienes el presupuesto (lección A4.1), pon al lado lo presupuestado: así las familias ven si el club cumplió el plan.</p></div></li>
          <li><div><h4>En qué se notó</h4><p>Lo que las familias pueden ver: balones nuevos, inscripción al torneo, la póliza de todos los jugadores, el viaje a la final.</p></div></li>
          <li><div><h4>Lo que viene</h4><p>Los próximos gastos grandes y cómo se van a cubrir (lección A4.1).</p></div></li>
        </ol>`
    },
    {
      titulo: 'Reglas de la rendición',
      html: `<div class="cards">
          <div><h4>Con soportes</h4><p>Los recibos, comprobantes y extractos se pueden consultar con la tesorería, en persona y sin sacar copias de los datos de otras familias (lecciones L6.1 y L7.3). Las becas y las deudas de cada familia son reservadas.</p></div>
          <div><h4>Revisada por otro</h4><p>Antes de presentar, dos personas cuentan el efectivo y firman el arqueo. La presenta la tesorería y la revisa otra persona de la junta o el órgano de control; si el club tiene personería, también el revisor fiscal (lecciones L1.2 y L2.3).</p></div>
          <div><h4>Sin nombres de deudores</h4><p>Las cuotas pendientes se informan solo en total (lección L6.1).</p></div>
          <div><h4>Con frecuencia</h4><p>Como ejemplo, cada semestre a las familias, cada mes a la junta y cada año a la asamblea (lección L7.2).</p></div>
        </div>`
    },
    {
      titulo: 'Cómo presentarla',
      html: `<ul>
          <li>En la reunión de familias, en cinco minutos, con la página impresa o en una imagen.</li>
          <li>Después, en el grupo de familias, para quien no pudo ir.</li>
          <li>Deja espacio para preguntas. Si no sabes una respuesta, comprométete a traerla con el soporte.</li>
          <li>Si hubo un error, dilo y explica cómo se corrigió. Ocultarlo hace más daño que el error.</li>
        </ul>
        <p class="tip">La rendición a las familias es una buena práctica; la rendición formal es a la asamblea, donde los jugadores menores están representados según los estatutos (lección L2.3). Si el club tiene personería, tampoco reemplaza las obligaciones con la DIAN (lección L7.1). Los patrocinadores también esperan saber en qué se usó su aporte (capítulo A5).</p>`
    }
  ],

  herramienta: {
    tipo: 'cuentas',
    titulo: 'Prepara la rendición de cuentas',
    intro: 'Escribe los ingresos y gastos del periodo, uno por línea. La herramienta calcula el saldo final y te avisa si no coincide con lo que hay en caja y en el banco.'
  },

  quiz: [
    {
      q: 'El saldo calculado es 1.250.000 pesos, pero en caja y banco hay 1.100.000. ¿Qué haces antes de la reunión?',
      o: [
        ['Presentar el saldo calculado: la diferencia es pequeña.', 0, 'Presentar una cifra que no coincide con la realidad es peor que reconocer la diferencia.'],
        ['Revisar los soportes para encontrar la diferencia, y si no aparece, presentarla tal cual y explicar qué se está revisando.', 1, 'Correcto: la confianza se gana con la verdad, también cuando hay un error.'],
        ['Poner 150.000 de tu bolsillo para que cuadre.', 0, 'Esconde el problema: la diferencia puede repetirse y nadie sabrá por qué.']
      ]
    },
    {
      q: '¿Qué información NO debe ir en la rendición de cuentas que se comparte en el grupo de familias?',
      o: [
        ['El total de cuotas pendientes por cobrar.', 0, 'El total sin nombres es útil y no expone a nadie.'],
        ['La lista de familias que deben, con sus valores.', 1, 'Así es: son datos personales y se manejan en privado (lección L6.1).'],
        ['En qué se gastó la plata del patrocinio.', 0, 'Es justo lo que las familias y el patrocinador quieren saber.']
      ]
    }
  ],

  reto: {
    titulo: 'Cuentas a la vista',
    texto: 'Una página clara vale más que veinte recibos guardados en un cajón.',
    tareas: [
      'Prepara la rendición del último semestre con la tesorería.',
      'Pide que otra persona de la junta la revise.',
      'Preséntala en la próxima reunión de familias y compártela en el grupo.'
    ]
  }
};
