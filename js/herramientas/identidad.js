/**
 * Herramienta A1.1: hoja de identidad del club. Propósito, a quién sirve, cómo incluye a quien no puede pagar,
 * hacia dónde va (desde dónde está hoy), valores con conductas observables, lo que lo hace distinto y lo que no es.
 * Da una hoja completa y una versión corta para el grupo de familias.
 */
import { campo, leerCampos, salida, montarCopiar, v } from './base.js';

const ABSTRACTAS = ['integral', 'íntegr', 'excelencia', 'calidad', 'líder', 'mejor club', 'referente', 'valores'];
export const NO_SOMOS = 'No cobramos por probar a un jugador, no firmamos cesiones de derechos, no vendemos jugadores y no prometemos llevar a nadie al exterior.';

const tieneAbstracta = t => { const x = String(t || '').toLowerCase(); return ABSTRACTAS.some(g => x.includes(g)); };

/** Señala frases que suenan bien pero no dicen nada concreto. */
export function alertas(d) {
  const a = [];
  if (d.proposito && tieneAbstracta(d.proposito) && String(d.proposito).length < 120)
    a.push('El propósito usa palabras muy generales. Di qué hace el club, con quién y para qué, como lo contarías a una familia nueva.');
  if (d.vision && !/\d/.test(String(d.vision).replace(/20\d\d/g, '')))
    a.push('La meta a tres años no tiene un número. Ponle uno: jugadores, categorías, torneos o jugadoras.');
  if (d.vision && !/20\d\d/.test(d.vision))
    a.push('La meta no tiene un año. Escribe para cuándo, por ejemplo “en 2029”.');
  if (d.vision && !d.hoy)
    a.push('Escribe dónde está el club hoy: sin punto de partida no se puede medir la meta.');
  [1, 2, 3].forEach(i => {
    const val = d['valor' + i], con = d['conducta' + i];
    if (val && !con) a.push(`Al valor “${val}” le falta la conducta que se ve en la cancha.`);
    else if (con && (tieneAbstracta(con) || String(con).trim().split(/\s+/).length < 5))
      a.push(`La conducta de “${val || 'un valor'}” es muy general. Describe algo que se pueda ver: quién hace qué y cuándo.`);
  });
  if (!d.inclusion) a.push('Falta cómo incluye el club a quien no puede pagar.');
  return a;
}

export function texto(d, usuario) {
  d = d || {};
  const club = v(d.club || (usuario && usuario.club));
  const valores = [1, 2, 3].filter(i => d['valor' + i]).map(i => `• ${d['valor' + i]}: ${v(d['conducta' + i], '[cómo se ve en la cancha]')}`);
  const a = alertas(d);
  return `HOJA DE IDENTIDAD DEL CLUB
${club}${d.lema ? `\n“${d.lema}”` : ''}
Fundado: ${v(d.fundacion)} · ${v(d.municipio)} · Colores: ${v(d.colores)}

POR QUÉ EXISTIMOS
${v(d.proposito, '[Qué hace el club, con quién y para qué]')}

A QUIÉNES SERVIMOS
${v(d.publico, '[Edades, barrios o corregimientos, ramas]')}

CÓMO INCLUIMOS A QUIEN NO PUEDE PAGAR
${v(d.inclusion, '[Becas, cuota social, trabajo voluntario de la familia, patrocinio]')}
Ningún jugador queda por fuera de entrenar o jugar por una deuda de su familia.

DÓNDE ESTAMOS HOY
${v(d.hoy, '[Jugadores, categorías, entrenadores, canchas]')}

HACIA DÓNDE VAMOS (en tres años)
${v(d.vision, '[Una meta con número y año]')}${d.calidad ? `\nMeta de calidad: ${d.calidad}` : ''}

NUESTROS VALORES Y CÓMO SE VEN EN LA CANCHA
${valores.length ? valores.join('\n') : '[completar]'}

LO QUE NOS HACE DISTINTOS
${v(d.distinto, '[Lo que una familia no encuentra en otro club y que podemos sostener]')}

LO QUE NO SOMOS
${v(d.noSomos, NO_SOMOS)}

────────────────────────
VERSIÓN CORTA (para el grupo de familias o las redes)
${club}: ${v(d.proposito, '[propósito]')}${valores.length ? ` Nuestros valores: ${[1, 2, 3].filter(i => d['valor' + i]).map(i => d['valor' + i]).join(', ')}.` : ''}${d.inclusion ? ' Nadie se queda por fuera por no poder pagar.' : ''}${a.length ? '\n\nPARA MEJORAR\n' + a.map(x => '! ' + x).join('\n') : ''}`;
}

export const listo = d => Boolean(d && d.proposito && d.publico && d.inclusion && d.hoy && d.vision && d.valor1 && d.conducta1 && d.valor2 && d.conducta2);

export function montar(el, ctx) {
  const d = Object.assign({ club: ctx.usuario.club || '', noSomos: NO_SOMOS }, ctx.datos);
  const valor = i => `<div class="pair">
        ${campo('valor' + i, `Valor ${i}`, d['valor' + i], { max: 40, placeholder: i === 1 ? 'Ej.: Respeto' : '' })}
        ${campo('conducta' + i, 'Cómo se ve en la cancha', d['conducta' + i], { max: 160, placeholder: i === 1 ? 'Ej.: saludamos al árbitro y al rival antes y después de cada partido' : '' })}
      </div>`;
  el.innerHTML = `<div class="herr">
    <form class="form" autocomplete="off" onsubmit="return false">
      <div class="pair">
        ${campo('club', 'Club', d.club, { max: 80 })}
        ${campo('lema', 'Lema (opcional)', d.lema, { max: 80 })}
      </div>
      <div class="pair">
        ${campo('fundacion', 'Año de fundación', d.fundacion, { max: 10 })}
        ${campo('municipio', 'Municipio o barrio', d.municipio, { max: 80 })}
      </div>
      ${campo('colores', 'Colores', d.colores, { max: 60 })}
      ${campo('proposito', 'Por qué existe el club', d.proposito, { area: true, max: 400, placeholder: 'Ej.: Le damos a los niños y niñas del barrio un lugar seguro para jugar fútbol tres tardes por semana, con entrenadores formados.' })}
      ${campo('publico', 'A quiénes sirve', d.publico, { max: 200, placeholder: 'Ej.: niños y niñas de 6 a 17 años de los barrios del sur' })}
      ${campo('inclusion', 'Cómo incluye a quien no puede pagar', d.inclusion, { area: true, max: 300, placeholder: 'Ej.: 10 becas por año, cuota social para hermanos y trabajo voluntario de la familia.' })}
      ${campo('hoy', 'Dónde está el club hoy', d.hoy, { max: 200, placeholder: 'Ej.: 45 jugadores, 3 categorías, 2 entrenadores, 1 cancha prestada' })}
      ${campo('vision', 'Hacia dónde va en tres años', d.vision, { area: true, max: 300, placeholder: 'Ej.: En 2029, 90 jugadores en 5 categorías, con 4 entrenadores y una rama femenina sub-15.' })}
      ${campo('calidad', 'Una meta de calidad (opcional)', d.calidad, { max: 200, placeholder: 'Ej.: que 8 de cada 10 jugadores sigan en el club al año siguiente' })}
      ${valor(1)}${valor(2)}${valor(3)}
      ${campo('distinto', 'Qué lo hace distinto', d.distinto, { area: true, max: 300 })}
      ${campo('noSomos', 'Lo que no somos', d.noSomos, { area: true, max: 400 })}
    </form>
    ${salida()}
  </div>`;
  const form = el.querySelector('form');
  const pintar = () => { el.querySelector('#hSalida').textContent = texto(d, ctx.usuario); };
  form.addEventListener('input', () => {
    Object.assign(d, leerCampos(form));
    pintar();
    ctx.guardar(Object.assign({}, d));
  });
  montarCopiar(el, ctx);
  pintar();
}
