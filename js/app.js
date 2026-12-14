/**
 * Arranque de la aplicación: define las rutas y carga la sesión.
 * Para agregar una pantalla: crea un módulo en js/vistas/ con render() y regístralo aquí.
 */
import { ruta, iniciar } from './router.js';
import { sesion } from './sesion.js';
import { llamar } from './api.js';
import { cargarProgreso } from './estado.js';

import * as entrar from './vistas/entrar.js';
import * as registro from './vistas/registro.js';
import * as inicio from './vistas/inicio.js';
import * as leccion from './vistas/leccion.js';
import * as perfil from './vistas/perfil.js';
import * as seguimiento from './vistas/seguimiento.js';
import * as detalleUsuario from './vistas/detalle-usuario.js';
import * as admin from './vistas/admin.js';

const SEGUIMIENTO = ['seguimiento', 'admin'];

ruta('/entrar', entrar, { publica: true });
ruta('/registro', registro, { publica: true });
ruta('/inicio', inicio);
ruta('/leccion/:id', leccion);
ruta('/perfil', perfil);
ruta('/seguimiento', seguimiento, { roles: SEGUIMIENTO });
ruta('/seguimiento/usuario/:id', detalleUsuario, { roles: SEGUIMIENTO });
ruta('/admin', admin, { roles: ['admin'] });

async function arrancar() {
  if (sesion.token()) {
    try {
      const r = await llamar('yo');
      sesion.guardarUsuario(r.usuario);
      cargarProgreso(r.progreso);
    } catch (e) {
      if (e.codigo === 401 || e.codigo === 403) sesion.cerrar();
    }
  }
  iniciar();
}

arrancar();
