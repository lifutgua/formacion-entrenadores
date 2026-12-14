/** Sesión del usuario guardada en el navegador (token y datos básicos del perfil). */
const K_TOKEN = 'pf_token';
const K_USUARIO = 'pf_usuario';

const ls = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* sin almacenamiento */ } },
  del(k) { try { localStorage.removeItem(k); } catch (e) { /* sin almacenamiento */ } }
};

export const sesion = {
  token() { return ls.get(K_TOKEN); },
  usuario() {
    try { return JSON.parse(ls.get(K_USUARIO) || 'null'); } catch (e) { return null; }
  },
  iniciar(token, usuario) {
    ls.set(K_TOKEN, token);
    ls.set(K_USUARIO, JSON.stringify(usuario));
  },
  guardarUsuario(usuario) { ls.set(K_USUARIO, JSON.stringify(usuario)); },
  cerrar() { ls.del(K_TOKEN); ls.del(K_USUARIO); },
  /** Pantalla de inicio según el rol. */
  inicio() {
    const u = this.usuario();
    if (!u) return '/entrar';
    if (u.rol === 'admin') return '/admin';
    if (u.rol === 'seguimiento') return '/seguimiento';
    return '/inicio';
  }
};
