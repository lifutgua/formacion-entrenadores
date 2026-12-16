/**
 * Herramienta L3.2: estructura del club según la Resolución 410 de 2026 del Ministerio del Deporte
 * (asamblea, administración, comisión disciplinaria y control), con alertas. Usa cargos, no nombres.
 */
import { campo, leerCampos, salida, montarCopiar, v } from './base.js';
import { sumarAnos } from './checklist.js';
import { esc } from '../ui.js';

const num = x => { const n = parseInt(x, 10); return Number.isFinite(n) && n > 0 ? Math.min(n, 999) : 0; };

const CONFIRMA = [
  { id: 'capOk', t: 'Todos los miembros de la administración tienen certificado de capacitación en administración deportiva.' },
  { id: 'dobleOk', t: 'Ningún miembro de la administración tiene cargo de elección en otro organismo deportivo (liga u otro club).' },
  { id: 'discOk', t: 'Nadie de la comisión disciplinaria es afiliado del club ni miembro de la administración o del control.' },
  { id: 'actasOk', t: 'Las decisiones de la administración quedan por escrito (resoluciones y actas).' },
  { id: 'inhabOk', t: 'Consultamos el registro de inhabilidades de todos los adultos con contacto con los jugadores, y lo repetimos cada cuatro meses.' }
];

function alertas(d) {
  const a = [];
  const dep = num(d.deportistas);
  if (dep > 0 && dep < 10) a.push(`El club tiene ${dep} deportistas: un club deportivo necesita mínimo 10 (art. 3).`);
  if (d.modo === 'colegiado' && num(d.miembros) > 0 && num(d.miembros) < 3) a.push('Una junta (órgano colegiado) tiene mínimo 3 miembros (art. 13).');
  const disc = Math.min(num(d.disc), 3);
  if (disc < 3) a.push(`La comisión disciplinaria tiene ${disc} de 3 miembros: 2 los elige la asamblea y 1 la administración (art. 24).`);
  if (d.capOk !== 'si') a.push('Sin la capacitación de los directivos, la alcaldía no otorga ni actualiza el reconocimiento (arts. 18, 34 y 36).');
  if (d.dobleOk !== 'si') a.push('Nadie puede tener cargo de elección en más de un organismo deportivo (art. 15).');
  if (d.discOk !== 'si') a.push('La comisión disciplinaria no puede tener afiliados ni miembros de la administración o del control (art. 27).');
  if (d.actasOk !== 'si') a.push('Las decisiones de una junta se toman mediante resolución y sus deliberaciones quedan en actas (art. 13). Sin acta, una decisión no se puede probar.');
  if (d.inhabOk !== 'si') a.push('Consulten el registro de inhabilidades de cada adulto antes de que empiece y cada cuatro meses (Ley 1918 de 2018, art. 4).');
  if (d.personeria === 'si' && d.control !== 'revisor') a.push('Con personería jurídica, el club debe tener órgano de control: revisor fiscal, contador público con tarjeta vigente (arts. 20 y 23).');
  if (!d.fecha) a.push('Anota la fecha en que empezó el período de la administración para saber cuándo termina.');
  else {
    const fin = new Date(d.fecha); fin.setFullYear(fin.getFullYear() + 4);
    const meses = (fin - Date.now()) / (30.44 * 86400000);
    if (Number.isFinite(meses) && meses < 0) a.push('El período de la administración ya terminó: convoquen la asamblea electiva (lección L3.3).');
    else if (Number.isFinite(meses) && meses < 6) a.push('Faltan menos de seis meses para que termine el período de la administración: preparen la asamblea electiva (lección L3.3).');
  }
  return a;
}

export function texto(d, usuario) {
  d = d || {};
  const a = alertas(d);
  const cargos = String(d.cargos || '').split(/[\n,;]+/).map(x => x.trim()).filter(Boolean).slice(0, 15);
  const adm = d.modo === 'colegiado'
    ? `Junta de ${num(d.miembros) || '[número, mínimo 3]'} miembros, elegidos por votación uninominal.\nCargos: ${cargos.length ? cargos.join(', ') : '[completar cargos]'}\nQuórum: la mitad más uno de sus miembros (art. 13).`
    : 'Un presidente elegido por la asamblea. Si falta, la asamblea elige su reemplazo (art. 12).';
  return `ESTRUCTURA DEL CLUB
Club: ${v(d.club || (usuario && usuario.club))}
Deportistas afiliados: ${v(d.deportistas)}

ASAMBLEA DE AFILIADOS (máximo órgano del club)
La integran los afiliados a paz y salvo y sin suspensión de la comisión disciplinaria (art. 10).

ADMINISTRACIÓN
${adm}
Período: 4 años${d.fecha ? `, del ${sumarAnos(d.fecha, 0)} al ${sumarAnos(d.fecha, 4)}` : ''}. Reelección hasta por dos períodos seguidos (art. 15).
Si un miembro renuncia o falta sin justa causa a 5 reuniones seguidas o 7 no seguidas, los demás nombran su reemplazo, si conservan la mayoría elegida por la asamblea; si no, lo elige la asamblea (art. 16).

COMISIÓN DISCIPLINARIA (3 miembros, mismo período)
${Math.min(num(d.disc), 3)} de 3 nombrados: 2 por la asamblea y 1 por la administración (art. 24).

CONTROL
${d.control === 'revisor' ? 'Revisor fiscal (contador público con tarjeta vigente), mismo período que la administración (arts. 20 y 21).' : d.personeria === 'si' ? 'Sin órgano de control: con personería jurídica es obligatorio (art. 23).' : 'Sin órgano de control. No es obligatorio sin personería jurídica (art. 19).'}
Personería jurídica: ${d.personeria === 'si' ? 'Sí (el presidente es el representante legal)' : 'No'}

CONFIRMADO
${CONFIRMA.map(x => `${d[x.id] === 'si' ? '[✓]' : '[ ]'} ${x.t}`).join('\n')}
${a.length ? '\nPARA REVISAR\n' + a.map(x => '! ' + x).join('\n') : '\nLa estructura cumple lo mínimo. Revisa que los estatutos digan lo mismo (lección L3.1).'}`;
}

export const listo = d => Boolean(d && d.fecha && alertas(d).length === 0);

export function montar(el, ctx) {
  const d = Object.assign({ club: ctx.usuario.club || '', modo: 'unipersonal', control: 'ninguno', personeria: 'no' }, ctx.datos);
  if (d.modo === 'responsable') d.modo = 'unipersonal';
  const radio = (name, val, t) => `<label class="confirma"><input type="radio" name="${name}" value="${val}" ${d[name] === val ? 'checked' : ''}><span>${esc(t)}</span></label>`;
  const caja = x => `<label class="confirma"><input type="checkbox" id="${x.id}" ${d[x.id] === 'si' ? 'checked' : ''}><span>${esc(x.t)}</span></label>`;
  el.innerHTML = `<div class="herr">
    <form class="form" autocomplete="off" onsubmit="return false">
      <div class="pair">
        ${campo('club', 'Club', d.club, { max: 80 })}
        ${campo('deportistas', 'Deportistas afiliados', d.deportistas, { tipo: 'number', max: 4 })}
      </div>
      ${campo('fecha', 'Fecha en que empezó el período de la administración', d.fecha, { tipo: 'date' })}
      <fieldset><legend>¿Cómo se administra el club?</legend>
        ${radio('modo', 'unipersonal', 'Un presidente')}${radio('modo', 'colegiado', 'Una junta de 3 o más')}
        <div class="pair">
          ${campo('miembros', 'Si es junta: número de miembros', d.miembros, { tipo: 'number', max: 2 })}
          ${campo('cargos', 'Si es junta: cargos (sin nombres)', d.cargos, { max: 160, placeholder: 'Ej.: presidente, tesorero, secretario' })}
        </div>
      </fieldset>
      <fieldset><legend>Comisión disciplinaria</legend>
        ${campo('disc', 'Cuántos de los 3 miembros están nombrados', d.disc, { tipo: 'number', max: 1 })}
      </fieldset>
      <fieldset><legend>Personería y control</legend>
        ${radio('personeria', 'no', 'Sin personería jurídica')}${radio('personeria', 'si', 'Con personería jurídica')}
        ${radio('control', 'ninguno', 'Sin órgano de control')}${radio('control', 'revisor', 'Con revisor fiscal')}
      </fieldset>
      <fieldset><legend>Confirma</legend>${CONFIRMA.map(caja).join('')}</fieldset>
      <p class="note">No escribas nombres: la herramienta trabaja con cargos. Los nombres van en las actas del club.</p>
    </form>
    ${salida()}
  </div>`;
  const form = el.querySelector('form');
  const pintar = () => { el.querySelector('#hSalida').textContent = texto(d, ctx.usuario); };
  const cambio = () => {
    Object.assign(d, leerCampos(form));
    ['modo', 'control', 'personeria'].forEach(n => { const r = form.querySelector(`input[name="${n}"]:checked`); if (r) d[n] = r.value; });
    CONFIRMA.forEach(x => { d[x.id] = form.querySelector('#' + x.id).checked ? 'si' : ''; });
    ['presidente', 'miembros_nombres', 'disc1', 'disc2', 'disc3', 'controlNombre'].forEach(k => { delete d[k]; });
    pintar();
    ctx.guardar(Object.assign({}, d));
  };
  form.addEventListener('input', cambio);
  form.addEventListener('change', cambio);
  montarCopiar(el, ctx);
  pintar();
}
