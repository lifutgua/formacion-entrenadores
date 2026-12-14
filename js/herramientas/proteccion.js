/** Herramienta I3: ruta de protección del menor del club. */
import { campo, leerCampos, salida, montarCopiar, v } from './base.js';

export function texto(d, usuario) {
  d = d || {};
  const municipio = d.municipio || (usuario && usuario.municipio) || '';
  return `RUTA DE PROTECCIÓN DEL MENOR
Club: ${v(d.club || (usuario && usuario.club))}

SI UN JUGADOR ME CUENTA ALGO O NOTO SEÑALES DE ALERTA
1. Escucho con calma, en un lugar visible. Le creo y le digo que hizo bien en contarme.
2. No prometo guardar el secreto. No interrogo ni confronto a nadie.
3. Escribo lo que me dijo, con sus palabras, la fecha y la hora.
4. Aviso el MISMO DÍA:

Responsable de protección del club: ${v(d.responsable, 'Sin designar (avisar al presidente del club)')}${d.telResponsable ? ' · ' + d.telResponsable : ''}
Si no responde: ${v(d.alterno)}${d.telAlterno ? ' · ' + d.telAlterno : ''}
ICBF: línea 141 (gratuita, todo el país)
Comisaría de Familia de ${v(municipio)}: ${v(d.telComisaria)}${d.dirComisaria ? ' · ' + d.dirComisaria : ''}
Peligro inmediato: Policía 123

Reserva: el caso solo se habla con quienes deben actuar.`;
}

export const listo = d => Boolean(d && (d.responsable || d.alterno) && d.telComisaria);

export function montar(el, ctx) {
  const d = Object.assign({ club: ctx.usuario.club || '', municipio: ctx.usuario.municipio || '' }, ctx.datos);
  el.innerHTML = `<div class="herr">
    <form class="form" autocomplete="off" onsubmit="return false">
      ${campo('club', 'Club', d.club, { max: 80 })}
      <fieldset><legend>Dentro del club</legend>
        <div class="pair">
          ${campo('responsable', 'Responsable de protección', d.responsable, { placeholder: 'Nombre (si no hay, el presidente)', max: 80 })}
          ${campo('telResponsable', 'Teléfono', d.telResponsable, { tipo: 'tel', max: 30 })}
        </div>
        <div class="pair">
          ${campo('alterno', 'Si no responde, avisar a', d.alterno, { placeholder: 'Nombre y cargo', max: 80 })}
          ${campo('telAlterno', 'Teléfono', d.telAlterno, { tipo: 'tel', max: 30 })}
        </div>
      </fieldset>
      <fieldset><legend>Fuera del club</legend>
        ${campo('municipio', 'Municipio', d.municipio, { max: 60 })}
        <div class="pair">
          ${campo('telComisaria', 'Teléfono de la Comisaría de Familia', d.telComisaria, { tipo: 'tel', max: 30 })}
          ${campo('dirComisaria', 'Dirección de la Comisaría', d.dirComisaria, { max: 120 })}
        </div>
        <p class="note">La línea 141 del ICBF y el 123 ya están incluidos en la ruta. El teléfono de la Comisaría lo encuentras en la página de la alcaldía de tu municipio.</p>
      </fieldset>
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
