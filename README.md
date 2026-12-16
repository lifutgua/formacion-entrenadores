# LIFUTGUA · Plataforma de formación de entrenadores · Fase 1

Plataforma de la Liga de Fútbol de La Guajira.

Sitio estático para GitHub Pages con backend en Google Apps Script y una hoja de cálculo de Google como base de datos.

**Fase 1 incluye:**
- Inicio de sesión y creación de cuenta. La cuenta pide usuario, contraseña con confirmación, nombre completo, club, municipio, categorías (puedes marcar varias) y la autorización de datos.
- La inducción obligatoria: 4 lecciones con herramienta, quiz y reto.
- El dashboard de cada entrenador.
- El panel de seguimiento.
- La administración de usuarios.

## Cómo probarlo sin backend (modo demo)

Si `API_URL` está vacío en `js/config.js`, el sitio funciona en **modo demo**. En ese modo todo se guarda en el navegador y vienen datos de ejemplo. Cuentas de prueba (contraseña `demo1234`): `admin`, `seguimiento` y `entrenador`.

Los módulos de JavaScript no funcionan si abres `index.html` con doble clic: hay que servir la carpeta. Por ejemplo, desde esta carpeta:

```powershell
python -m http.server 8080
```

Luego abre http://localhost:8080. Para borrar los datos de prueba, en la consola del navegador ejecuta `localStorage.clear()` y recarga.

## Puesta en marcha (una sola vez)

### 1. Backend en Google Apps Script
1. Entra a https://script.google.com con la cuenta de Google del club y crea un **proyecto nuevo**.
2. Crea 6 archivos con los mismos nombres de la carpeta `apps-script/` y pega el contenido de cada uno: `Main.gs`, `Datos.gs`, `Auth.gs`, `Progreso.gs`, `Panel.gs` y `Setup.gs`.
3. Ve a **Configuración del proyecto → Propiedades de la secuencia de comandos** y agrega:
   - `ADMIN_USUARIO`: el usuario del administrador (por ejemplo, `admin`).
   - `ADMIN_CLAVE`: una contraseña temporal de al menos 8 caracteres. Se borra sola al terminar la configuración.
   - Opcional, para dejar también la cuenta de seguimiento lista: `SEGUIMIENTO_USUARIO` (por ejemplo, `seguimiento`) y `SEGUIMIENTO_CLAVE` (también se borra sola). Si la plataforma ya estaba configurada, agrega estas dos y vuelve a ejecutar `configurarPlataforma`: no se pierden datos.
4. En el editor, abre `Setup.gs`, selecciona la función `configurarPlataforma` y pulsa **Ejecutar**. Acepta los permisos que pide Google.
   - La función crea la hoja de cálculo "Plataforma formativa - Datos" en tu Drive, con las hojas Usuarios, Sesiones, Progreso y Eventos.
   - También genera el `PEPPER` (el secreto que protege las contraseñas) y crea la cuenta de administrador (y la de seguimiento, si la configuraste).
   - En el registro de ejecución aparece el enlace a la hoja.
5. **Implementar → Nueva implementación → Tipo: Aplicación web.**
   - Ejecutar como: **Yo**.
   - Quién tiene acceso: **Cualquier persona**.
   - Copia la URL que termina en `/exec`.

### 2. Conectar el sitio
1. Pega esa URL en `js/config.js`, en `API_URL: '...'`.
2. Sube la carpeta a un repositorio de GitHub. Luego ve a **Settings → Pages → Deploy from a branch → main / (root)**.
3. Entra al sitio con el usuario administrador. Cambia la contraseña temporal en **Mi perfil**.
4. En **Usuarios → Crear cuenta**, crea la cuenta de **Seguimiento**.

### Cada vez que cambies un archivo `.gs`
**Implementar → Gestionar implementaciones → editar (lápiz) → Versión: Nueva versión → Implementar.** Así la URL sigue siendo la misma. Si no lo haces, el sitio sigue usando la versión anterior.

## Seguridad y datos
- Las contraseñas no se guardan: se guarda un hash con sal propia de cada usuario y un secreto (`PEPPER`) que vive solo en las propiedades del script.
- Las sesiones duran 7 días. La hoja guarda solo el hash del token.
- Después de 5 intentos fallidos, el usuario queda bloqueado 15 minutos.
- No hay ningún secreto en los archivos del repositorio, así que puede ser público.
- La hoja de cálculo tiene datos personales: compártela solo con quien la administre.
- Para cumplir la Ley 1581 de 2012, si un entrenador pide eliminar sus datos, borra sus filas en las cuatro hojas.

## Mapa de módulos

| Carpeta / archivo | Qué hace |
|---|---|
| `index.html` | Página única: carga los estilos y `js/app.js`, e incluye el pie de página con los derechos de autor |
| `img/` | Escudo de la Liga (`logo-lifutgua.png`, sin fondo) e íconos del navegador |
| `css/base.css` | Colores, tipografía, formularios, botones |
| `css/app.css` | Barra superior, acceso, registro, dashboard del entrenador |
| `css/leccion.css` | Lecciones: momentos, ideas, herramientas, quiz, reto |
| `css/panel.css` | Panel de seguimiento, gráficos, tablas, administración |
| `css/movil.css` | **Ajustes para celular y tableta**: barra de navegación inferior, tablas como tarjetas, diálogos como panel inferior, botones grandes |
| `manifest.webmanifest` | Permite instalar el sitio en el celular como una app ("Agregar a pantalla de inicio") |
| `js/config.js` | **URL del backend**, nombre de la liga, sigla y ruta del escudo |
| `js/app.js` | Registro de rutas y arranque |
| `js/router.js` | Navegación por `#/ruta` |
| `js/api.js` | Llamadas al backend (o al modo demo) |
| `js/api-demo.js` | Backend simulado en el navegador, con datos de ejemplo |
| `js/sesion.js` | Token y datos del usuario en el navegador |
| `js/estado.js` | Avance del usuario y guardado |
| `js/estadisticas.js` | Cálculos del panel de seguimiento (funciones puras) |
| `js/ui.js` | Utilidades: escape de HTML, avisos, fechas, copiar, CSV |
| `js/componentes/` | Encabezado, formularios, quiz, reto, gráficos, ilustraciones |
| `js/vistas/` | Una pantalla por archivo: entrar, registro, inicio, lección, perfil, seguimiento, detalle-usuario, admin |
| `js/herramientas/` | La herramienta interactiva de cada lección (`montar`, `texto`, `listo`). `checklist.js` es genérica: una lista de verificación que se configura desde la lección |
| `contenido/catalogo.js` | Bloques, capítulos y lecciones publicadas |
| `contenido/lecciones/` | Contenido de cada lección (textos, quiz, reto): inducción `I1…I4` y bloque Legal `L1.1…L5.4` (ver la tabla del bloque Legal) y bloque Administrativo `A1.1…A10.3` |
| `apps-script/` | Backend: acciones, autenticación, progreso, panel e instalación |

### Tabla del bloque Legal
Antes de citar una lección del bloque Legal, revisa esta tabla. La versión anterior del bloque (L1.1 a L10.3) está en la etiqueta `bloque-legal-v1`.

| Lección | Tema |
|---|---|
| L1.1 | Quién es quién en el fútbol colombiano |
| L1.2 | Qué tipo de club ser: club de hecho o club legal |
| L2.1 | Fundar el club paso a paso: asamblea de constitución, acta y primeros afiliados |
| L2.2 | El reconocimiento deportivo: requisitos, trámite, vigencia y actualización |
| L2.3 | Personería jurídica, RUT y cuenta bancaria |
| L3.1 | Qué deben decir los estatutos |
| L3.2 | Los órganos del club (asamblea, administración, control, comisión disciplinaria) y la verificación de inhabilidades de los adultos |
| L3.3 | Asambleas, actas y cambio de junta |
| L4.1 | Afiliar el club a la liga |
| L4.2 | Afiliar jugadores al club (incluye la autorización de datos de las familias) |
| L4.3 | Inscribir jugadores en los torneos |
| L5.1 | Qué son los derechos deportivos (y por qué nadie es dueño de un jugador) |
| L5.2 | La transferencia de un jugador aficionado (carta de libertad) |
| L5.3 | Derechos de formación y el expediente de cada jugador |
| L5.4 | Ojeadores, empresarios y ofertas |

### Para agregar una lección (siguientes fases)
1. Copia `contenido/lecciones/I1.js` con el nuevo ID (por ejemplo, `L1.1.js`) y cambia el contenido.
2. Si usa una herramienta nueva, créala en `js/herramientas/` con `montar`, `texto` y `listo` (mira `base.js`). Para una lista de verificación, usa `tipo: 'checklist'` y configúrala en la lección (ejemplo: `L2.2.js`).
3. Regístrala en `contenido/catalogo.js` y marca el bloque como `disponible: true`.

### Dónde buscar un error
- Algo se ve mal en el computador → el `.css` de esa pantalla. Si solo se ve mal en el celular → `css/movil.css`.
- Una pantalla falla → su archivo en `js/vistas/`.
- Un texto de lección está mal → `contenido/lecciones/`.
- Un dato no se guarda o el servidor rechaza algo → `apps-script/` (el mensaje de error dice qué validación falló). Revisa también **Ejecuciones** en el editor de Apps Script.

---

© Desarrollo por Hector Jose Carrillo Britto para la Liga de Fútbol de La Guajira. Todos los derechos reservados. 2027
