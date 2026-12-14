/** Bloque Legal · L7. Tributación · Lección 2: La plata del club: cuotas, ventas, donaciones y rifas. */
export default {
  id: 'L7.2',
  lead: 'Las cuotas, la venta de uniformes, los patrocinios y las rifas sostienen a muchos clubes. Cada uno tiene reglas distintas. Aquí ves cuáles y cómo manejar la plata con transparencia. Al final te llevas las reglas para manejar el dinero de tu club.',
  momentos: { situacion: 1, clave: 7, herramienta: 3, comprueba: 2 },

  situacion: {
    titulo: 'La rifa de la moto',
    nota: 'Caso ilustrativo; los nombres son ficticios.',
    parrafos: [
      'Para financiar un viaje a un torneo nacional, la junta de un club de Riohacha organizó la rifa de una moto, vendió camisetas con el escudo del club y recibió una donación de un comerciante, que pidió un certificado para su contador.',
      'La plata se recogió en la cuenta personal del tesorero, “porque el club no tiene cuenta”. Nadie pidió permiso para la rifa, las camisetas se vendieron sin factura y el club no sabía qué certificado entregar.'
    ],
    pregunta: {
      titulo: '¿Qué podía salir mal?',
      texto: 'Revisa cada fuente de plata: la rifa, las camisetas, la donación y la cuenta donde se guardó.'
    }
  },

  tituloClave: 'Cada fuente de plata tiene sus reglas',
  ideas: [
    {
      titulo: 'Cuotas y entrenamientos',
      html: `<ul>
          <li>Los servicios de promoción y fomento deportivo que prestan los clubes deportivos definidos en el Decreto Ley 1228 de 1995 están excluidos del IVA (Estatuto Tributario, art. 476, num. 29). Tener el reconocimiento deportivo al día ayuda a probar que el club lo es. También están excluidas las entradas a eventos deportivos (num. 18).</li>
          <li>Las cuotas que cobra el club deben estar aprobadas por la asamblea, en su monto exacto (Resolución 1286 de 2024, art. 27; lección L2.3).</li>
          <li>Que un servicio esté excluido del IVA no significa que no haya que facturarlo. Si el club tiene personería, pregúntale al contador si debe expedir factura electrónica por las mensualidades. Si no tiene personería, usa recibos numerados.</li>
          <li>La plata entra a una cuenta a nombre del club, nunca a la de un directivo.</li>
        </ul>`
    },
    {
      titulo: 'Ventas, donaciones y patrocinios',
      html: `<div class="cards">
          <div><h4>Uniformes y otros productos</h4><p>Vender bienes sí está gravado con IVA. La excepción por bajos ingresos es solo para personas naturales (Estatuto Tributario, art. 437, par. 3). Por eso, <b>si el club tiene personería, cualquier venta de bienes gravados lo vuelve responsable de IVA</b>: debe cobrarlo, facturar electrónicamente y declararlo. La venta también puede pagar impuesto de industria y comercio en el municipio (Decreto 1333 de 1986, arts. 201 y 259). Antes de vender, habla con el contador. Una alternativa es que el proveedor les venda directamente a las familias.</p></div>
          <div><h4>Donaciones</h4><p>El club puede recibirlas, pero solo si está en el Régimen Tributario Especial el donante puede descontar el 25% de su impuesto (art. 257). Para eso, la donación se hace por medios financieros y el club expide un certificado firmado por su contador o revisor fiscal (arts. 125-2 y 125-3).</p></div>
          <div><h4>Patrocinios</h4><p>Un patrocinio no es una donación: el patrocinador recibe publicidad a cambio, y ese servicio normalmente está gravado con IVA y se factura. Hazlo por escrito, di qué recibe cada parte y pregunta al contador cómo facturarlo. Si usa la imagen de un jugador, necesitas la autorización de la lección L6.3.</p></div>
        </div>`
    },
    {
      titulo: 'Rifas: solo con permiso',
      html: `<ol class="ladder">
          <li><div><h4>Autorización previa</h4><p>Una rifa solo se puede hacer con autorización previa (Ley 643 de 2001, art. 27). Si se vende en un solo municipio, la autoriza ese municipio; si abarca varios municipios del departamento, el departamento (art. 28).</p></div></li>
          <li><div><h4>Derechos de explotación</h4><p>Se paga el 14% de los ingresos brutos, calculado al pedir la autorización sobre todas las boletas emitidas y ajustado después a lo vendido (art. 30).</p></div></li>
          <li><div><h4>El premio paga impuesto</h4><p>El premio de una rifa es ganancia ocasional para el ganador, con tarifa del 20% (Estatuto Tributario, art. 317). Si vale más de 48 UVT (unos $2,5 millones en 2026), quien lo entrega debe retener ese impuesto (arts. 402 y 404-1). Si el premio es en especie, como una moto, se toma su valor comercial (art. 403). Acláralo en la boleta y pregúntale al contador cómo se paga la retención.</p></div></li>
          <li><div><h4>Nada permanente</h4><p>Las rifas permanentes están prohibidas (art. 27). Una rifa sin permiso es ilegal, aunque sea “para el club”.</p></div></li>
        </ol>
        <p class="tip">Antes de organizar una rifa, pregunta en la secretaría de hacienda o de gobierno del municipio qué requisitos piden. A veces una actividad sin sorteo es más sencilla: una venta de comida, un partido de exhibición o un festival. Ojo: un bingo también es un juego de azar con sorteo y necesita autorización.</p>`
    }
  ],

  herramienta: {
    tipo: 'checklist',
    titulo: 'Define las reglas para manejar el dinero del club',
    intro: 'Marca cómo maneja hoy tu club la plata. El resultado sirve para presentarlo a la junta y a la asamblea.',
    tituloSalida: 'REGLAS PARA MANEJAR EL DINERO DEL CLUB',
    campos: [
      { id: 'tesorero', etiqueta: 'Tesorero o responsable del dinero', placeholder: 'Nombre y cargo' },
      { id: 'cuenta', etiqueta: 'Cuenta del club', placeholder: 'Banco y tipo de cuenta, o “no tiene”' }
    ],
    requeridos: ['tesorero', 'cuenta'],
    grupos: [
      { nombre: 'Dónde está la plata', items: [
        { t: 'La plata del club está en una cuenta a nombre del club, no de un directivo.', nota: 'Si no tiene personería, abre la cuenta apenas la obtenga y lleva mientras tanto un libro de caja firmado por dos directivos.' },
        { t: 'Cada ingreso y cada gasto tiene un recibo o soporte.', nota: 'Usa un talonario numerado de recibos.' },
        { t: 'El tesorero presenta un informe de ingresos y gastos a la junta cada mes y a la asamblea cada año.', nota: 'Así las familias confían en el club.' }
      ] },
      { nombre: 'Cuotas', items: [
        { t: 'Las cuotas están aprobadas por la asamblea, en su monto exacto.', nota: 'Resolución 1286 de 2024, art. 27.' },
        { t: 'Ningún jugador queda por fuera de entrenar o jugar por una deuda de su familia.', nota: 'Lección L3.2.' }
      ] },
      { nombre: 'Ventas, donaciones y patrocinios', items: [
        { t: 'Antes de vender productos, consultamos con el contador el IVA, la factura y el impuesto municipal.', nota: 'Con personería, cualquier venta de bienes gravados vuelve al club responsable de IVA. Lo más sencillo: que el proveedor venda directamente a las familias.' },
        { t: 'Sabemos con el contador si debemos facturar las mensualidades.', nota: 'Excluido de IVA no significa sin factura.' },
        { t: 'Sabemos si podemos dar certificados de donación (solo en el Régimen Tributario Especial).', nota: 'Lección L7.1.' },
        { t: 'Los patrocinios se hacen por escrito.', nota: 'Con lo que recibe cada parte.' }
      ] },
      { nombre: 'Rifas', items: [
        { t: 'Solo hacemos rifas con autorización previa del municipio o del departamento.', nota: 'Pregunta en la secretaría de hacienda o de gobierno.' },
        { t: 'Si el premio vale más de 48 UVT, sabemos cómo se hace la retención por ganancia ocasional.', nota: 'Acláralo en la boleta.' }
      ] }
    ],
    veredicto: r => r.si === r.total ? 'El club maneja su dinero con transparencia.' : 'Lo primero: que la plata del club no esté en cuentas personales.'
  },

  quiz: [
    {
      q: 'Para un viaje, la junta quiere rifar una moto entre las familias y vecinos de Riohacha. ¿Qué necesita?',
      o: [
        ['Nada, si la plata es para el club y no para alguien en particular.', 0, 'Toda rifa requiere autorización previa (Ley 643 de 2001, art. 27).'],
        ['Autorización previa del municipio y pagar los derechos de explotación.', 1, 'Correcto: si se vende en un solo municipio, autoriza ese municipio (arts. 28 y 30).'],
        ['Solo avisar a la liga.', 0, 'La liga no autoriza rifas.']
      ]
    },
    {
      q: '¿Cuál de estos ingresos del club está gravado con IVA?',
      o: [
        ['La mensualidad de la escuela de fútbol.', 0, 'Los servicios de fomento deportivo de los clubes están excluidos (Estatuto Tributario, art. 476, num. 29).'],
        ['La entrada a un partido.', 0, 'Las boletas de eventos deportivos están excluidas (art. 476, num. 18).'],
        ['La venta de camisetas con el escudo del club.', 1, 'Así es: la venta de bienes está gravada, salvo que la ley la excluya.']
      ]
    },
    {
      q: 'El club no tiene cuenta bancaria. ¿Qué es lo más prudente mientras la abre?',
      o: [
        ['Guardar la plata en la cuenta personal del tesorero.', 0, 'Mezcla la plata del club con la de una persona. Además, el banco reporta esos movimientos a la DIAN como del tesorero, que puede quedar obligado a declarar y a explicar su origen.'],
        ['Llevar un libro de caja con recibos numerados, firmado por dos directivos, y abrir la cuenta a nombre del club cuanto antes.', 1, 'Correcto: deja todo soportado y transparente.'],
        ['Que cada directivo guarde una parte.', 0, 'Así nadie tiene el control completo y se pierde la trazabilidad.']
      ]
    }
  ],

  reto: {
    titulo: 'Ordena la plata del club',
    texto: 'La transparencia con el dinero es la base de la confianza de las familias.',
    tareas: [
      'Revisa dónde está hoy la plata del club y, si está en cuentas personales, define cómo pasarla a una del club.',
      'Prepara un informe de ingresos y gastos del último trimestre para la junta.',
      'Si piensas hacer una rifa, pregunta en el municipio qué requisitos piden.'
    ]
  }
};
