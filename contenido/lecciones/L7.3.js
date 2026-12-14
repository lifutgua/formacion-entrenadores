/** Bloque Legal · L7. Tributación · Lección 3: Pagar a entrenadores, árbitros y proveedores: soportes y retenciones. */
export default {
  id: 'L7.3',
  lead: 'Cada vez que el club paga algo, necesita un soporte que lo pruebe. Sin soporte, el gasto no cuenta para la DIAN y el tesorero no puede rendir cuentas. Aquí ves qué soporte pedir en cada caso y cuándo hay que hacer retención. Al final te llevas el procedimiento de pagos de tu club.',
  momentos: { situacion: 1, clave: 6, herramienta: 3, comprueba: 1 },

  situacion: {
    titulo: 'Los pagos en efectivo',
    nota: 'Caso ilustrativo; los nombres son ficticios.',
    parrafos: [
      'Durante el año, un club de Maicao le pagó en efectivo al entrenador de la sub-15, a los árbitros de los amistosos y al señor que pintaba las líneas de la cancha. Nadie firmaba nada: “son pagos pequeños y entre conocidos”.',
      'Al cierre del año, el contador dijo que no podía registrar esos gastos porque no tenían soporte, y preguntó si al entrenador le habían hecho retención en la fuente. En la asamblea, una mamá preguntó en qué se había gastado la plata de las cuotas.'
    ],
    pregunta: {
      titulo: '¿Qué faltó en cada pago?',
      texto: 'Piensa en qué documento debía quedar de cada pago y quién debía firmarlo.'
    }
  },

  tituloClave: 'Ningún pago sin soporte',
  ideas: [
    {
      titulo: 'Qué soporte pedir',
      html: `<div class="cards">
          <div><h4>Si el que cobra factura</h4><p>Pide la factura electrónica a nombre del club, con su NIT. Es el caso de almacenes, empresas de transporte y proveedores formales.</p></div>
          <div><h4>Si el que cobra no factura</h4><p>Cuando quien recibe el pago no está obligado a facturar (por ejemplo, un árbitro de un amistoso que organiza el club, o un trabajador independiente; en los torneos, a los árbitros suele pagarlos la liga o el organizador), el club elabora un <b>documento soporte</b> (Estatuto Tributario, art. 771-2). Si el club es facturador electrónico, lo hace electrónico; si no, en papel (Resolución DIAN 167 de 2021, art. 3).</p></div>
          <div><h4>Siempre</h4><p>Un comprobante interno firmado por quien recibe la plata, con su documento, el concepto, la fecha y el valor. Pídele al contador el formato con los requisitos que exige la DIAN.</p></div>
        </div>`
    },
    {
      titulo: 'La retención en la fuente',
      html: `<ul>
          <li>El club con personería jurídica es una persona jurídica, y como tal es <b>agente de retención</b> cuando paga conceptos sujetos a retención, como honorarios o servicios (Estatuto Tributario, art. 368).</li>
          <li>Retener significa descontar una parte del pago y entregarla a la DIAN en una declaración mensual. Las bases y tarifas cambian; el contador te dice cuándo aplica.</li>
          <li>Si un mes el club no hizo retenciones, pregúntale al contador si debe presentar la declaración de ese mes.</li>
          <li>Si el entrenador tiene contrato de trabajo, además hay seguridad social y prestaciones. Ojo: si el pago es mensual y fijo, con horario y órdenes, puede existir un contrato de trabajo aunque el papel diga “prestación de servicios”. Si tiene contrato de prestación de servicios de más de un mes, debe estar afiliado a la ARL (lección L5.2). Cómo contratar lo vemos en el capítulo L8.</li>
        </ul>
        <p class="tip">Pagar por transferencia deja rastro y protege al tesorero. Además, para la DIAN, un pago individual de una persona jurídica que supere 100 UVT (unos $5,2 millones en 2026) debe hacerse por medios financieros, o no se reconoce como gasto (Estatuto Tributario, art. 771-5, par. 2). Si tienes que pagar en efectivo, que siempre firme quien recibe.</p>`
    },
    {
      titulo: 'Rendir cuentas',
      html: `<ol class="ladder">
          <li><div><h4>Dos firmas</h4><p>Que cada pago lo autoricen dos directivos, por ejemplo el presidente y el tesorero.</p></div></li>
          <li><div><h4>Un archivo ordenado</h4><p>Soportes numerados y en orden de fecha, en una carpeta del club. El contador los necesita para la declaración (lección L7.1).</p></div></li>
          <li><div><h4>Informe a la asamblea</h4><p>Cada año, en qué se gastó la plata, con los soportes disponibles para quien quiera verlos.</p></div></li>
        </ol>`
    }
  ],

  herramienta: {
    tipo: 'checklist',
    titulo: 'Arma el procedimiento de pagos de tu club',
    intro: 'Marca cómo paga hoy tu club. Al final queda un modelo de comprobante interno de pago para imprimir.',
    tituloSalida: 'PROCEDIMIENTO DE PAGOS DEL CLUB',
    campos: [
      { id: 'autorizan', etiqueta: 'Quiénes autorizan los pagos', placeholder: 'Ej.: presidente y tesorero' },
      { id: 'contador', etiqueta: 'Contador que revisa los soportes', placeholder: 'Nombre y contacto' }
    ],
    requeridos: ['autorizan'],
    grupos: [
      { nombre: 'Soportes', items: [
        { t: 'A los proveedores que facturan les pedimos factura electrónica a nombre del club.', nota: 'Con el NIT del club.' },
        { t: 'Cuando quien cobra no factura, hacemos el documento soporte con el formato del contador.', nota: 'Estatuto Tributario, art. 771-2.' },
        { t: 'Todo pago tiene un comprobante firmado por quien recibe la plata.', nota: 'Usa el modelo del final.' }
      ] },
      { nombre: 'Retención y contratos', items: [
        { t: 'El contador nos dice cuándo hay que hacer retención en la fuente y la declaramos cada mes.', nota: 'Pregúntale antes de pagar honorarios o servicios.' },
        { t: 'Los entrenadores pagados tienen contrato escrito y, si corresponde, ARL.', nota: 'Lecciones L5.2 y capítulo L8.' }
      ] },
      { nombre: 'Control', items: [
        { t: 'Cada pago lo autorizan dos directivos.', nota: 'Escríbelo en el reglamento del club.' },
        { t: 'Pagamos por transferencia desde la cuenta del club, y siempre así los pagos de más de 100 UVT.', nota: 'Si no, la DIAN no los reconoce como gasto (art. 771-5).' },
        { t: 'Los soportes se archivan numerados y el tesorero rinde cuentas a la asamblea.', nota: 'Una carpeta por año.' }
      ] }
    ],
    veredicto: r => r.si === r.total ? 'El club paga con soportes y rinde cuentas.' : 'Desde hoy, ningún pago sin un comprobante firmado.',
    anexo: `COMPROBANTE INTERNO DE PAGO (imprimir; no reemplaza la factura ni el documento soporte)
Comprobante n.º ______   Fecha: ___/___/______
Club: ______________________________  NIT: ______________
Pagado a: ______________________________  Documento: ______________
Concepto: ______________________________________________________
Valor: $______________  Forma de pago: [ ] transferencia  [ ] efectivo
Retención practicada: $__________ (según indique el contador)
¿Hay factura o documento soporte? [ ] factura n.º ______  [ ] documento soporte n.º ______
Autorizan: ____________________  ____________________
Recibí conforme (firma de quien recibe): ____________________`
  },

  quiz: [
    {
      q: 'El club le paga $80.000 a un árbitro independiente por pitar un amistoso que organizó. El árbitro no factura. ¿Qué soporte debe quedar?',
      o: [
        ['Ninguno, porque es un pago pequeño.', 0, 'Todo pago necesita soporte para la contabilidad y para rendir cuentas.'],
        ['Un documento soporte elaborado por el club y un comprobante firmado por el árbitro.', 1, 'Correcto (Estatuto Tributario, art. 771-2; Resolución DIAN 167 de 2021).'],
        ['Una foto del árbitro recibiendo la plata.', 0, 'Una foto no tiene los datos que exige la DIAN.']
      ]
    },
    {
      q: '¿Cuándo el club debe practicar retención en la fuente?',
      o: [
        ['Nunca, porque es una entidad sin ánimo de lucro.', 0, 'Las personas jurídicas son agentes de retención cuando pagan conceptos sujetos a ella (art. 368).'],
        ['Cuando paga conceptos sujetos a retención, como honorarios o servicios, según las bases y tarifas vigentes.', 1, 'Así es. El contador te dice cuándo aplica.'],
        ['Solo si el pago es por transferencia.', 0, 'La forma de pago no cambia la obligación.']
      ]
    }
  ],

  reto: {
    titulo: 'Ningún pago sin soporte',
    texto: 'El tesorero que guarda soportes duerme tranquilo.',
    tareas: [
      'Imprime el comprobante interno de pago y úsalo desde el próximo pago.',
      'Pide al contador el formato de documento soporte y cuándo hay que hacer retención.',
      'Propón a la junta que cada pago lo autoricen dos directivos.'
    ]
  }
};
