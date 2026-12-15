/**
 * Herramienta A1.1: hoja de identidad del club. Propósito, a quién sirve, hacia dónde va, valores con
 * conductas observables y lo que lo hace distinto, en una sola página.
 */
import { campo, leerCampos, salida, montarCopiar, v } from './base.js';

const GENERICAS = ['integral', 'íntegr', 'excelencia', 'calidad', 'líder', 'mejor club', 'referente'];

/** Señala frases que suenan bien pero no dicen nada concreto. */
function alertas(d) {
  const a = [];
  const prop = String(d.proposito || '').toLowerCase();
  if (prop && GENERICAS.some(g => prop.includes(g)) && prop.length < 120)
    a.push('El propósito usa palabras muy generales. Di qué hace el club, con quién y para qué, como lo contarías a una familia nueva.');
  if (d.vision && !/\d/.test(d.vision))
    a.push('La meta a tres años no tiene un número. Ponle uno: jugadores, categorías, torneos o jugadoras.');
  [1, 2, 3].forEach(i => {
    if (d['valor' + i] && !d['conducta' + i]) a.push(`Al valor “${d['valor' + i]}” le falta la conducta que se ve en la cancha.`);
  });
  return a;
}

export function texto(d, usuario) {
  d = d || {};
  const valores = [1, 2, 3].filter(i => d['valor' + i]).map(i => `• ${d['valor' + i]}: ${v(d['conducta' + i], '[cómo se ve en la cancha]')}`);
  const a = alertas(d);
  return `HOJA DE IDENTIDAD DEL CLUB
${v(d.club || (usuario && usuario.club))}${d.lema ? `\n“${d.lema}”` : ''}
Fundado: ${v(d.fundacion)} · ${v(d.municipio)} · Colores: ${v(d.colores)}

POR QUÉ EXISTIMOS
${v(d.proposito, '[Qué hace el club, con quién y para qué]')}

A QUIÉNES SERVIMOS
${v(d.publico, '[Edades, barrios o corregimientos, ramas]')}

HACIA DÓNDE VAMOS (en tres años)
${v(d.vision, '[Una meta con número]')}

NUESTROS VALORES Y CÓMO SE VEN EN LA CANCHA
${valores.length ? valores.join('\n') : '[completar]'}

LO QUE NOS HACE DISTINTOS
${v(d.distinto, '[Lo que una familia no encuentra en otro club]')}${a.length ? '\n\nPARA MEJORAR\n' + a.map(x => '! ' + x).join('\n') : ''}`;
}

export const listo = d => Boolean(d && d.proposito && d.publico && d.vision && d.valor1 && d.conducta1 && d.valor2 && d.conducta2);

export function montar(el, ctx) {
  const d = Object.assign({ club: ctx.usuario.club || '' }, ctx.datos);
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
      ${campo('proposito', 'Por qué existe el club', d.proposito, { area: true, max: 400, placeholder: 'Ej.: Le damos a los niños y niñas del barrio un lugar seguro para jugar fútbol tres tardes por semana, con entrenadores formados y sin costo para quien no puede pagar.' })}
      ${campo('publico', 'A quiénes sirve', d.publico, { max: 200, placeholder: 'Ej.: niños y niñas de 6 a 17 años de los barrios del sur' })}
      ${campo('vision', 'Hacia dónde va en tres años', d.vision, { area: true, max: 300, placeholder: 'Ej.: En 2029 tener 120 jugadores en 5 categorías, una rama femenina sub-15 y jugar el torneo departamental.' })}
      ${valor(1)}${valor(2)}${valor(3)}
      ${campo('distinto', 'Qué lo hace distinto', d.distinto, { area: true, max: 300 })}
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
