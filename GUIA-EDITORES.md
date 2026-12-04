# Guía para editores de la web de Directo Producciones

> Guía para usuarios no técnicos: [docs-cliente/guia-usuarios-panel.md](docs-cliente/guia-usuarios-panel.md)

Esta guía es para el equipo que va a poner entradas en el blog y cambiar textos y fotos de la web desde el panel. No hace falta saber programar.

**Estado a la fecha de esta guía.** El panel está probado en un entorno de ensayo con usuarios de prueba. El panel de producción todavía no tiene usuarios reales ni contenido publicado (`OPERACION-EMDASH.md`, «Producción: arranque del panel»). Cuando algo de esta guía dependa de ese lanzamiento, lo señalo. Lo que no he podido comprobar en el código va marcado **(por confirmar)**. Los nombres exactos de algunos botones los pone el propio panel (EmDash 1.1.0) y alguno sale en inglés: **(por confirmar con capturas en producción)**.

## Índice

1. [Cómo se entra al panel](#1-cómo-se-entra-al-panel)
2. [Quién puede hacer qué (roles)](#2-quién-puede-hacer-qué-roles)
3. [Publicar una entrada del blog, paso a paso](#3-publicar-una-entrada-del-blog-paso-a-paso)
4. [Despublicar, papelera y restaurar](#4-despublicar-papelera-y-restaurar)
5. [Cambiar los textos de las páginas](#5-cambiar-los-textos-de-las-páginas)
6. [Fotos, vídeos, clientes, logotipos y equipo](#6-fotos-vídeos-clientes-logotipos-y-equipo)
7. [Historial y cómo deshacer un cambio](#7-historial-y-cómo-deshacer-un-cambio)
8. [Por qué el sistema bloquea algunas cosas y qué hacer](#8-por-qué-el-sistema-bloquea-algunas-cosas-y-qué-hacer)
9. [Lo que NO se edita desde el panel](#9-lo-que-no-se-edita-desde-el-panel)
10. [Cuánto tarda en verse un cambio](#10-cuánto-tarda-en-verse-un-cambio)
11. [Lo que no hay que hacer nunca](#11-lo-que-no-hay-que-hacer-nunca)
12. [Para quien mantiene la web: dónde está cada regla](#12-para-quien-mantiene-la-web-dónde-está-cada-regla)

---

## 1. Cómo se entra al panel

La dirección del panel es `https://directoproducciones.com/_emdash/admin/`, **sin `www`**: con `www` el panel no abre (en la prueba del 04-12-2026 daba un 404 porque `www` aún apuntaba a la web vieja). Guárdala en favoritos. Hay dos puertas, una detrás de otra:

1. **Cloudflare Access (la puerta de la empresa).** Es una pantalla de Cloudflare que te pide tu correo. Solo pasan los correos que el administrador haya añadido a la lista. Si no estás en la lista, la pantalla te rechaza y hay que pedirle al administrador que te añada (`OPERACION-EMDASH.md`, «Producción: arranque del panel»). Cómo te llega el código o el enlace de comprobación de Access **(por confirmar)**.
2. **Tu passkey (tu llave personal).** Es el inicio de sesión del propio panel. No hay contraseña: te identificas con el desbloqueo del dispositivo (huella, cara o PIN). **La llave se guarda en el móvil**: es lo más cómodo y lo que se ha comprobado que funciona; un ordenador sin autenticador (por ejemplo, Linux con Chrome o Brave) no puede registrarla por sí solo, y entonces se usa el móvil.

**La primera vez.** El administrador te invita desde «Usuarios» y el panel te envía la invitación por correo (remitente `panel@avisos.directoproducciones.com`, «Directo Producciones · Panel»). Abres el enlace, ya dentro de Access, y registras tu passkey (en el móvil) y, en cuanto puedas, la segunda.

**Si pierdes tu passkey o no puedes usarla:** en la pantalla de inicio de sesión elige **«Iniciar sesión con enlace de correo electrónico»**; te llega un enlace al correo (caduca a los 15 minutos y vale una vez). Tiene que ser el correo con el que se creó tu cuenta y haber pasado antes la pantalla de Cloudflare Access. Si el correo no llega, mira en spam y, si sigue sin llegar, avisa al responsable técnico. *(Pendiente de la primera prueba real tras el despliegue.)*

**Quién puede recibir estos correos.** Solo los usuarios del panel: `jesusdediossanchez@gmail.com`, `info@`, `smaya@`, `fvergara@` y `fdedios@directoproducciones.com`. Para una persona nueva, el responsable técnico tiene que añadir su correo a esa lista con un pull request; mientras no esté, la invitación o el enlace a esa persona fallan.

**Cómo invitar a una persona (lo hace un administrador):**
1. **Access:** pedir al responsable técnico que añada su correo de empresa a la política de Access del panel. Sin esto, la pantalla de Cloudflare la rechaza aunque tenga cuenta.
2. **Correo del panel:** si su correo no es uno de los cinco de arriba, pedir al responsable técnico que lo añada a la lista de destinatarios del correo del panel (pull request). Sin esto, la invitación no se puede enviar.
   **Panel:** «Usuarios» → invitar, con su correo y el rol que le toca (quien vaya a aprobar tiene que ser **Administrador**). La invitación le llega por correo; si falla el envío, el panel muestra el error.
3. **La persona** abre el enlace del correo desde su móvil, pasa Access y registra su passkey; después registra la segunda.
4. **Si debe aprobar (publicar clase B):** hay que **registrarla como aprobador por pull request**. El responsable técnico lee su identificador de usuario y añade `{ "userId": "…", "approver": "Nombre y apellidos" }` a `config/editorial-review.json`; tras el redespliegue, la persona puede aprobar. Ser administrador no basta (ver el apartado 2 y `OPERACION-EMDASH.md`, «Aprobadores: qué falta para registrarlos»).

**Reglas de la passkey:**
- Una passkey solo vale para la dirección donde se registró. Las de la versión de pruebas no sirven en la web real.
- **Registra una segunda llave, es muy recomendable**: en otro dispositivo o en un gestor de contraseñas compatible con passkeys (por ejemplo, Bitwarden). Si pierdes el móvil, entras con la segunda; con una sola llave y sin móvil, la recuperación no está ensayada (ver más abajo).
- Es personal. No se comparte ni se presta (ver el apartado 11).
- Si pierdes todos tus dispositivos, avisa al administrador. La recuperación de emergencia existe en el papel pero **no está ensayada** (`OPERACION-EMDASH.md`, «Recuperación de acceso al panel»).

## 2. Quién puede hacer qué (roles)

El administrador asigna un rol a cada persona. Hay cinco papeles; cuatro son roles del panel y el quinto, «aprobador», es una marca añadida a un administrador.

| Papel | Qué puede hacer | Qué NO puede |
|---|---|---|
| **Colaborador** | Escribir borradores de entradas del blog. | Publicar. Editar páginas. |
| **Autor** | Crear y editar sus propias entradas. Puede retirar las suyas **(por confirmar)**. | Editar las de otros. Tocar las páginas. En producción, tampoco publica entradas del blog: las aprueba un aprobador. |
| **Editor** | Editar y publicar los textos de las páginas que no llevan afirmaciones. Gestionar fotos, vídeos, clientes, logotipos y equipo. Enviar entradas a la papelera y restaurarlas. Crear etiquetas. | Publicar textos con cifras, años o superlativos. Publicar textos legales. Crear categorías. Borrar para siempre. Cambiar usuarios o ajustes. |
| **Administrador** | Todo lo del editor. Crear categorías. Invitar usuarios. Borrar para siempre desde la papelera (**no lo hagas**, apartado 11). | Cambiar la estructura de la web: eso se hace en el código (apartado 9). |
| **Aprobador** | Es un administrador que figura en la lista oficial de aprobadores. **Es el único que puede publicar** entradas reales del blog, textos legales y textos con afirmaciones (cifras, años, superlativos). Queda registrado quién aprobó qué. | Aprobar sin estar en la lista: ser administrador no basta. |

**Importante.** Solo puede publicar clase B quien figura en la lista de aprobadores (`config/editorial-review.json`). A 04-12-2026 figura **una** persona, el primer administrador (Jesús De Dios Sánchez); ningún otro administrador, ni el resto del equipo, puede publicar entradas reales del blog en producción hasta que se registre. Quienes publican y aprueban, según el cliente: **info@directoproducciones.com** y cada persona con su correo de empresa (**smaya@**, **fvergara@** y **fdedios@directoproducciones.com**). Todavía **no están dados de alta**: el registro necesita el identificador de usuario que EmDash asigna al crear cada cuenta, y esa cuenta solo existe tras invitar a la persona desde «Usuarios» (ver el apartado 1, «Cómo invitar a una persona»). Cómo se completa: `OPERACION-EMDASH.md`, «Aprobadores: qué falta para registrarlos».

Las funciones exactas de colaborador y autor las decide el panel (EmDash), no nuestro código. Lo que sí hace nuestro código es exigir, para publicar una entrada, el rol de autor o superior (`src/lib/editorial-policy.ts:145`) y la aprobación de un aprobador (apartado 3).

## 3. Publicar una entrada del blog, paso a paso

1. Entra al panel y abre **Contenido → Entradas** (`posts`).
2. Crea una entrada nueva.
3. **Título y entradilla.** La entradilla también sirve de descripción para Google; mantenla breve (hasta unos 155 caracteres **(por confirmar en el panel)**).
4. **Identificador de la URL (slug).** Solo minúsculas, números y guiones; sin tildes ni espacios. Ejemplo: `streaming-de-eventos`. **Una vez publicada, la URL no se puede cambiar**, porque se romperían los enlaces que ya existen.
5. **Texto.** Usa títulos de sección (nivel 2), subapartados (nivel 3), listas y citas. Puedes poner enlaces a otras páginas de la web, a otra entrada publicada o a una categoría. Si el enlace apunta a algo que no existe, el sistema lo bloquea («Enlace interno roto»).
   - **No pongas fotos dentro del texto.** Solo se admite la imagen destacada. Un bloque de imagen o vídeo en el cuerpo bloquea la publicación.
   - Evita cifras, porcentajes, años y frases como «el mejor» o «líder». Si son necesarios, hará falta un aprobador (apartado 8).
6. **Imagen destacada: SUBIDA, no por URL.**
   - En el selector de imagen usa la pestaña **«Subir»** y elige un archivo de tu ordenador.
   - **No uses «From URL»** (pegar una dirección de internet). Se rechaza al publicar, porque la web la dejaría rota.
   - Formatos: JPEG, PNG, WebP o AVIF, hasta **10 MB**. Los SVG no se admiten.
   - Sube solo fotos que tengas derecho a usar.
7. **Texto alternativo (alt).** Es obligatorio con la imagen destacada. Describe la foto en una frase, como se la describirías a alguien que no la ve. Si falta, el sistema responde: «La imagen destacada necesita texto alternativo.»
8. **Categoría y etiquetas.**
   - La **categoría** es la sección amplia («Producción audiovisual» o «Comunicación y marketing»). Las categorías las crea solo un administrador.
   - Las **etiquetas** son el tema concreto (por ejemplo, «streaming»). Un editor puede crear etiquetas nuevas.
9. **Guarda como borrador.** La entrada no es visible en la web hasta que se publique.
10. **Pide la aprobación.** Pasa la entrada a un **aprobador**. En producción todas las entradas reales las publica un aprobador. Se lo dices por el canal que use el equipo **(por confirmar)**: el panel no avisa solo.
11. **El aprobador pulsa «Publicar».** Si el sistema la bloquea, el mensaje dice el motivo (apartado 8). Corrige y vuelve a intentarlo.
12. **Comprueba el resultado** en `/blog/` y en la propia entrada, teniendo en cuenta la espera del apartado 10.

Cosas que **no** se pueden hacer: programar una publicación para otro día (el sistema responde «Publicación programada fuera del alcance aprobado.»). Duplicar una entrada sí se puede, pero solo en el blog.

## 4. Despublicar, papelera y restaurar

- **Despublicar (retirar).** La entrada deja de verse en la web (sale un 404) pero sigue en el panel como borrador. Puedes corregirla y volver a publicarla. Es lo habitual cuando algo debe quitarse con rapidez.
- **Enviar a la papelera.** La entrada también desaparece de la web. Es un borrado «suave»: se puede recuperar.
- **Restaurar desde la papelera.** La entrada vuelve **en borrador, no publicada**. Hay que revisarla y publicarla otra vez para que se vea (comprobado en `scripts/cms-e2e.mjs:319-329`).
- **Borrar para siempre** (solo administrador, solo desde la papelera): **no se puede deshacer desde el panel**. Los archivos subidos tampoco se recuperan. No lo uses (apartado 11).
- Una foto **que se está usando** en alguna página no se puede borrar de la biblioteca: el sistema responde «El medio está en uso en N lugar(es) del contenido; quítalo de las páginas antes de borrarlo.»

## 5. Cambiar los textos de las páginas

Cada página tiene su ficha en **Contenido** (Inicio, Quiénes somos, Producción, **Producción · títulos y rótulos**, Comunicación y marketing, Servicios, Clientes, Contacto, Portfolio, Preguntas frecuentes, Portada del blog, Error 404, Bloques compartidos, Cabecera y pie, y los cuatro textos legales). Cada texto visible de la web tiene su propio campo; lo único que no está en una ficha figura en el apartado 9.

**Producción tiene dos fichas** porque la base de datos limita cada tabla a 100 columnas y una sola no cabía: «Producción» lleva los textos principales y las fotos; «Producción · títulos y rótulos» lleva los botones, el índice, las etiquetas y títulos de sección, los nombres de paso y el pie de la composición. Las dos hay que publicarlas; la web las lee juntas.

Casos que conviene conocer:
- **Frases con enlaces (Inicio, «Trabajamos en producción audiovisual, comunicación y marketing»).** Se editan por trozos: el comienzo y el texto de cada enlace. A dónde lleva cada enlace no se cambia desde el panel.
- **Títulos de dos líneas** (por ejemplo, «Vídeos corporativos / y programas de televisión.»): un campo por línea.
- **Formulario de contacto.** Se editan el título, los rótulos, el botón, el aviso de consentimiento (por trozos, el correo del destinatario lo pone la web desde el dato aprobado) y el texto de cada opción del servicio. Lo que **se envía** en el correo con cada opción («Producción audiovisual», «Comunicación y marketing», «Otro proyecto») no cambia aunque cambies lo que se lee.
- **Pie, menú y primer enlace de cada página («Saltar al contenido»).** En «Cabecera y pie». El nombre de la empresa del pie sirve también para el menú móvil.
- **Blog.** En «Portada del blog» están los textos de la portada y los estados vacíos (sin entradas y categoría sin entradas).
- **Portada de Portfolio.** El vídeo se elige o se sube en la ficha de Portfolio, igual que el de Inicio (ver apartado 6).
- **Preguntas frecuentes.** Cada pregunta, respuesta, título de grupo y texto de enlace se edita; el número de grupos y de preguntas no (apartado 9).

1. Abre **Contenido** y elige la página.
2. Cambia el campo que necesites.
3. **Guarda como borrador.** La web no cambia todavía.
4. Pulsa **«Publicar».** Si el texto no lleva afirmaciones, lo publica un editor. Si se bloquea, el mensaje dice el motivo.

Reglas útiles:
- **Las páginas no se retiran, no se duplican, no se borran.** Cada una tiene una sola ficha. Para cambiar algo se edita y se publica. Si lo intentas: «Las páginas del sitio no se retiran: edita su contenido y publica.»
- **No dejes ningún campo de texto vacío.** Con un campo vacío la página dejaría de funcionar y el sistema no deja publicar: «Campos obligatorios vacíos (la página dejaría de funcionar): …».
- **Teléfono, correo y datos de la empresa no se escriben a mano.** Se escriben como `{{fact:contact.email}}` y la web los sustituye por el dato aprobado. Si tecleas el dato directamente, el sistema responde: «Usa {{fact:…}} en lugar de teclear el dato.» Para cambiar el dato en sí, ver el apartado 8.
- El título y la descripción para Google (ficha SEO) también se editan en la ficha de cada página.

## 6. Fotos, vídeos, clientes, logotipos y equipo

### Fotos de las páginas

En cada página, las fotos tienen su sección. Para cambiar una:
1. Elige otra **foto del sitio** (lista cerrada de fotos ya autorizadas) **o** sube una propia en el campo de imagen. Si subes una, tiene prioridad sobre la del sitio.
2. Escribe un **texto alternativo nuevo** que la describa. Es obligatorio al cambiar la foto y no puede ser igual al anterior. (Si la foto es solo decorativa, marca «Decorativa».)
3. En **«Derechos de los archivos subidos»**, escribe quién autoriza la foto y cuándo.
4. Guarda y publica.

Límites: JPEG, PNG, WebP o AVIF, hasta 10 MB. Se comprueba el contenido real del archivo, no solo su extensión: un archivo disfrazado se rechaza. No se admiten SVG, PDF, ni direcciones de internet, ni rutas escritas a mano.

### Vídeos de proyectos y portadas

- **Portada de Inicio, portada de Portfolio y banda de clientes:** admiten un MP4 propio (escritorio y, opcional, móvil) o, si lo dejas vacío, la pieza que ya trae la web.
- **Proyectos (Portfolio):** cada proyecto admite **un MP4 de la biblioteca de medios** (subido por ti) **o una pieza ya incorporada a la web** (lista cerrada).
- **Formato.** MP4 con vídeo **H.264** y la casilla **«Web optimizado»** (se llama así en HandBrake, formato MP4, códec H.264 x264). Se rechazan, con mensaje en español: HEVC/H.265, AV1, VP9, MOV, WebM/MKV, MP4 sin «Web optimizado» y archivos que no son vídeo.
- **Tamaño máximo: 40 MB.** Recomendado: **portada hasta 8 MB** y **trabajos hasta 3 MB**. No hay conversión automática: hay que exportarlo bien desde el programa de edición.
- **Se sube desde el selector de medios del panel.** No se puede por formulario.
- **Póster obligatorio.** Si un proyecto lleva vídeo propio, necesita su **imagen de espera (póster)**: «Proyecto: un vídeo propio necesita su imagen de espera (póster).» Sin póster no se publica.
- Sin ningún vídeo (ni propio ni de la web) tampoco se publica: «Proyecto: falta el vídeo (sube un MP4 o elige una pieza del sitio).»
- Los vídeos subidos exigen también los **derechos** (quién autoriza y cuándo).
- El enlace del título de un proyecto debe ser una ruta interna existente de la web (por ejemplo, `/blog/`), o quedar vacío.
- Se recomienda no pasar de unos 12 proyectos visibles en Portfolio: es un aviso, no un bloqueo.

### Clientes, logotipos y banda de logotipos

Se editan en **Clientes** y **Banda de clientes (Inicio)**: nombre, logotipo (de la biblioteca o subido), orden y «Mostrar en la web». Cada ficha pide marcar **«Derechos de uso confirmados»** y escribir la **evidencia** (quién autoriza y cuándo); sin eso no se publica: «Falta la confirmación de derechos y su evidencia.»

### Equipo

En **Equipo** se edita cada persona: nombre, cargo, presentación breve, retrato con texto alternativo, orden y visibilidad en Inicio y en Quiénes somos.
- Si hay retrato, el estado de la foto es «con_foto»; si no lo hay, «pendiente» (no se publica un retrato vacío).
- **Pide permiso a la persona antes de poner o cambiar su foto.**
- El correo que se ve bajo cada perfil sale del dato aprobado de la ficha. Si escribes otro distinto, lo tiene que aprobar un aprobador.

### Normas comunes a todas las fichas

- La ficha **no se puede retirar, ni enviar a la papelera, ni ocultar si es la última visible** de su lista: Portfolio, Clientes, la banda y el Equipo nunca pueden quedarse vacíos. Mensaje: «… no puede quedarse sin fichas visibles: la página se quedaría vacía o caería. Edita la ficha en lugar de retirarla.»
- Para **quitar a alguien o algo de la web**: abre su ficha, desmarca **«Mostrar en la web»** y publica.
- El identificador interno de cada ficha es fijo; no se cambia.
- Cada ficha publicada hay que publicarla una a una. Antes del lanzamiento deben estar todas publicadas **(por confirmar el procedimiento con el responsable técnico)**.

## 7. Historial y cómo deshacer un cambio

Cada vez que guardas, el panel conserva una versión. Para volver atrás:

1. Abre la ficha (página, entrada, cliente…) y entra en **«Revisiones»**.
2. Elige la versión anterior que quieres y **restáurala**. Esto crea un **borrador** con ese texto; la web no cambia todavía.
3. **Publícalo** para que se vea.

La primera edición de una ficha también se puede deshacer: la versión más antigua, la que **no lleva nombre de autor**, es el texto original. Una entrada que se cargó antes de la última actualización, o por la vía de migración, puede no tenerla: en ese caso el original solo se recupera volviendo a escribirlo **(por confirmar caso a caso)**.

Si algo grave se publica y no sabes deshacerlo, **despublica la entrada** o avisa a quien mantiene la web: hay copias de seguridad de la base y de los medios, pero solo las restaura el responsable técnico y no son para el día a día.

## 8. Por qué el sistema bloquea algunas cosas y qué hacer

El sistema no juzga si algo es verdad: solo detecta ciertos patrones y decide **quién tiene que mirarlo**. Hay dos niveles.

### Nivel 1: lo puede aprobar un aprobador

Si el texto contiene alguno de estos patrones, un editor no puede publicarlo. Lo pasa a un aprobador, que lo lee y lo publica o lo rechaza. Mensaje: «Requiere aprobación de un administrador registrado (…).»

| Patrón | Ejemplos | Por qué |
|---|---|---|
| Porcentajes e importes | «30 %», «500 €» | Son afirmaciones que alguien debe poder demostrar. |
| Cifras con «+» | «+50» | Idem. |
| Cifras de actividad o alcance | «10 años», «200 clientes», «80 eventos» | Idem. |
| Años | «2019», «1998» | Un año es un dato comprobable. |
| Servicios fuera del catálogo | `bonding`, `starlink`, `congresos`, `traducción`, `IMAG` | No son servicios aprobados hoy. |
| **Superlativos** | «líder», «número uno», «el mejor», «único/a», «pionero», «referente», «premiado/a» | Una afirmación de ese tipo debe estar respaldada. |

**Qué hacer:** si la frase es necesaria, escríbela y pide la aprobación. Si no lo es, reescríbela sin la cifra o el superlativo (por ejemplo, «llevamos años haciendo streaming» en lugar de «somos líderes»).

### Cifras que ya están aprobadas

Las cifras y datos de la empresa **que ya tienen aprobación** (contacto, denominación, NIF, domicilio, cifras publicadas) viven en un archivo controlado, `content/facts.yaml`. Se usan escribiendo `{{fact:nombre-del-dato}}`.
- Si usas un dato **sin aprobación válida**: «Hecho sin aprobación válida: …». No se puede publicar, ni siquiera un administrador.
- Si el dato que quieres **no existe** o hay que cambiarlo, hay que pedírselo a quien mantiene la web: se aprueba en un archivo con dos aprobaciones independientes. El panel nunca escribe ahí.

### Nivel 2: bloqueos duros (no los salta nadie)

- **Marcadores y frases prohibidas:** `lorem`, `example.com`, `TODO` o `PENDING` en mayúsculas, teléfonos de relleno, «sin cortes», «100 %», «líderes», «mejor precio» y «garantizamos». Mensaje: «Texto prohibido o marcador provisional: «…». Reescribe esa parte.» Y «Marcador entre corchetes sin sustituir.» (si queda algo como `[nombre]`).
- **Textos legales con aviso de revisión.** Los cuatro textos legales (cookies, privacidad, aviso legal y condiciones) están publicados desde el 04-12-2026; los cambios nuevos de aviso legal y privacidad nacen como **borradores** y solo los publica un aprobador. Mientras un texto conserve un aviso de revisión o «por redactar», no se publican nunca, ni con aprobación: «Texto legal con un aviso de revisión o por redactar (…): sustitúyelo por el texto definitivo.» Cuando el texto definitivo esté revisado por una persona con competencia jurídica, se sustituye y lo publica un aprobador.
- **Derechos (`rights_ok`).** Cada ficha de cliente, logotipo, proyecto y persona del equipo tiene la casilla **«Derechos de uso confirmados»** (en el sistema, `rights_ok`) y un campo de **evidencia**. Sin los dos: «Falta la confirmación de derechos y su evidencia.» Para fotos o vídeos subidos en una página: «Fotos o vídeos subidos sin evidencia de derechos (quién autoriza y cuándo).» **Qué hacer:** averigua quién autorizó el uso, escríbelo con la fecha y marca la casilla. No marques la casilla por salir del paso: quedas como responsable.
- **Fotos o vídeos externos.** «foto no admitida (proveedor externo, tipo de archivo o referencia no válidos)» o «vídeo no admitido … solo MP4»: sube el archivo desde tu ordenador.
- **Rol insuficiente.** «Rol insuficiente: … lo publica un editor o superior.» Pide a alguien con rol superior que lo publique.
- **Mensajes en inglés.** «Insufficient permissions» significa que tu rol no puede hacer eso. «Slug … already exists» significa que ya hay otra con esa URL; cambia la tuya. Los emite el propio panel y no se pueden traducir.

## 9. Lo que NO se edita desde el panel

Aunque seas administrador, esto **no se puede cambiar desde el panel**. Se cambia en el código mediante un cambio revisado (pull request). **Pídeselo a la persona que mantiene la web** **(por confirmar quién es y por qué canal)**. Tarda más, pero evita que un clic estropee la web.

| Qué | Dónde está |
|---|---|
| Estructura de la web, orden de las secciones, diseño, tipografía, iconos | Código |
| Rutas (direcciones) de las páginas | Código |
| Marca y logotipos de la cabecera, imágenes técnicas | Código (`config/media-technical.json`) |
| A dónde lleva cada enlace de las páginas (Producción, Comunicación, Contacto…) | Código |
| Respuestas del formulario de contacto tras enviarlo (enviada, error, límite…) | `src/lib/contact-mail.ts` (las comparten el servidor y el navegador) |
| Textos que cambian solos según el estado del vídeo o del carrusel (Reproducir, Pausar, Reanudar carrusel…) y el contador de entradas del blog | Scripts de la web (`src/scripts/`) |
| Textos de accesibilidad que el lector de pantalla lee pero no se ven (`aria-label`, `alt` de los logotipos, nombres de las secciones) y el texto del vídeo si el navegador no lo reproduce | Código |
| Textos dibujados dentro de las ilustraciones: las de «Comunicación y marketing» (rótulos como «Nota de prensa» o «Medios») y la de Inicio | Código: cada rótulo está colocado a mano dentro del dibujo y un texto de otra longitud lo descuadra; son parte del diseño |
| Páginas de error 410 (contenido retirado) y 500 (la 500 no puede leer el panel: es justo cuando falla) | Código |
| Entradas del blog: «Leer entrada» y «Explorar por etiqueta» de la lista, y los avisos de las plantillas de entrada y de etiqueta | Código |
| Avisos de revisión que solo se ven en local o en la vista previa privada | Código (en producción no se pintan) |
| Teléfono, correo, redes sociales, denominación social, NIF, domicilio y otras cifras aprobadas | `content/facts.yaml` (con aprobación) |
| Menús, widgets, secciones del panel y firmas («bylines») | Solo lectura en el panel |
| **Redirecciones** de las URLs antiguas | `config/url-map.json` (solo lectura en el panel) |
| Esquema del panel: crear colecciones, campos o tipos de contenido | Solo lectura |
| Añadir o quitar una pregunta o un grupo de «Preguntas frecuentes», y a qué página lleva el enlace de cada grupo (el texto de cada pregunta, respuesta, título y enlace sí se edita) | Código: convertirlas en lista exige tocar la política editorial y los ensayos del panel, y una pregunta de más cambia el diseño |
| Añadir o cambiar categorías del blog | Solo un administrador; **no** el editor |
| Cifras de la sección de cifras (2400, 169, 7) | Hechos aprobados en `content/facts.yaml` |
| Testimonios (retirados por decisión del propietario) | No existen |
| Cambiar la URL de una entrada **ya publicada** | No se puede: despublica y crea otra (y avisa si hay que redirigir) |

Tampoco se editan: la configuración de Cloudflare, el correo que recibe el formulario de contacto, los usuarios de Access ni la lista de aprobadores (se cambian con el responsable técnico).

## 10. Cuánto tarda en verse un cambio

- **Tú, con la sesión abierta en el panel:** lo ves al instante.
- **Una persona que visita la web:** **hasta unos 5 minutos y medio** después de publicar. Es normal: la web guarda una copia durante 5 minutos para ir rápida, más hasta 30 segundos de la caché interna.
- Si ves el cambio pero un compañero no, espera unos minutos antes de volver a publicar.
- Si algo urgente no se actualiza (por ejemplo, hay que quitar algo ya), despublica la entrada y, si aun así sigue visible pasados 6 minutos, avisa al responsable técnico: un nuevo despliegue vacía esa copia. No hay botón de purga.
- Las imágenes subidas cargan con su propia cabecera; no hay una espera adicional conocida **(por confirmar)**.

## 11. Lo que no hay que hacer nunca

- **Borrar para siempre** desde la papelera: no se puede deshacer desde el panel y los archivos tampoco se recuperan. Si dudas, deja la entrada en la papelera o en borrador.
- **Compartir tu passkey o tu sesión.** Cada persona tiene la suya. Si alguien no tiene acceso, que lo pida al administrador. Lo que haga alguien con tu acceso, queda a tu nombre.
- **Marcar «Derechos de uso confirmados» sin saber** quién autorizó la foto o el vídeo.
- **Subir fotos de personas sin su permiso.**
- **Pegar una foto por dirección de internet** («From URL») o un archivo SVG.
- **Escribir a mano teléfonos, correos o NIF** en un texto: usa el dato aprobado.
- **Compartir el enlace de invitación** por un canal abierto (redes, grupos). Se entrega en privado.
- **Publicar un texto legal** sin la revisión de una persona con competencia jurídica.
- **Guardar claves o enlaces de acceso** en el repositorio, en documentos compartidos o en el chat.
- **Probar cosas en la web real.** Si necesitas ensayar, pide un entorno de pruebas.

---

## 12. Para quien mantiene la web: dónde está cada regla

Referencias de esta guía al código (rama `main` en 56a027a). Si cambia el código, hay que revisar la guía.

| Tema de la guía | Archivo:línea |
|---|---|
| Roles y su número (colaborador 20, autor 30, editor 40, administrador 50) | `src/lib/editorial-policy.ts:28` |
| Rol necesario para publicar (entradas: autor; páginas: editor) y su mensaje | `src/lib/editorial-policy.ts:145-147` |
| Patrones que exigen aprobador (porcentajes, cifras, años, servicios fuera del catálogo, superlativos) | `src/lib/editorial-policy.ts:61-69` |
| Frases prohibidas, `TODO`/`PENDING`, corchetes | `src/lib/editorial-policy.ts:72-73`, `150-153` |
| Texto legal con aviso de revisión | `src/lib/editorial-policy.ts:154-157` |
| Hecho sin aprobación y dato tecleado a mano | `src/lib/editorial-policy.ts:158-166` |
| Derechos (`rights_ok`) en fichas | `src/lib/editorial-policy.ts:172-175` |
| Fotos, texto alternativo, vídeo, póster, enlace de proyecto, estado de la foto del equipo | `src/lib/editorial-policy.ts:79-135` |
| Imagen destacada subida y con alt | `src/lib/editorial-policy.ts:184-188` |
| Qué exige aprobador (legales, afirmaciones, toda entrada real) y su mensaje | `src/lib/editorial-policy.ts:190-195` |
| Límites de medios: 10 MB imagen, 40 MB vídeo, tipos permitidos | `src/lib/editorial-policy.ts:200`, `207-216` |
| Mensajes de vídeo: H.264, «Web optimizado», faststart | `src/lib/editorial-policy.ts:205`, `229-256` |
| Slug: formato y fijo tras publicar | `src/lib/editorial-policy.ts:279-293` |
| Escrituras bloqueadas en el panel (esquema, menús, redirecciones, taxonomías, duplicar, borrar páginas) | `src/lib/editorial-policy.ts:296-309` |
| Categorías solo para administración; términos en uso | `src/lib/editorial-policy.ts:312-318` |
| Una lista no puede quedarse vacía | `src/lib/editorial-policy.ts:321-324`; mensaje en `src/cms/editorial-plugin.ts:61` |
| Campos obligatorios vacíos, solo la entrada «main», enlace interno roto | `src/cms/editorial-plugin.ts:65-77` |
| Compuerta de publicación y su registro | `src/cms/editorial-plugin.ts:88-101` |
| Las páginas no se retiran | `src/cms/editorial-plugin.ts:114-117` |
| Publicación programada rechazada | `src/cms/editorial-plugin.ts:124` |
| Una sola entrada por página (`main`) | `src/cms/editorial-plugin.ts:128` |
| Papelera de fichas: no deja la lista vacía | `src/cms/editorial-plugin.ts:130-136` |
| Subida de medios (mismas reglas) | `src/cms/editorial-plugin.ts:138-141`; `src/cms/middleware/media.ts:86-91` |
| Respuesta del bloqueo de términos y slugs | `src/cms/write-guard.ts:20-47` |
| Campos editables de cada página y de cada ranura de foto/vídeo | `src/cms/contract.ts:52-322` |
| Campo de derechos de los archivos subidos (`media_rights_source`) | `src/cms/contract.ts:298`, `320` |
| Listas: clientes, banda, proyectos, equipo | `src/cms/contract.ts:376-425` |
| Aviso de unos 12 proyectos visibles | `src/cms/contract.ts:356` |
| Claves del borrador que no se editan en el panel | `src/cms/contract.ts:324-346` |
| Caché de unos 5 min (300 s) para visitas anónimas | `src/lib/html-cache.ts:9-14`, `49` |
| Caché interna de 30 s | `src/lib/site-content.ts:22` |
| Lista de aprobadores (hoy una persona; el resto, por PR) | `config/editorial-review.json` |
| Restaurar de la papelera deja la entrada en borrador | `scripts/cms-e2e.mjs:319-329` |
| Restaurar una revisión | `scripts/cms-e2e.mjs:225-226`; `OPERACION-EMDASH.md` («Guía editorial breve», puntos 3 y 7) |
| Acceso al panel (Access y passkeys) | `OPERACION-EMDASH.md` («Producción: arranque del panel…») |
| Qué NO se edita | `OPERACION-EMDASH.md` («Qué se edita y qué no»); auditoría T10 de `odd/tasks/cierre-lanzamiento.md` |

**Puntos marcados «(por confirmar)» en esta guía:**
1. Funciones exactas de colaborador y autor (las define EmDash, no el repositorio): `OPERACION-EMDASH.md`, «Quién puede qué».
2. Cómo entrega Access el código de comprobación.
3. (Resuelto) Dirección del panel en producción: `https://directoproducciones.com/_emdash/admin/`, sin www.
4. Nombres exactos de los botones del panel (algunos en inglés).
5. Alta de los demás aprobadores (hoy solo hay uno) y por qué canal se les avisa.
6. Quién mantiene la web, a quién se piden los cambios de la tabla del apartado 9 y por qué canal.
7. Longitud máxima de la entradilla en el panel.
8. Revisión base de entradas antiguas (apartado 7).
9. Caché de las imágenes subidas.
10. Procedimiento para publicar todas las fichas de las listas antes del lanzamiento.
