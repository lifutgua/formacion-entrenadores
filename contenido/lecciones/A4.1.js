/** Bloque Administrativo · A4. Finanzas · Lección 1: Arma el presupuesto del año. */
export default {
  id: 'A4.1',
  lead: 'Muchos clubes pequeños gastan lo que entra, mes a mes, hasta que llega el torneo departamental o se acaba la póliza y no hay con qué. Un presupuesto no es un documento para contadores: es saber, antes de empezar, cuánto va a costar la temporada y de dónde va a salir la plata. Aquí armas el presupuesto de tu club con tus propias cifras.',
  momentos: { situacion: 1, clave: 6, herramienta: 5, comprueba: 2 },

  situacion: {
    titulo: 'La plata del viaje',
    nota: 'Caso ilustrativo; los nombres son ficticios.',
    parrafos: [
      'En agosto, la sub-15 de un club de Villanueva clasificó a la fase final en Riohacha. El transporte y la alimentación costaban 2.400.000 pesos.',
      'En la caja había 300.000. La junta hizo una colecta de urgencia entre las familias, y tres jugadores no viajaron porque sus familias no pudieron aportar. Nadie había previsto que el equipo podía clasificar.'
    ],
    pregunta: {
      titulo: '¿Qué tendría que haber previsto el club en enero?',
      texto: 'Piensa en los gastos de una temporada que van bien, no solo en los de un mes normal.'
    }
  },

  tituloClave: 'La temporada en números',
  ideas: [
    {
      titulo: 'Primero los gastos',
      html: `<ol class="ladder">
          <li><div><h4>Lo que cuesta jugar</h4><p>Inscripciones a torneos, arbitrajes, transporte a partidos y, si el equipo avanza, viajes. Usa el calendario de la temporada (lección A2.1) para contar cuántos partidos y viajes habrá.</p></div></li>
          <li><div><h4>Lo que cuesta entrenar</h4><p>Lo que se paga a los entrenadores, con su seguridad social o ARL según el vínculo (capítulo L8), y el material: balones, conos, petos, cancha, botiquín, hidratación y uniformes. Si los entrenadores son voluntarios, anótalo: también es un aporte que el club debe reconocer.</p></div></li>
          <li><div><h4>Lo que cuesta cumplir</h4><p>Póliza de accidentes (lección L5.2), trámites, papelería, la formación de entrenadores y directivos si no es gratuita y, si el club tiene personería, el contador, los costos bancarios y el 4 × 1.000 (lección L7.1).</p></div></li>
          <li><div><h4>Lo que no se ve venir</h4><p>Una reserva para imprevistos (como ejemplo, entre el 5 y el 10 % de los gastos) y un escenario de clasificación: cuánto costaría el viaje si el equipo avanza. Si es grande, ahorra una parte cada mes desde el inicio, para que nadie se quede sin viajar por no poder aportar, tampoco los becados (lección A1.1).</p></div></li>
        </ol>
        <p class="tip">Usa precios reales: pide cotizaciones o mira lo que gastó el club el año pasado en los recibos y comprobantes (lección A3.1).</p>`
    },
    {
      titulo: 'Después los ingresos, siendo realista',
      html: `<div class="cards">
          <div><h4>Las cuotas</h4><p>Solo las aprobadas por la asamblea (lección L2.3). Calcula con lo que de verdad se recaudó, no con lo que se debía cobrar: si el año pasado el club recaudó el 75 % de las mensualidades, usa el 75 %.</p></div>
          <div><h4>Las becas</h4><p>Los jugadores con beca o cuota social también cuestan: el presupuesto debe cubrirlos con otros ingresos.</p></div>
          <div><h4>Lo demás</h4><p>Patrocinios, apoyos de la alcaldía, actividades y ventas, cada uno con sus reglas (lección L7.2 y capítulo A5). Los apoyos públicos solo los puede recibir un club con personería jurídica (lección L1.2). Si un ingreso no está confirmado por escrito, no lo cuentes como seguro.</p></div>
          <div><h4>Aportes en especie</h4><p>La cancha prestada, el transporte de una empresa o el trabajo de los voluntarios no son plata, pero son apoyo. Anótalos aparte, con un valor aproximado: le muestran al patrocinador o a la alcaldía cuánto aporta la comunidad (capítulo A5).</p></div>
        </div>`
    },
    {
      titulo: 'Leer el resultado',
      html: `<ul>
          <li><b>Costo por jugador:</b> divide los gastos entre todos los jugadores, también los becados, y entre los meses. Si es mayor que la cuota, la diferencia debe salir de otros ingresos.</li>
          <li><b>Mes a mes:</b> un presupuesto que cuadra en el año puede dejar al club sin plata en febrero (inscripciones, póliza, uniformes), en diciembre y enero (pocas familias pagan) o en las fases finales. Reparte ingresos y gastos en los meses en que de verdad van a entrar y salir. Si algún mes queda en rojo, planea desde enero cómo cubrirlo: una actividad antes, un descuento por pago anticipado aprobado por la asamblea o un ahorro de los meses buenos.</li>
          <li><b>Déficit:</b> si los gastos superan los ingresos, decídelo en enero: buscar más ingresos, recortar o priorizar. No a mitad de año.</li>
          <li><b>Una sola fuente:</b> si casi toda la plata viene de un solo patrocinador o de las cuotas, el club es frágil.</li>
          <li><b>Aprobación y seguimiento:</b> el presupuesto se presenta a la asamblea junto con las cuotas, porque son dos caras de la misma decisión (lección L2.3). Cada mes, la tesorería compara lo presupuestado con lo que de verdad entró y salió, y lo presenta a la junta (lección L7.2).</li>
        </ul>`
    }
  ],

  herramienta: {
    tipo: 'presupuesto',
    titulo: 'Arma el presupuesto de la temporada',
    intro: 'Escribe las cifras de tu club. La herramienta no trae valores por defecto: cada municipio y cada club tiene precios distintos. Indica en qué mes se paga cada gasto grande para ver el saldo de cada mes.'
  },

  quiz: [
    {
      q: 'Un club tiene 60 jugadores, 8 con beca, y una mensualidad de 30.000 pesos durante 10 meses. El año pasado recaudó el 80 % de las mensualidades. ¿Cuánto debería esperar por mensualidades?',
      o: [
        ['18.000.000: 60 jugadores × 30.000 × 10 meses.', 0, 'No descuenta las becas ni el cumplimiento real.'],
        ['12.480.000: 52 jugadores × 30.000 × 10 meses × 80 %.', 1, 'Correcto: sin los becados y con el recaudo real del año pasado.'],
        ['15.600.000: 52 jugadores × 30.000 × 10 meses.', 0, 'Supone que se recauda todo, y el año pasado no fue así.']
      ]
    },
    {
      q: 'El presupuesto muestra que cada jugador le cuesta al club 42.000 pesos al mes y la mensualidad es de 30.000. ¿Qué haces?',
      o: [
        ['Subir la cuota a 42.000 mañana mismo.', 0, 'Las cuotas las aprueba la asamblea (lección L2.3), y una subida brusca puede sacar a muchas familias.'],
        ['Llevar el dato a la junta y la asamblea con opciones: más ingresos de patrocinios o actividades, recortes, o un ajuste de cuota aprobado por la asamblea.', 1, 'Así es: el presupuesto sirve para decidir con datos y a tiempo.'],
        ['Seguir igual y ver qué pasa.', 0, 'El déficit no desaparece solo: aparece en agosto, como en el caso de la lección.']
      ]
    },
    {
      q: '¿Cuál de estos ingresos NO debería contarse como seguro en el presupuesto?',
      o: [
        ['Un patrocinio que la ferretería prometió de palabra para “más adelante”.', 1, 'Correcto: hasta que no esté por escrito (lección L7.2), es una posibilidad, no un ingreso.'],
        ['Las mensualidades calculadas con el cumplimiento del año pasado.', 0, 'Ese cálculo ya es realista.'],
        ['Un apoyo de la alcaldía ya aprobado por escrito.', 0, 'Si está aprobado por escrito, se puede contar, con su fecha probable de pago.']
      ]
    }
  ],

  reto: {
    titulo: 'Presupuesto antes de la temporada',
    texto: 'El mejor momento para encontrar un déficit es enero.',
    tareas: [
      'Reúne los gastos del año pasado y pide cotizaciones de lo que falta.',
      'Arma el presupuesto con la tesorería y preséntalo a la junta.',
      'Revisa los meses en rojo y el escenario de clasificación, y define quién compara cada mes lo presupuestado con lo real.'
    ]
  }
};
