# Guía del panel de la web de Directo Producciones

Para quien va a **escribir entradas del blog y cambiar textos, fotos y vídeos de la web**. No hace falta saber de informática.

Estado a 04-12-2026. Los nombres de botones y menús están sacados del propio panel (versión en español). Donde no he podido confirmar un nombre exacto, lo descrito va marcado con **(comprobar en el panel)**.

> **Ojo con los botones en inglés.** En el panel en español, algunos botones importantes siguen en inglés: **Publish now**, **Publish changes**, **Unpublish**, **Upload files**, **From URL**, **Replace**. Es normal; en esta guía te digo qué significa cada uno. Si tu móvil o tu navegador están en «español (Latinoamérica)», algunas palabras cambian (por ejemplo «Medios» en vez de «Media»).

## Las 6 reglas que más ayudan

1. **Entra siempre por `directoproducciones.com/_emdash/admin/`, sin `www`.** Con `www` sale un error 404.
2. **Guardar no es publicar.** Lo que guardas queda como borrador. Nada sale a la web hasta que se publica.
3. **Toda foto necesita su texto alternativo** (una frase que la describe).
4. **Toda foto o vídeo que subas necesita permiso.** El panel te pedirá quién lo autoriza y cuándo.
5. **Sin cifras, años, «el mejor» ni «líder» en un texto**, salvo que lo publique un aprobador (sección 7).
6. **Las entradas del blog las publica un aprobador.** Tú las escribes y las dejas en borrador (sección 8).

---

## Índice

1. [Entrar por primera vez](#1-entrar-por-primera-vez)
2. [Mapa del panel: qué se cambia dónde](#2-mapa-del-panel-qué-se-cambia-dónde)
3. [Editar un texto que ya existe](#3-editar-un-texto-que-ya-existe)
4. [Crear una entrada del blog](#4-crear-una-entrada-del-blog)
5. [Fotos y vídeos](#5-fotos-y-vídeos)
6. [Cambiar imágenes y contenido de cualquier parte de la web](#6-cambiar-imágenes-y-contenido-de-cualquier-parte-de-la-web)
7. [Por qué el panel no me deja publicar](#7-por-qué-el-panel-no-me-deja-publicar)
8. [Roles y aprobadores](#8-roles-y-aprobadores)
9. [Lo que no se puede tocar desde el panel](#9-lo-que-no-se-puede-tocar-desde-el-panel)
10. [Problemas frecuentes](#10-problemas-frecuentes)
11. [Contacto técnico](#11-contacto-técnico)

---

## 1. Entrar por primera vez

Antes de empezar, tienen que haber hecho dos cosas por ti:

- Un **administrador** te invita desde el panel (sección 8).
- El **técnico** ha autorizado tu correo. Si no, ni la invitación ni los códigos te llegarán.

### Pasos (hazlos desde el móvil)

1. Te llega un correo de **«Directo Producciones · Panel»**. Ábrelo **en el móvil**, no en el ordenador: la llave de acceso se guarda en el móvil.
2. Pulsa el enlace de la invitación. Primero aparece una pantalla de **Cloudflare**: escribe el correo al que llegó la invitación.
3. Cloudflare te manda un **código** a ese correo. Cópialo y pégalo en la pantalla de Cloudflare. *(La redacción exacta de esa pantalla la pone Cloudflare: comprobar en el panel.)*
4. Verás **«¡Te han invitado!»** y el papel con el que entras (rol). Puedes escribir tu nombre en **«Tu nombre (opcional)»**.
5. Pulsa el botón para crear la **llave de acceso**. Puede llamarse «Registrar Passkey» o «Create passkey» **(comprobar en el panel)**. El móvil te pide **huella, cara o PIN**. Confírmalo.
6. Cuando salga **«¡La Passkey se registró correctamente!»**, pulsa el botón final (**Open the dashboard**, «abrir el escritorio»).

La invitación **caduca a los 7 días** y **solo sirve una vez**. Si pone «La invitación ha caducado», pide otra al administrador.

> **¿Qué es la llave de acceso?** Es tu «contraseña» sin contraseña: tu móvil la guarda y la desbloqueas con la huella o la cara. En el panel se llama **Passkey**. Es personal: no se comparte.

### Cómo entras cada día

1. Abre `directoproducciones.com/_emdash/admin/` (guárdala en favoritos, **sin www**).
2. Pasa la pantalla de Cloudflare (código en tu correo; a veces ya te recuerda) **(comprobar en el panel: cada cuánto la pide)**.
3. Pulsa **«Iniciar sesión con Passkey»** y confirma con huella o cara.

### Crea una segunda llave (muy recomendable)

Si pierdes el móvil y solo tienes una llave, tendrás que recuperar el acceso por correo (sección 10). Con una segunda llave, entras sin problema.

1. Arriba a la derecha, pulsa **tu nombre** y elige **«Configuración de seguridad»**.
2. Pulsa **«Agregar una nueva Passkey»** (o «Agregar Passkey»).
3. Elige dónde guardarla: otro móvil, o un gestor de contraseñas como **Bitwarden**.

### Si cambias de móvil

- Con **iPhone** (llavero de iCloud) o **Android** (Gestor de contraseñas de Google), la llave **puede** pasar sola al móvil nuevo si entras con tu misma cuenta de Apple o de Google. Pruébalo.
- Si no pasa: en el móvil nuevo, entra con el enlace por correo (siguiente apartado) y crea una llave nueva en **«Configuración de seguridad»**. Después **quita la antigua** con **«Quitar Passkey»**.
- **Hazlo antes de deshacerte del móvil viejo.**

### Entrar desde el ordenador

El ordenador **no siempre puede crear la llave** (por ejemplo, Linux con Chrome o Brave no puede). Hay dos caminos:

| Camino | Qué haces |
|---|---|
| **A. Enlace por correo** (el más fácil) | 1. Abre el panel y pasa Cloudflare. 2. En la pantalla de entrada, pulsa **«Iniciar sesión con enlace de correo electrónico»**. 3. Escribe tu correo y pulsa **«Enviar enlace mágico»**. 4. Sale **«Revisa tu correo electrónico»**: abre el correo y pulsa el enlace. 5. Pulsa **«Continuar»**. El enlace **caduca a los 15 minutos** y **solo vale una vez**. |
| **B. Segunda llave en Bitwarden** | Con la extensión de Bitwarden en el navegador, crea una llave desde **«Configuración de seguridad»** y elige guardarla en Bitwarden **(comprobar en el panel)**. En un ordenador con Windows Hello o Touch ID también puedes guardarla en el propio ordenador. |

---

## 2. Mapa del panel: qué se cambia dónde

A la izquierda hay un menú. Las carpetas pueden aparecer plegadas: púlsalas para abrirlas.

| Menú | Qué contiene |
|---|---|
| **Escritorio** | Portada del panel. |
| Carpeta **Páginas** | Una ficha por cada página de la web (tabla de abajo). |
| Carpeta **Legal** | Los cuatro textos legales: Cookies, Privacidad, Aviso legal y Condiciones. |
| Carpeta **Contenido** | Las listas: **Equipo**, **Clientes**, **Banda de clientes (Inicio)** y **Proyectos**. |
| **Entradas** | Las entradas del blog. |
| **Media** (o «Medios») | La biblioteca de fotos y vídeos. |
| **Usuarios**, **Ajustes** | Solo los ve un administrador. |

Hay dos entradas llamadas **«Clientes»**: la de la carpeta *Páginas* son los **textos** de la página de clientes; la de la carpeta *Contenido* es la **lista de logotipos**.

### Quiero cambiar… → voy a…

| Quiero cambiar | Voy a |
|---|---|
| Textos, fotos o vídeo de la **portada de la web** | Páginas → **Inicio** |
| La historia, las fotos o los textos de **Quiénes somos** | Páginas → **Quiénes somos** |
| Nombre, cargo, foto u orden de **una persona del equipo** | Contenido → **Equipo** → la persona |
| Textos y fotos de la página **Streaming / Producción** | Páginas → **Producción** y también **Producción · títulos y rótulos** (son 2 fichas) |
| Textos y fotos de **Comunicación y marketing** | Páginas → **Comunicación y marketing** |
| Textos de la página de **Servicios** | Páginas → **Servicios** |
| Textos de la cabecera de la página **Clientes** | Páginas → **Clientes** |
| **Logotipos y nombres de clientes** (página Clientes) | Contenido → **Clientes** |
| **Logotipos de la franja de Inicio** | Contenido → **Banda de clientes (Inicio)** |
| Título y texto de la franja de clientes de Inicio | Páginas → **Bloques compartidos** → «Banda de clientes» |
| **Trabajos del Portfolio** (título, descripción, vídeo, póster) | Contenido → **Proyectos** |
| Portada y vídeo de la página **Portfolio** | Páginas → **Portfolio** |
| Textos y formulario de **Contacto** | Páginas → **Contacto** |
| **Preguntas frecuentes** (el texto de cada una) | Páginas → **Preguntas frecuentes** |
| Portada del **blog** | Páginas → **Portada del blog** |
| **Entradas del blog** | **Entradas** |
| Página de **error 404** | Páginas → **Error 404** |
| Botones y textos de **cierre** («Hablemos de tu proyecto»…) | Páginas → **Bloques compartidos** → «Cierre …» |
| **Pie de página, menú** y botón «Hablemos» | Páginas → **Cabecera y pie** |
| **Aviso legal, privacidad, cookies, condiciones** | Carpeta **Legal** |
| El título y la descripción que sale en **Google** | La ficha de esa página → sección **«SEO»** |
| **Fotos y vídeos** guardados | **Media** |

**Producción tiene dos fichas** porque no cabían todos los textos en una. Las dos se editan y se publican; la web las lee juntas.

---

## 3. Editar un texto que ya existe

### Qué es un borrador

Cada cambio que haces se guarda primero como **borrador**: es una copia de trabajo que **solo ves tú en el panel**. La web que ve la gente **no cambia** hasta que **publicas**.

| Estado | Qué significa |
|---|---|
| **Borrador** | Aún no está en la web. |
| **Publicado** | Está en la web. |
| Publicado con **cambios en borrador** («Draft changes») | La web muestra la versión anterior. Tus cambios esperan a que pulses «Publish changes». |

### Pasos

1. En el menú, abre la carpeta (por ejemplo **Páginas**) y pulsa la ficha (por ejemplo **Inicio**). Verás una sola fila: ábrela.
2. Busca el campo. Los nombres tienen la forma **«Sección · Texto»**, por ejemplo «Portada · Titular, línea 1».
3. Cambia el texto.
4. Pulsa **«Guardar»**. El botón pasa a **«Guardado»**. (El panel también guarda solo a los pocos segundos, pero pulsa «Guardar» antes de salir.)
5. **Mira cómo queda.** No hay vista previa de páginas. En las entradas hay un botón **«Vista previa del borrador»**, pero en esta web lleva a un aviso («Usa el panel editorial para revisar borradores.») **(comprobar en el panel)**. Revisa el texto en el propio editor y, al publicar, comprueba la web.
6. Pulsa **«Publish changes»** («publicar cambios»). Si es un contenido nuevo, el botón se llama **«Publish now»** («publicar ahora»).
7. Sale una ventana: **«Publish changes?»** y debajo «Visitors will see these changes immediately.» (la gente verá los cambios enseguida). Pulsa de nuevo **«Publish changes»** para confirmar, o **«Cancelar»**.
8. Si el panel lo bloquea, el mensaje dice el motivo. Mira la sección 7.

### Si te equivocas

| Quiero… | Qué hago |
|---|---|
| Tirar mis cambios **antes de publicar** | Botón **«Descartar cambios»** y confirmar. Vuelves a la versión publicada. |
| Volver a una versión anterior **ya publicada** | En la ficha, sección **«Revisiones»** → elige la versión → **«Restaurar esta versión»** → **«Restaurar»**. Vuelve como borrador: **publícala** para que se vea. |

### Reglas útiles

- **No dejes ningún campo de texto vacío.** Con un campo vacío la página dejaría de funcionar y el panel no deja publicar.
- **Las páginas no se pueden retirar, duplicar ni borrar.** Se editan y se publican.
- **Teléfono, correo, NIF y domicilio no se escriben a mano.** Los pone la web desde un dato aprobado. Verás marcas como `{{fact:…}}` dentro de algunos textos: **no las borres ni las cambies**.
- Cuando cambias un texto de una ficha con una cifra o un año que ya tenía, el panel puede pedir un aprobador aunque tú no hayas escrito nada nuevo. Ocurre porque revisa **toda la ficha** (sección 7).
- **No se puede programar** una publicación para otro día. Si ves un botón **«Schedule»** o **«Cronograma»**, no lo uses: el panel responde «Publicación programada fuera del alcance aprobado.» Publica el día que toque.

---

## 4. Crear una entrada del blog

Un aprobador tiene que publicarla (sección 8). Tú la dejas **lista en borrador**.

### Antes de escribir (SEO en 4 ideas)

- **Un tema por entrada.** Mejor dos entradas cortas que una mezclada.
- **Título claro** que diga de qué va, con las palabras que buscaría un cliente (por ejemplo «Streaming de eventos en Sevilla»).
- **El primer párrafo tiene que servir por sí solo**: responde la duda principal.
- **Enlaza a los servicios** de la web (Producción, Comunicación y marketing, Contacto).

### Pasos

1. Menú **Entradas** → botón **«Agregar nuevo»**.
2. **«Título»**: claro y sin tildes raras ni mayúsculas de más.
3. **«Extracto»**: resumen de la entrada en una o dos frases, **hasta unos 155 caracteres**. Es lo que sale bajo el título en Google (si dejas vacía la «Meta descripción» de la sección SEO).
4. **«Autor editorial»**: escribe **Directo Producciones** (es la firma que usan las entradas actuales).
5. **Imagen destacada** (campo **«Imagen con derechos aprobados»**): pulsa **«Seleccionar imagen»**.
   - Para subir una nueva: botón **«Upload files»** (subir archivos) o arrastra el archivo. Luego elígela y pulsa **«Seleccionar»**.
   - **No uses la pestaña «From URL»** (pegar una dirección de internet): el panel no deja publicar con ella.
   - Solo fotos que tengas derecho a usar. Formatos y tamaños: sección 5.
6. **«Texto alternativo de la imagen»**: obligatorio si hay imagen. Describe la foto en una frase, como se la contarías a alguien que no la ve. Si falta: «La imagen destacada necesita texto alternativo.»
7. **«Contenido»** (el cuerpo). Escribe y da formato:
   - Para un título de sección: **«Título 2»**; para un subapartado: **«Título 3»**. No uses «Título 1» (el título principal ya es el de arriba).
   - Puedes usar párrafos, listas con viñetas o numeradas, citas, negrita y cursiva.
   - **Enlace:** selecciona el texto → **«Añadir enlace»** → escribe la dirección o búscala → **«Aplicar enlace»**.
   - **No metas fotos, vídeos, tablas, divisores ni bloques de código o HTML dentro del texto**: el panel bloquea la publicación («Medios y embeds en el cuerpo pendientes de revisión de derechos.»). Solo se admite la imagen destacada.
8. **Enlaces internos.** Enlaza a otras páginas de la web y a otras entradas **ya publicadas**:

   | Página | Dirección para el enlace |
   |---|---|
   | Inicio | `/` |
   | Quiénes somos | `/quienes-somos/` |
   | Producción (streaming) | `/streaming/` |
   | Comunicación y marketing | `/comunicacion-marketing/` |
   | Servicios | `/servicios/` |
   | Portfolio | `/portfolio/` |
   | Clientes | `/clientes/` |
   | Contacto | `/contacto/` |
   | Preguntas frecuentes | `/preguntas-frecuentes/` |
   | Otra entrada del blog | `/blog/identificador-de-la-entrada/` |

   Si enlazas a una entrada **que todavía no está publicada**, el panel responde «Enlace interno roto». Publica antes la otra, o quita el enlace.
9. **Categoría y etiquetas** (en el panel de la derecha, bloque **«Taxonomías»**, con **«Categorías»** y **«Etiquetas»**).
   - **Categoría**: la sección amplia («Producción audiovisual» o «Comunicación y marketing»). Solo un administrador puede crear categorías nuevas.
   - **Etiquetas**: el tema concreto (por ejemplo «Streaming»). Si no existe, escribe el nombre y elige **«Crear …»**. Los cambios de categoría y etiquetas se guardan **al instante**, sin esperar a publicar.
10. **Sección «SEO»** (derecha): **«Título SEO»** (hasta unos 60 caracteres) y **«Meta descripción»** (hasta unos 155). Si las dejas vacías, la web usa el título y el extracto.
11. **Identificador de la dirección («Slug»)**: solo minúsculas, números y guiones, sin tildes ni espacios (`streaming-de-eventos`). Está en el panel de la derecha, en un bloque que se llama «URL & language» **(comprobar en el panel)**. **Una vez publicada, no se puede cambiar.**
12. **«Destacar (sale la primera en el blog)»**: márcalo solo si debe abrir la portada del blog. **No marques «Contenido sintético de comprobación local»:** es solo para pruebas del técnico.
13. Pulsa **«Guardar»**. La entrada queda como **Borrador**.
14. **Avisa a un aprobador.** El panel no avisa solo: díselo por el canal que use el equipo.
15. **El aprobador abre la entrada y pulsa «Publish now»** y confirma. Si hay un problema, el panel dice el motivo (sección 7).
16. **Comprueba el resultado** en `directoproducciones.com/blog/` y en la propia entrada (puede tardar hasta unos 5 minutos en verse para otras personas; sección 10).

**Retirar una entrada:** el botón **«Unpublish»** (despublicar) la quita de la web y queda como borrador. Para enviarla a la papelera usa **«Mover a la papelera»**; se puede restaurar (vuelve como borrador). **No uses «Eliminar permanentemente»**: no se deshace.

---

## 5. Fotos y vídeos

### Subir a la biblioteca

Dos maneras:

- **Desde un campo de imagen o de vídeo** (por ejemplo, la imagen destacada de una entrada): pulsas **«Seleccionar imagen»** (o **«Seleccionar archivo»** en los vídeos) y, dentro de la ventana, **«Upload files»** (subir archivos) o arrastras el archivo. La pestaña **«Biblioteca»** muestra lo ya subido.
- **Desde el menú Media** (o «Medios»): botón **«Subir»** o **«Subir archivos»**.

### Texto alternativo (obligatorio)

Es una frase que describe la foto, para quien no la ve (lectores de pantalla) y para Google. Ejemplo: *«Dos cámaras de vídeo sobre trípodes frente a una pista deportiva cubierta»*.

- Cuando cambias una foto de una página, el panel exige un **texto alternativo nuevo** que la describa. No vale el anterior.
- Si la foto es solo decorativa, marca **«Decorativa (sin texto alternativo)»**.
- En el menú **Media** también hay un campo **«Texto alternativo»**; rellénalo, pero **el que cuenta es el del campo de la entrada o de la página**.

### Derechos de imagen (por qué el panel bloquea si falta)

Una foto o un vídeo puede tener dueño. Si lo publicamos sin permiso, el problema es de la empresa. Por eso el panel pide una confirmación **por escrito**:

| Dónde | Qué te pide |
|---|---|
| **Equipo, Clientes, Banda de clientes, Proyectos** | Marcar la casilla **«Derechos de uso confirmados»** y escribir en **«Evidencia de los derechos (quién autoriza y cuándo)»**. Sin las dos cosas no se publica. |
| **Páginas** (fotos o vídeos subidos) | Rellenar **«Fotos y vídeos · Derechos de los archivos subidos (quién autoriza y cuándo)»**. |

- Ejemplo de evidencia válida: *«Autoriza Sergio Maya por correo el 04-12-2026»*.
- **No marques la casilla por salir del paso.** Quedas como responsable.
- **Fotos de personas:** pide permiso a la persona antes de subirla o cambiarla.
- La foto destacada de una entrada **no tiene casilla**, pero la etiqueta del campo dice «con derechos aprobados»: sube solo lo que puedas usar.

### Tamaños y formatos recomendados

| Tipo | Formato | Tamaño máximo | Recomendación |
|---|---|---|---|
| **Foto** | JPEG, PNG, WebP o AVIF | **10 MB** | Fotos horizontales de unos **1200 a 1800 píxeles** de ancho (las actuales de la web miden eso). El panel comprueba el contenido real del archivo: un archivo disfrazado se rechaza. |
| **Retrato del equipo** | JPEG, PNG, WebP o AVIF | 10 MB | Vertical, proporción 4:5 (las actuales son 560 × 700). |
| **Logotipo** | PNG o WebP con fondo transparente | 10 MB | Unos 400–600 píxeles de ancho (los actuales miden eso). |
| **Vídeo** | **MP4 con vídeo H.264** y la casilla **«Web optimizado»** | **40 MB** | **Portada: hasta 8 MB. Trabajos del Portfolio: hasta 3 MB.** |

**No se admiten:** SVG, PDF, direcciones de internet pegadas ni rutas escritas a mano.

**Vídeo, cómo exportarlo bien.** En **HandBrake**: formato **MP4**, códec **H.264 (x264)** y marca **«Web optimizado»**. El panel rechaza, con un mensaje en español, los vídeos HEVC/H.265, AV1, VP9, MOV, WebM/MKV, los MP4 sin «Web optimizado» y los archivos que no son vídeo. No convierte nada solo: hay que exportarlo bien. **Los vídeos grabados con iPhone suelen salir en HEVC**: conviértelos antes con HandBrake. **Los vídeos se suben desde la ventana del selector de medios**, no se pueden subir por otro sitio.

### No borres una foto que se está usando

Si una foto se usa en alguna página, el panel **no te deja borrarla**. Responde: «El medio está en uso en N lugar(es) del contenido; quítalo de las páginas antes de borrarlo.» Si el panel dice que no puede comprobar si se usa, tampoco la borra. Si dudas, **no borres**.

**Cuidado con «Replace» y con «Replace original»** en el detalle de una foto de la biblioteca: sustituyen la foto **en todos los sitios donde se usa** y el panel **no guarda la anterior**. Para cambiar una foto, sube **una nueva** y elígela (sección 6).

---

## 6. Cambiar imágenes y contenido de cualquier parte de la web

### «Foto del sitio» o foto subida: la diferencia

Casi cada foto de una página tiene **cuatro controles juntos**:

| Control | Para qué sirve |
|---|---|
| **«… · Foto del sitio»** | Una **lista cerrada** de fotos que la web ya trae y están autorizadas. Eliges una de la lista. Los nombres de la lista son del tipo «servicios/directos-1» **(comprobar en el panel)**. |
| **«… · Foto de la biblioteca de medios (sustituye a la del sitio)»** | **Tu propia foto subida.** Si hay una subida, **manda siempre sobre la del sitio**. |
| **«… · Texto alternativo»** | La frase que describe la foto. |
| **«… · Decorativa (sin texto alternativo)»** | Para fotos sin significado propio. |

- Para **volver a la foto de siempre**, quita la subida (botón **«Quitar imagen»**) y deja elegida la del sitio.
- En las **páginas**, una foto de la lista del sitio **no necesita permiso nuevo**; una **subida sí** (derechos). En las listas (Equipo, Clientes, Banda de clientes y Proyectos), **toda ficha** pide los derechos para publicarse, tenga la foto que tenga.

### Sustituir una foto existente, paso a paso

Vale para la portada de una página, un retrato del equipo, el póster de un proyecto o el logotipo de un cliente.

1. Abre la ficha donde está la foto (mapa de la sección 2).
2. Busca la foto: el nombre es del tipo «Portada · Foto de portada · …», «Retrato · …» o «Logotipo · …».
3. En **«Foto de la biblioteca de medios (sustituye a la del sitio)»** pulsa **«Seleccionar imagen»**.
4. En la ventana, **«Upload files»** y elige el archivo de tu ordenador o móvil (si ya está subida, búscala en **«Biblioteca»**). Pulsa **«Seleccionar»**.
5. Si ya había una foto subida, el botón se llama **«Replace»** (reemplazar).
6. **Texto alternativo nuevo** (obligatorio). En las páginas y en el retrato del equipo hay un campo «Texto alternativo». En los logotipos de **Clientes** y de la **Banda de clientes** no hay campo: el nombre de la ficha hace de texto alternativo, así que escríbelo bien.
7. **Derechos**:
   - en las **páginas**, rellena «Derechos de los archivos subidos (quién autoriza y cuándo)»;
   - en **Equipo, Clientes, Banda de clientes y Proyectos**, marca **«Derechos de uso confirmados»** y escribe la evidencia.
8. **«Guardar»** y después **«Publish changes»**.
9. Comprueba en la web (hasta unos 5 minutos para el resto de visitas).

**Casos concretos**

| Quiero cambiar | Dónde |
|---|---|
| Foto de portada de **Quiénes somos**, **Producción**, **Comunicación y marketing**, **Contacto** o del **blog** | La ficha de esa página → sección «Portada» |
| **Retrato de una persona** | Contenido → Equipo → persona → «Retrato». Mira que **«Estado de la foto»** esté en **con_foto** (si no hay foto, **pendiente**) |
| **Póster de un proyecto** | Contenido → Proyectos → proyecto → «Imagen de espera del vídeo». Es obligatorio si el proyecto lleva vídeo propio |
| **Logotipo de un cliente** | Contenido → Clientes → cliente → «Logotipo» |
| **Logotipo de la franja de Inicio** | Contenido → Banda de clientes (Inicio) → logotipo. El campo **«Tratamiento del logotipo»** cambia cómo se pinta sobre el fondo oscuro; si se ve mal, pide ayuda al técnico **(comprobar en el panel)** |

### Cambiar el vídeo de portada

Hay vídeos de fondo en la **portada de Inicio**, en la **portada de Portfolio** y en la **franja de clientes** (Páginas → Bloques compartidos → «Banda de clientes»).

1. Abre la ficha (por ejemplo **Inicio**) → sección **«Portada»**.
2. Busca **«Vídeo de portada (escritorio)»**. Tiene dos campos:
   - **«Vídeo del sitio»**: una pieza que la web ya trae (lista cerrada).
   - **«Vídeo MP4 de la biblioteca de medios (sustituye al del sitio)»**: tu vídeo. Pulsa **«Seleccionar archivo»** y sube el MP4.
3. Opcional: **«Vídeo de portada (móvil, opcional: vacío = el de escritorio)»**: una versión pensada para móvil. Si lo dejas vacío, el móvil usa el de escritorio.
4. **Cambia también la «Imagen de espera del vídeo de portada»** (la foto que se ve mientras carga el vídeo) para que no salga el fotograma anterior.
5. Rellena **«Derechos de los archivos subidos»**.
6. **«Guardar»** → **«Publish changes»**.

**Formato y peso:** MP4, H.264, «Web optimizado», **hasta 8 MB** (el máximo del panel es 40 MB). Más pesado = la portada tarda más en cargar. Para quitar tu vídeo y volver al de la web, quita el archivo subido.

### Añadir o quitar fichas en las listas

Las listas **Equipo**, **Clientes**, **Banda de clientes (Inicio)** y **Proyectos** (carpeta **Contenido**) son listas de fichas: **sí se pueden añadir y quitar**.

> **Las Preguntas frecuentes no son una lista.** El texto de cada pregunta y respuesta se edita (Páginas → Preguntas frecuentes), pero **no se pueden añadir ni quitar preguntas ni grupos**. Eso lo hace el técnico.

**Añadir una ficha**

1. Contenido → la lista (por ejemplo **Equipo**) → **«Agregar nuevo»**.
2. Rellena los campos obligatorios:
   - **Equipo:** «Nombre (en Quiénes somos)», «Cargo», «Estado de la foto» y «Orden (menor primero)».
   - **Clientes y Banda de clientes:** «Nombre», logotipo y «Orden».
   - **Proyectos:** «Título», «Contexto», «Descripción», «Orden». Necesitan también **vídeo** (tu MP4 o una pieza del sitio) y, si el vídeo es tuyo, un **póster**. Sin vídeo no se publica: «Proyecto: falta el vídeo (sube un MP4 o elige una pieza del sitio).»
3. Marca **«Mostrar en la web»**.
4. Sube la foto o el logotipo con su texto alternativo y rellena los **derechos** (casilla y evidencia). **Toda ficha de lista pide los derechos para publicarse.**
5. **«Guardar»** → **«Publish now»**.
6. Cada ficha se publica **por separado**.

Dos detalles de **Equipo**: el correo bajo un perfil sale solo para quien tiene un correo aprobado (Curro, Sergio y Fran); en una persona nueva no sale correo salvo que lo apruebe un aprobador. Y el identificador interno de una ficha **no se cambia** una vez creada.

**Quitar una ficha**

- Lo más sencillo: abre la ficha, **desmarca «Mostrar en la web»**, **«Guardar»** y **«Publish changes»**. Sigue en el panel, oculta.
- También puedes usar **«Unpublish»** o **«Mover a la papelera»**.
- **Una lista nunca puede quedarse sin fichas visibles** (Portfolio, Clientes, la banda y el Equipo). El panel dice: «… no puede quedarse sin fichas visibles: la página se quedaría vacía o caería. Edita la ficha en lugar de retirarla.»

**Orden**

- El campo **«Orden (menor primero)»** manda: el número más bajo sale primero. Usa saltos de 10 (10, 20, 30…) para poder colocar una ficha en medio.
- **Equipo** tiene dos órdenes: «Orden (menor primero)» para **Quiénes somos**, y «Orden en Inicio (menor primero)» junto a **«Mostrar en Inicio»** para **Inicio**.
- **Proyectos** tiene «Orden (menor primero)» para **Portfolio**, y «Orden en Inicio» + **«Mostrar en «Trabajos recientes» de Inicio»** para **Inicio**. Se recomiendan **unos 12 proyectos visibles** como máximo (es un aviso, no un bloqueo).

### Textos comunes (pie, botones y rótulos)

Los textos que se repiten en toda la web están en estas fichas:

| Qué texto | Dónde |
|---|---|
| **Pie de página** («Producción audiovisual.», «Comunicación.», «Marketing digital.», «Volver arriba», nombre de la empresa, enlaces a Aviso legal, Privacidad, Cookies, Preguntas frecuentes y Condiciones) | Páginas → **Cabecera y pie** → campos «Pie · …» |
| **Menú** (Inicio, Quiénes somos, Portfolio, Comunicación, Producción, Contacto, Blog) y botón de cabecera **«Hablemos»** | Páginas → **Cabecera y pie** → «Menú · …» y «Cabecera · …» |
| **«Saltar al contenido»** (primer enlace de cada página, lo usan los lectores de pantalla) | Páginas → **Cabecera y pie** |
| **Botones y textos de cierre** («De la idea a la emisión», «¿Qué tienes en mente?», «Hablemos de tu proyecto»…) | Páginas → **Bloques compartidos** → «Cierre general», «Cierre de Comunicación», «Cierre de Producción» y «Cierre de Quiénes somos» |
| **Rótulos del formulario de contacto** (Nombre, Mensaje, botón de envío, opciones) | Páginas → **Contacto** |
| **Títulos de sección y botones** de la página Producción | Páginas → **Producción · títulos y rótulos** |

**Solo cambia el texto que se lee.** A dónde lleva cada botón o enlace no se cambia desde el panel (sección 9).

---

## 7. Por qué el panel no me deja publicar

Al pulsar **«Publish now»** o **«Publish changes»**, el panel revisa el texto. Si algo falla, **no publica** y te dice el motivo. Estos son los mensajes más frecuentes:

| Mensaje del panel | Qué significa | Qué hago |
|---|---|---|
| «Falta la confirmación de derechos y su evidencia.» | Una ficha de Equipo, Clientes, Banda o Proyectos no tiene la casilla «Derechos de uso confirmados» o su evidencia. | Averigua quién autoriza la foto, escríbelo con la fecha y marca la casilla. |
| «Fotos o vídeos subidos sin evidencia de derechos (quién autoriza y cuándo).» | Subiste una foto o un vídeo a una página sin decir quién lo autoriza. | Rellena el campo «Derechos de los archivos subidos». |
| «Requiere aprobación de un administrador registrado (…)» | El texto lleva **afirmaciones** que alguien debe poder demostrar. Entre paréntesis dice cuál: «porcentaje o importe», «cifra de actividad o alcance», «año», «superlativo», «servicio fuera del catálogo aprobado»… | Reescribe sin la cifra o el superlativo, o pide a un **aprobador** que lo publique. |
| «Requiere aprobación de un administrador registrado (entrada real).» | **Toda entrada real del blog** la publica un aprobador. | Pásasela a un aprobador. |
| «Requiere aprobación de un administrador registrado (texto legal).» | Los textos legales solo los publica un aprobador. | Pásalo a un aprobador. |
| «Texto prohibido o marcador provisional: «…». Reescribe esa parte.» | Hay una frase no permitida («sin cortes», «100 %», «líderes», «mejor precio», «garantizamos») o un marcador provisional. | Reescribe esa parte. |
| «Marcador entre corchetes sin sustituir.» | Queda algo como `[nombre]` sin rellenar. | Sustitúyelo por el texto real. |
| «Texto legal con un aviso de revisión o por redactar (…): sustitúyelo por el texto definitivo.» | El texto legal conserva un aviso de revisión. | Pídelo al técnico: necesita el texto definitivo revisado. |
| «Enlace interno roto: …» | Enlazas a una página que no existe o a una entrada **no publicada**. | Publica antes la entrada enlazada, o corrige el enlace. |
| «Campos obligatorios vacíos (la página dejaría de funcionar): …» | Dejaste algún campo de texto vacío. | Rellénalo. El mensaje dice cuáles. |
| «Hecho sin aprobación válida: …» / «Usa {{fact:…}} en lugar de teclear el dato.» | Escribiste a mano un teléfono, un correo o un dato de empresa. | Bórralo y pídele al técnico que lo ponga como dato aprobado. |
| «La imagen destacada debe ser una foto subida…» | La imagen se eligió «From URL» o es un SVG. | Súbela desde tu ordenador (sección 4, paso 5). |
| «La imagen destacada necesita texto alternativo.» | Falta el texto alternativo. | Escríbelo. |
| «… falta el texto alternativo (o márcala como decorativa).» / «has cambiado la foto; escribe un texto alternativo que la describa.» | Cambiaste una foto y el alternativo falta o es el de antes. | Escribe uno nuevo. |
| «Medios y embeds en el cuerpo pendientes de revisión de derechos.» | Hay una foto, un vídeo, una tabla u otro bloque dentro del texto. | Quítalo; solo se admite la imagen destacada. |
| «Slug no válido: solo minúsculas, números y guiones (sin acentos ni espacios).» | El identificador de la entrada tiene tildes, espacios o mayúsculas. | Corrígelo. |
| «Rol insuficiente: … lo publica un editor o superior.» | Tu rol no puede publicar eso. | Pide a alguien con rol superior que lo publique. |
| «Insufficient permissions» (en inglés) | Tu rol no puede hacer esa acción. | Pide ayuda a un administrador. |
| «Slug … already exists» (en inglés) | Ya hay otra entrada con esa dirección. | Cambia el identificador. |

### Afirmaciones: qué detecta el panel

El panel **no juzga si algo es verdad**. Solo detecta patrones y decide **quién tiene que mirarlo**:

| Patrón | Ejemplos |
|---|---|
| Porcentajes e importes | «30 %», «500 €» |
| Cifras con «+» | «+50» |
| Cifras de actividad | «10 años», «200 clientes», «80 eventos» |
| Años | «2019», «1998» |
| Superlativos | «líder», «número uno», «el mejor», «único», «pionero», «referente», «premiado» |
| Servicios que no están en el catálogo aprobado | «bonding», «starlink», «congresos», «traducción», «IMAG» |

**Truco:** escribe «llevamos años haciendo streaming» en vez de «somos líderes con 10 años de experiencia».

---

## 8. Roles y aprobadores

### Quién puede qué

El administrador te asigna un rol al invitarte. Los nombres que verás en el panel:

| Rol en el panel | Qué puede hacer |
|---|---|
| **Contribuyente** (colaborador) | Escribir borradores de entradas. No publica. |
| **Autor** | Crear y editar sus propias entradas. No toca las páginas. No publica entradas del blog. |
| **Editor** | Editar y **publicar textos de páginas y fichas** que no llevan afirmaciones; gestionar fotos, vídeos, equipo, clientes, logotipos y proyectos; mandar entradas a la papelera y restaurarlas; crear etiquetas. **No publica entradas del blog** ni textos legales ni textos con cifras. |
| **Admin** (administrador) | Todo lo del editor; crear categorías; **invitar usuarios**; borrar para siempre desde la papelera (**no lo hagas**). |
| **Admin + aprobador** | Un administrador que figura en la **lista oficial de aprobadores**. **Es el único que puede publicar** entradas reales del blog, textos legales y textos con afirmaciones. Queda registrado quién aprobó qué. |
| **Abonado** | Solo ver. No lo uses. |

> **Ser administrador no basta para aprobar.** Hay que figurar además en la lista de aprobadores, y esa lista la cambia el técnico.

**Estado a 04-12-2026:** hay **una sola persona registrada como aprobador**: el primer administrador de la web. Han dicho que quienes publican serán **info@directoproducciones.com** y cada persona con su correo de empresa (**smaya@**, **fvergara@** y **fdedios@directoproducciones.com**). **Todavía no están dados de alta como aprobadores.** Hasta que lo estén, **escribe las entradas y déjalas en borrador** y pídele al aprobador que las publique.

### Cómo invitar a una persona nueva

Solo lo hace un **administrador**.

1. **Antes, avisa al técnico** y dale el **correo de la persona**. Tiene que hacer **dos cambios técnicos**:
   - autorizar el correo en la **puerta de Cloudflare** (si no, la persona no pasa de esa pantalla);
   - autorizar el correo para **recibir los correos del panel** (invitaciones y enlaces de entrada). **Los correos del panel solo llegan a las direcciones autorizadas:** si la dirección no está, la invitación falla.
2. Cuando el técnico confirme, en el panel: menú **Usuarios** → **«Invitar usuario»**.
3. Escribe el correo en **«Dirección de correo electrónico»**, elige el rol en **«Role»** (si va a aprobar, **Admin**) y pulsa **«Enviar invitación»**.
4. La persona sigue los pasos de la sección 1 (la invitación caduca a los 7 días).
5. Si va a **aprobar**, **avisa al técnico cuando haya entrado**: tiene que **registrarla como aprobador**. Es un **cambio técnico** (no se hace desde el panel y tarda un poco, porque hay que volver a publicar la web).

**Cambiar el rol o desactivar a alguien:** Usuarios → pulsa a la persona → cambia **«Role»** → **«Guardar cambios»**. Para quitarle el acceso, **«Desactivar»**. No puedes cambiar tu propio rol.

**Si alguien pierde el acceso:** en su ficha de Usuarios hay un botón **«Enviar enlace de recuperación»** **(comprobar en el panel)**.

---

## 9. Lo que no se puede tocar desde el panel

Ni siquiera un administrador puede cambiar esto desde el panel. Se pide al técnico:

| Qué | Por qué |
|---|---|
| **Diseño**, colores, tipografía, iconos, estructura y orden de las secciones | Es parte del código de la web. |
| **Menús**: qué páginas hay y su orden; a dónde lleva **cada botón o enlace** | Solo se edita el texto que se lee. |
| **Direcciones (URL)** de las páginas y **redirecciones** de la web antigua | Cambiarlas rompería enlaces y Google. |
| **Datos legales de la empresa** (denominación, NIF, domicilio) y **datos de contacto** (teléfono, correo, redes sociales) | Son datos aprobados con doble verificación. |
| **Cifras** de la sección de cifras | Mismo motivo. |
| **Añadir o quitar preguntas** de Preguntas frecuentes | Cambiaría el diseño. |
| **Categorías del blog** nuevas | Solo un administrador. |
| **Cambiar la dirección de una entrada ya publicada** | Rompería los enlaces que ya existen. Despublica y crea otra. |
| Textos que cambian solos (**Reproducir**, **Pausar**…), textos para lectores de pantalla y los textos **dentro de las ilustraciones** | Están en el código. |
| Páginas de error **410** y **500** | Están en el código. |
| Los **usuarios de Cloudflare**, el **correo que recibe el formulario de contacto** y la **lista de aprobadores** | Los gestiona el técnico. |

**Cómo pedirlo:** escribe al técnico (sección 11) qué quieres cambiar y en qué página. Un cambio del código tarda más que uno del panel, pero evita que un clic estropee la web.

---

## 10. Problemas frecuentes

| Problema | Solución |
|---|---|
| **La página sale con `www` y da error 404** | Escribe la dirección **sin `www`**: `directoproducciones.com/_emdash/admin/`. Guárdala en favoritos. |
| **He perdido el móvil** | 1. Si tienes **segunda llave** (otro móvil o Bitwarden), úsala. 2. Si no, abre el panel desde un ordenador, pasa Cloudflare y usa **«Iniciar sesión con enlace de correo electrónico»**: te llega un enlace al correo. 3. Dentro, crea una llave nueva en **«Configuración de seguridad»** y **quita la perdida** («Quitar Passkey»). 4. Si no puedes entrar por ningún camino, avisa al técnico. |
| **No me llega el código de Cloudflare** | Mira en **correo no deseado**. Comprueba que usas **el mismo correo con el que te invitaron**. Si sigue sin llegar, **el técnico tiene que comprobar que tu correo está autorizado**. |
| **No me llega el enlace por correo del panel** | El panel muestra **siempre** «Revisa tu correo electrónico», llegue o no el correo (no revela qué cuentas existen). Mira en correo no deseado y pide otro (el enlace caduca a los 15 minutos). Si no llega: tu correo no está autorizado; avisa al técnico. |
| **«La invitación ha caducado»** | Dura 7 días. Pide otra al administrador. |
| **No veo mis cambios en la web** | La web guarda una copia durante **unos 5 minutos** para ir rápida. Espera **entre 5 y 6 minutos**. Recarga forzando la caché: **Ctrl + F5** (ordenador) o abre la página en una **ventana privada**. Tú, con la sesión abierta en el panel, lo ves al momento. Si pasados 6 minutos sigue igual, avisa al técnico. |
| **Algo ya publicado hay que quitarlo con urgencia** | **«Unpublish»** (despublicar). Si pasados 6 minutos se sigue viendo, avisa al técnico. |
| **El panel sale en inglés** | Cambia el idioma en la pantalla de entrada (selector **«Idioma»**) **(comprobar en el panel)**. Algunos botones siempre salen en inglés (ver el aviso del principio). |
| **Me equivoqué y publiqué algo mal** | Despublica, o restaura una versión anterior (sección 3). Si es grave y no sabes cómo, avisa al técnico: hay copias de seguridad, pero solo él las restaura. |

**Lo que no debes hacer nunca**

- **Borrar para siempre** desde la papelera: no se deshace y los archivos tampoco se recuperan.
- **Compartir tu llave de acceso** o tu sesión. Lo que haga alguien con tu acceso queda a tu nombre.
- **Marcar «Derechos de uso confirmados»** sin saber quién autorizó la foto.
- **Subir fotos de personas sin su permiso.**
- **Pegar una foto por dirección de internet** («From URL») o subir un SVG.
- **Escribir a mano teléfonos, correos o NIF.**
- **Compartir el enlace de invitación** por un canal abierto (redes, grupos). Se entrega en privado.
- **Probar cosas en la web real.** Si necesitas ensayar, pídelo al técnico.

---

## 11. Contacto técnico

**[técnico: nombre y teléfono]**

Cuando escribas, di:

1. **Qué querías hacer** (por ejemplo, «publicar la entrada X»).
2. **Qué mensaje salió**, tal cual, o una captura de pantalla.
3. **En qué página o ficha estabas.**
