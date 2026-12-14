/** Inducción · Lección 1: Cómo funciona la plataforma y cómo armar tu ruta. */
export default {
  id: 'I1',
  lead: 'Antes de empezar, dos cosas: cómo está hecha esta formación para que sí la termines, y cuánto tiempo real le vas a dedicar. Al final te llevas tu ruta de estudio.',
  momentos: { situacion: 1, clave: 4, herramienta: 2, comprueba: 1 },

  situacion: {
    titulo: 'Lunes, 9 p. m., después de entrenar dos categorías',
    nota: 'Caso ilustrativo.',
    parrafos: [
      'Llegas a la casa cansado. Mañana trabajas temprano y el miércoles tienes entrenamiento con la sub-13 y la sub-15. Te inscribieron en esta plataforma y piensas: “otro curso que no voy a terminar”.',
      'La mayoría de formaciones fallan por lo mismo: piden horas que un entrenador aficionado no tiene, y enseñan cosas que no se pueden usar el sábado.'
    ],
    pregunta: {
      titulo: 'Antes de seguir: ¿cuánto tiempo tienes de verdad?',
      texto: 'Sé honesto contigo. Diez minutos tres veces por semana valen más que una hora que nunca llega. Esta plataforma está hecha para ese ritmo.'
    }
  },

  tituloClave: 'Cómo funciona esta formación',
  ideas: [
    {
      titulo: 'Cada lección dura lo que dura un descanso',
      html: `<p>Todas las lecciones tienen el mismo formato de 5 momentos, para que siempre sepas qué viene:</p>
        <ol class="ladder">
          <li><div><h4>La situación</h4><p>Un caso real de club, para que reconozcas el problema.</p></div></li>
          <li><div><h4>Lo clave</h4><p>Pocas ideas, las que de verdad cambian algo.</p></div></li>
          <li><div><h4>La herramienta</h4><p>Un formato, un guion o un plan que llenas con los datos de tu club y copias al celular.</p></div></li>
          <li><div><h4>Comprueba</h4><p>Tres preguntas. Al terminarlas, la lección queda completada.</p></div></li>
          <li><div><h4>El reto de la semana</h4><p>Algo concreto para aplicar en tu club.</p></div></li>
        </ol>
        <p class="tip">Lo que llenas en las herramientas queda guardado en tu cuenta: lo encuentras en tu inicio, en <b>Mis productos</b>, desde cualquier celular o computador.</p>`
    },
    {
      titulo: 'Primero la inducción, después tú eliges',
      html: `<p>La inducción es el primer bloque y es obligatoria. Son 4 lecciones cortas que se hacen antes que todo lo demás, porque trabajas con menores desde el primer día: hay cosas sobre conducta, protección y emergencias que no pueden esperar.</p>
        <p>Después se abren tres bloques que avanzan <b>en paralelo</b>: puedes hacer una lección deportiva hoy y una administrativa mañana, sin que un bloque dependa del otro.</p>
        <div class="cards">
          <div><h4>Legal</h4><p>Legalización del club, afiliaciones, seguros, datos y contratación.</p></div>
          <div><h4>Administrativo</h4><p>Finanzas, patrocinios, captación, familias y comunicación.</p></div>
          <div><h4>Deportivo</h4><p>Metodología, técnica, táctica, preparación física y psicología.</p></div>
        </div>
        <p>Dentro de cada bloque sí conviene seguir el orden, porque cada lección se apoya en la anterior.</p>`
    },
    {
      titulo: 'Lo que cambia tu club es el reto',
      html: `<p>Sacar 3 de 3 en el quiz demuestra que entendiste la idea. Aprenderla es aplicarla: por eso cada lección termina con un reto para tu próximo entrenamiento o tu próxima reunión.</p>
        <p>En tu inicio ves tu avance: lecciones completadas, tiempo de estudio, aciertos y retos cumplidos.</p>
        <p class="tip"><b>Sobre tus datos:</b> la coordinación de la plataforma puede ver tu avance, tus respuestas y lo que escribes en las herramientas. Lo usa para acompañarte y para mejorar las lecciones, nunca para publicarlo.</p>`
    }
  ],

  herramienta: {
    tipo: 'ruta',
    titulo: 'Arma tu ruta de formación',
    intro: 'Elige cuánto tiempo tienes y qué te interesa más. La herramienta te propone un ritmo realista y cuánto tardarías en terminar el programa.'
  },

  quiz: [
    {
      q: 'Tienes unos 30 minutos a la semana para formarte. ¿Qué plan es más probable que termines?',
      o: [
        ['Una sola sesión de 30 minutos el domingo en la noche.', 0, 'Funciona mientras el domingo no falle. En la práctica, una sola sesión se cae con cualquier imprevisto y la semana queda en cero.'],
        ['Tres lecciones de 10 minutos en momentos muertos de la semana.', 1, 'Correcto. Varias sesiones cortas resisten mejor los imprevistos y te dejan aplicar algo entre una lección y otra.'],
        ['Esperar una semana libre para hacer varias lecciones seguidas.', 0, 'Esa semana libre casi nunca llega, y hacer muchas lecciones seguidas sin aplicar nada entre ellas deja menos aprendizaje.']
      ]
    },
    {
      q: '¿Por qué la inducción es obligatoria antes de los demás bloques?',
      o: [
        ['Porque es la parte más fácil y sirve de calentamiento.', 0, 'Es corta, pero no es la más fácil. Es la más urgente.'],
        ['Porque la plataforma necesita que conozcas el menú antes de usarla.', 0, 'Eso es solo la primera lección. La razón de fondo está en las otras tres.'],
        ['Porque trabajas con menores desde el primer día, y la conducta, la protección y las emergencias no pueden esperar.', 1, 'Así es. Un error en esos temas no se corrige con una buena sesión de entrenamiento.']
      ]
    },
    {
      q: 'Terminas una lección y sacas 3 de 3 en el quiz. ¿Ya la aprendiste?',
      o: [
        ['Sí: el quiz confirma que la entendí.', 0, 'El quiz confirma que entendiste la idea. Aprender es poder aplicarla en tu club.'],
        ['Sí, si además llené la herramienta.', 0, 'La herramienta ayuda mucho, pero lo que cambia tu club es usarla en la vida real.'],
        ['Todavía no: me falta aplicar el reto en mi club.', 1, 'Exacto. El reto es la parte que convierte la lección en un cambio real.']
      ]
    }
  ],

  reto: {
    titulo: 'Aparta tus momentos de estudio',
    texto: 'La formación que se termina es la que tiene un lugar fijo en la semana.',
    tareas: [
      'Arma tu ruta con la herramienta y cópiala en tu celular.',
      'Elige 2 o 3 momentos fijos de la semana para estudiar (por ejemplo, mientras llega la otra categoría).',
      'Termina las 4 lecciones de la inducción antes de que acabe la semana.'
    ]
  }
};
