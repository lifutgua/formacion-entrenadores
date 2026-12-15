/**
 * Herramienta A3.1: kit de formatos del club. Arma, con el nombre del club, los cinco formatos de uso diario:
 * ficha de inscripción, asistencia del mes (con las fechas reales de entrenamiento), recibo numerado,
 * acta de reunión e inventario y préstamo de material. No guarda datos de jugadores: los formatos salen en blanco.
 */
import { campo, leerCampos, salida, montarCopiar, v } from './base.js';
import { esc } from '../ui.js';
import { festivos } from './recurso.js';

export const FORMATOS = [
  { id: 'fInscripcion', t: 'Ficha de inscripción del jugador' },
  { id: 'fAsistencia', t: 'Asistencia del mes' },
  { id: 'fRecibo', t: 'Recibo de caja numerado y comprobante de pago' },
  { id: 'fActa', t: 'Acta de reunión' },
  { id: 'fInventario', t: 'Inventario y préstamo de material' }
];

const DIAS = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'];
const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const linea = '________________________';
const SEP = '\n\n════════════════════════\n\n';

/** Fechas de entrenamiento del mes: días de la semana elegidos, sin festivos. */
export function fechasMes(anio, mes, dias) {
  const out = [];
  if (!anio || !mes || !dias.length) return out;
  const fest = festivos(anio);
  for (let d = 1; d <= 31; d++) {
    const f = new Date(Date.UTC(anio, mes - 1, d));
    if (f.getUTCMonth() !== mes - 1) break;
    if (dias.includes(f.getUTCDay()) && !fest.has(f.toISOString().slice(0, 10))) out.push(`${DIAS[f.getUTCDay()]} ${d}`);
  }
  return out;
}

function inscripcion(club) {
  return `FICHA DE INSCRIPCIÓN DEL JUGADOR · ${club}
Temporada: ______  Categoría: ______  Fecha: ______

DATOS DEL JUGADOR
Nombres y apellidos: ${linea}
Fecha y lugar de nacimiento: ______________  Documento: ______
Domicilio: ${linea}
Colegio y grado: ${linea}
EPS: ______________

FAMILIA
Acudiente: ${linea}  Parentesco: ______
Teléfono: ______________  Otro contacto de emergencia: ______________
Personas autorizadas para recoger al jugador: ${linea}
☐ Autorizo que el jugador se vaya solo al terminar, según la política del club (firma del acudiente): ______

SE ADJUNTA PARA AFILIAR (lección L3.2)
☐ Copia del documento  ☐ Certificado de EPS  ☐ Certificado médico  ☐ Autorización de datos e imagen firmada (lección L6.2)
La ficha de salud es voluntaria y va aparte, en sobre cerrado (lección L5.1).

SOLICITUD DE AFILIACIÓN
Como representante legal del jugador, solicito su afiliación al club, me comprometo a cumplir la Ley 181 de 1995 y el Decreto Ley 1228 de 1995, y acepto las normas antidopaje.

CUOTA
☐ Cuota completa  ☐ Cuota social  ☐ Beca (según la política del club)
Ningún jugador queda por fuera de entrenar o jugar por una deuda de su familia.

Firma del acudiente: ${linea}   Recibe por el club: ${linea}`;
}

function asistencia(club, d) {
  const anio = parseInt(d.anio, 10), mes = parseInt(d.mes, 10);
  const dias = [1, 2, 3, 4, 5, 6, 0].filter(i => d['dia' + i] === 'si');
  const fechas = fechasMes(anio, mes, dias);
  const filas = Math.min(Math.max(parseInt(d.filas, 10) || 20, 5), 40);
  const cajas = fechas.length ? fechas.map(() => '☐').join(' ') : '☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐';
  return `ASISTENCIA · ${club}
Categoría: ${v(d.categoria, '______')}  Mes: ${mes >= 1 && mes <= 12 ? MESES[mes - 1] : '______'} ${anio || ''}  Entrenador: ______
Fechas: ${fechas.length ? fechas.join(' · ') : '[elige el mes y los días de entrenamiento]'}

${Array.from({ length: filas }, (_, i) => `${String(i + 1).padStart(2, '0')}. ${linea}  ${cajas}`).join('\n')}

Marca ✓ asistió · E excusa · F faltó. Si un jugador falta tres veces seguidas sin aviso, llama a la familia: puede ser el primer paso para dejar el club (capítulo A7).`;
}

function recibo(club, d) {
  const pref = v(d.prefijo, 'R');
  return `RECIBO DE CAJA N.º ${pref}-______ · ${club}
Fecha: ______  Ciudad: ${v(d.municipio, '______')}

Recibimos de: ${linea}
La suma de: $ ______________ (en letras: ${linea})
Por concepto de: ☐ Mensualidad de ______  ☐ Inscripción  ☐ Uniforme  ☐ Torneo  ☐ Otro: ______
Jugador y categoría: ${linea}
Forma de pago: ☐ Efectivo  ☐ Transferencia a la cuenta del club

Recibió (nombre y firma): ${linea}

Original para quien paga · Copia para el club, con el mismo número.
Los recibos van en orden y ninguno se arranca: si uno se daña, se anula y se guarda (lección L7.2).

────────────────────────

COMPROBANTE INTERNO DE PAGO N.º ______ · ${club}
(No reemplaza la factura ni el documento soporte; lección L7.3)
Fecha: ______
Pagado a: ${linea}  Documento: ______________
Concepto: ${linea}
Valor: $ ______________  Forma de pago: ☐ Transferencia  ☐ Efectivo
Retención practicada: $ ______ (según indique el contador)
¿Hay factura o documento soporte? ☐ Factura n.º ______  ☐ Documento soporte n.º ______
Autorizan: ${linea}  ${linea}
Recibí conforme (firma de quien recibe): ${linea}`;
}

function acta(club) {
  return `ACTA N.º ______ · ${club}
Reunión de: ☐ Junta directiva  ☐ Asamblea  ☐ Familias de la categoría ______  ☐ Entrenadores
Fecha: ______  Hora: ______  Lugar: ______

Asistentes: ______ de ______ miembros (quórum, si es junta o asamblea)

ASISTENTES (nombre y función)
1. ${linea}   2. ${linea}
3. ${linea}   4. ${linea}

ORDEN DEL DÍA
1. ${linea}
2. ${linea}
3. ${linea}

LO QUE SE HABLÓ Y LO QUE SE DECIDIÓ (con la votación: a favor, en contra, abstenciones)
${linea}${linea}
${linea}${linea}

COMPROMISOS
Qué ______________  Quién ______________  Para cuándo ______
Qué ______________  Quién ______________  Para cuándo ______

Firma de quien preside: ${linea}   Firma de quien escribe el acta: ${linea}

Las actas de la junta y de la asamblea siguen lo que dicen los estatutos (lección L2.3). Numéralas por órgano (junta, asamblea) y guárdalas en orden en la carpeta del club: las actas de elección se presentan para actualizar el reconocimiento (lección L2.2).`;
}

function inventario(club) {
  const est = 'Cantidad: ______  ☐ Bueno ☐ Regular ☐ Dañado';
  const items = ['Balones', 'Conos y platillos', 'Petos', 'Arcos portátiles', 'Uniformes de partido', 'Botiquín', '______________'];
  return `INVENTARIO DE MATERIAL · ${club}
Fecha del conteo: ______  Responsable: ______
Marca con D lo que llegó por donación o patrocinio (capítulo A5).

${items.map(x => `• ${x} · ${est}`).join('\n')}

PRÉSTAMO DE UNIFORMES Y MATERIAL
Fecha  ·  Qué se presta  ·  A quién (jugador o entrenador)  ·  Firma del acudiente o del entrenador  ·  Fecha de devolución
______  ${linea}  ${linea}  ______  ______
______  ${linea}  ${linea}  ______  ______

Cuenta el material al empezar y al terminar la temporada. Lo que se pierde se anota. Si un jugador pierde o daña el uniforme, se busca una solución con la familia, pero el jugador no queda por fuera.`;
}

export function texto(d, usuario) {
  d = d || {};
  const club = v(d.club || (usuario && usuario.club));
  const partes = [];
  if (d.fInscripcion === 'si') partes.push(inscripcion(club));
  if (d.fAsistencia === 'si') partes.push(asistencia(club, d));
  if (d.fRecibo === 'si') partes.push(recibo(club, d));
  if (d.fActa === 'si') partes.push(acta(club));
  if (d.fInventario === 'si') partes.push(inventario(club));
  return `KIT DE FORMATOS · ${club}\nCopia cada formato en un documento, imprímelo o úsalo desde el celular.${partes.length ? SEP + partes.join(SEP) : '\n\n[Elige los formatos]'}`;
}

export const listo = d => Boolean(d && FORMATOS.every(f => d[f.id] === 'si') && d.mes && [0, 1, 2, 3, 4, 5, 6].some(i => d['dia' + i] === 'si'));

export function montar(el, ctx) {
  const hoy = new Date();
  const d = Object.assign({ club: ctx.usuario.club || '', municipio: ctx.usuario.municipio || '', anio: String(hoy.getFullYear()), mes: String(hoy.getMonth() + 1), filas: '20' },
    Object.fromEntries(FORMATOS.map(f => [f.id, 'si'])), ctx.datos);
  const caja = (id, t) => `<label class="confirma"><input type="checkbox" id="${id}" ${d[id] === 'si' ? 'checked' : ''}><span>${esc(t)}</span></label>`;
  el.innerHTML = `<div class="herr">
    <form class="form" autocomplete="off" onsubmit="return false">
      <div class="pair">
        ${campo('club', 'Club', d.club, { max: 80 })}
        ${campo('municipio', 'Municipio', d.municipio, { max: 60 })}
      </div>
      <fieldset><legend>Formatos del kit</legend>${FORMATOS.map(f => caja(f.id, f.t)).join('')}</fieldset>
      <fieldset><legend>Asistencia</legend>
        <div class="pair">
          ${campo('mes', 'Mes (1 a 12)', d.mes, { tipo: 'number', max: 2 })}
          ${campo('anio', 'Año', d.anio, { tipo: 'number', max: 4 })}
        </div>
        <div class="pair">
          ${campo('categoria', 'Categoría', d.categoria, { max: 30 })}
          ${campo('filas', 'Renglones para jugadores', d.filas, { tipo: 'number', max: 2 })}
        </div>
        <p class="note">Días de entrenamiento (los festivos se quitan solos):</p>
        ${[1, 2, 3, 4, 5, 6, 0].map(i => caja('dia' + i, DIAS[i])).join('')}
      </fieldset>
      ${campo('prefijo', 'Letra o prefijo de los recibos', d.prefijo, { max: 6, placeholder: 'Ej.: R o 2027' })}
    </form>
    ${salida()}
  </div>`;
  const form = el.querySelector('form');
  const pintar = () => { el.querySelector('#hSalida').textContent = texto(d, ctx.usuario); };
  const cambio = () => {
    Object.assign(d, leerCampos(form));
    form.querySelectorAll('input[type=checkbox]').forEach(c => { d[c.id] = c.checked ? 'si' : ''; });
    pintar();
    ctx.guardar(Object.assign({}, d));
  };
  form.addEventListener('input', cambio);
  form.addEventListener('change', cambio);
  montarCopiar(el, ctx);
  pintar();
}
