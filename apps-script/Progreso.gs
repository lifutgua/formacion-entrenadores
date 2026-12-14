/**
 * Avance de lecciones y eventos de uso.
 *
 * Una fila de Progreso por usuario y lección:
 *   estado: en_curso | completada (se completa al terminar el quiz)
 *   respuestas: [[opcionElegida, 1 si fue correcta | 0], ...] del último intento
 *   reto: [true, false, ...] tareas del reto marcadas
 *   datos: lo que el usuario escribió en la herramienta (JSON)
 *   segundos: tiempo activo acumulado en la lección
 */

const ID_LECCION = /^[A-Z][0-9]{1,2}(\.[0-9]{1,2})?$/;
const EVENTOS_CLIENTE = ['abrir_leccion', 'quiz_repetido', 'herramienta_copiada'];

function filaProgreso(p) {
  return {
    leccionId: p.leccionId,
    estado: p.estado,
    puntaje: p.puntaje === '' ? null : num(p.puntaje),
    mejorPuntaje: p.mejorPuntaje === '' ? null : num(p.mejorPuntaje),
    intentos: num(p.intentos),
    respuestas: json(p.respuestas, []),
    reto: json(p.reto, []),
    datos: json(p.datos, {}),
    segundos: num(p.segundos),
    iniciada: p.iniciada,
    completada: p.completada,
    actualizada: p.actualizada
  };
}

function progresoDe(userId) {
  return leerTodo(HOJAS.PROGRESO)
    .filter(function (p) { return p.userId === userId; })
    .map(filaProgreso);
}

function validarRespuestas(r) {
  if (!Array.isArray(r) || !r.length || r.length > 20) throw new ErrorApi('Respuestas del quiz no válidas.');
  return r.map(function (x) {
    if (!Array.isArray(x)) throw new ErrorApi('Respuestas del quiz no válidas.');
    return [Math.max(0, Math.min(9, Math.round(num(x[0])))), x[1] ? 1 : 0];
  });
}

function guardarProgreso(req, u) {
  const leccionId = String(req.leccionId || '');
  if (!ID_LECCION.test(leccionId)) throw new ErrorApi('Lección no válida.');
  const c = req.cambios || {};

  return conBloqueo(function () {
    let p = leerTodo(HOJAS.PROGRESO).filter(function (x) { return x.userId === u.id && x.leccionId === leccionId; })[0];
    const nuevo = !p;
    const eventos = [];
    if (nuevo) {
      p = {
        userId: u.id, leccionId: leccionId, estado: 'en_curso', puntaje: '', mejorPuntaje: '', intentos: 0,
        respuestas: '[]', reto: '[]', datos: '{}', segundos: 0, iniciada: ahora(), completada: ''
      };
      eventos.push(['inicio_leccion', '']);
    }

    if (c.quiz) {
      const r = validarRespuestas(c.quiz.respuestas);
      const puntaje = r.filter(function (x) { return x[1]; }).length;
      p.respuestas = JSON.stringify(r);
      p.puntaje = puntaje;
      p.intentos = num(p.intentos) + 1;
      p.mejorPuntaje = Math.max(p.mejorPuntaje === '' ? 0 : num(p.mejorPuntaje), puntaje);
      eventos.push(['quiz_terminado', JSON.stringify({ puntaje: puntaje, total: r.length, intento: p.intentos })]);
      if (p.estado !== 'completada') {
        p.estado = 'completada';
        p.completada = ahora();
        eventos.push(['leccion_completada', JSON.stringify({ puntaje: puntaje, total: r.length })]);
      }
    }

    if (Array.isArray(c.reto)) {
      const antes = json(p.reto, []);
      const r = c.reto.slice(0, 20).map(Boolean);
      p.reto = JSON.stringify(r);
      const completoAhora = r.length && r.every(Boolean);
      const completoAntes = antes.length && antes.every(Boolean);
      if (completoAhora && !completoAntes) eventos.push(['reto_completado', '']);
    }

    if (c.datos !== undefined) {
      const s = JSON.stringify(c.datos || {});
      if (s.length > 20000) throw new ErrorApi('La información de la herramienta es demasiado larga.');
      p.datos = s;
    }

    if (c.segundos) {
      p.segundos = num(p.segundos) + Math.min(3600, Math.max(0, Math.round(num(c.segundos))));
    }

    p.actualizada = ahora();
    if (nuevo) agregar(HOJAS.PROGRESO, p);
    else actualizarFila(HOJAS.PROGRESO, p._fila, p);
    eventos.forEach(function (e) { registrarEventoInterno(u.id, e[0], leccionId, e[1]); });

    const lista = leerTodo(HOJAS.PROGRESO).filter(function (x) { return x.userId === u.id && x.leccionId === leccionId; });
    return { progreso: filaProgreso(lista[0] || p) };
  });
}

/** Eventos que el navegador puede registrar (por ejemplo, abrir una lección o copiar una herramienta). */
function registrarEvento(req, u) {
  const tipo = String(req.tipo || '');
  if (EVENTOS_CLIENTE.indexOf(tipo) < 0) throw new ErrorApi('Evento no válido.');
  const leccionId = ID_LECCION.test(String(req.leccionId || '')) ? req.leccionId : '';
  registrarEventoInterno(u.id, tipo, leccionId, texto(req.detalle, 200, 'detalle'));
  return {};
}

function registrarEventoInterno(userId, tipo, leccionId, detalle) {
  agregar(HOJAS.EVENTOS, { fecha: ahora(), userId: userId, tipo: tipo, leccionId: leccionId || '', detalle: detalle || '' });
}
