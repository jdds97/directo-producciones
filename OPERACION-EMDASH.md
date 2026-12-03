# EmDash y migración editorial

## Qué está configurado

EmDash 1.1.0 sirve el blog de la web Astro. La colección `posts` guarda título, entradilla, cuerpo, autor, estado, fecha, categorías, etiquetas y medios. La portada del blog lleva una foto editable (`page_blog` → Foto de portada); todas las entradas van en la lista: primero las marcadas con `featured` («Destacar») y después el resto por fecha descendente. Categorías y etiquetas nativas enlazan a sus archivos `/blog/categoria/{slug}/` y `/blog/etiqueta/{slug}/`; todas comparten la misma identidad editorial.

Desde el cierre de fotos y equipo (ver «Fotos y equipo editables») EmDash gestiona también las fotos de las páginas, los retratos del equipo y los logotipos, en local y con usuarios sintéticos.

El panel local está en `/_emdash/admin/`. D1 contiene el estado editorial. Los medios subidos van a R2 (binding `MEDIA`): emulado en local y, en preview y producción, buckets con jurisdicción UE (decisión del propietario del 2026-11-05). Se sirven por el Worker en `/_emdash/api/media/file/<clave>`, las mismas URLs que con KV. `MEDIA_KV` queda como vuelta atrás (`DP_MEDIA_STORAGE=kv`) hasta verificar R2 en la preview y se retira después. `wrangler.jsonc` usa por defecto el perfil local y declara `env.preview` y `env.production` con sus D1, buckets R2 y KV (identificadores no secretos). La preview está desplegada en `workers.dev` tras Cloudflare Access; producción no está desplegada. El blog y los textos de las páginas se renderizan con el diseño de Astro. Desde la fase 03 los textos corporativos (no la estructura) se editan en EmDash en local: ver «CMS de la web completa».

El blog tiene una familia visual propia: portada con foto, lista con las destacadas primero, archivo cronológico, etiquetas y categorías visibles, lectura centrada del artículo y estados vacíos cuidados. Reutiliza el logo de Directo y la imagen destacada con su texto alternativo; el estilo no cambia según la etiqueta. La personalización nativa del panel se configura en `astro.config.mjs` con `admin.logo`, `admin.siteName`, `admin.footerLabel` y `admin.favicon`. EmDash 1.1.0 aplica esos campos a la identidad del panel y al favicon; el login conserva su titular genérico y la configuración no ofrece tema, tipografía ni composición personalizados. Los ajustes de logo y favicon de «Ajustes > General» son referencias de medios del sitio y son independientes de la marca fija del panel.

## Crear y editar entradas

1. Inicia el Worker local según la sección «Uso local» del README y abre `/_emdash/admin/` en el puerto configurado.
2. En el primer inicio local, completa el asistente nativo y registra una passkey en el navegador. Este estado es independiente de una cuenta real de producción.
3. Crea o edita una entrada en `posts`. Rellena título, entradilla, cuerpo, autor y fecha; usa categorías para la sección editorial y etiquetas concretas para clasificar el tema.
4. Asigna una imagen destacada **subida** (pestaña «Subir» del selector de medios) con texto alternativo revisado: una URL externa (pestaña «From URL») o un SVG se rechazan al publicar con el mensaje «La imagen destacada debe ser una foto subida a la biblioteca de medios del panel…», porque la CSP las dejaría rotas. Marca `featured` solo en la entrada que deba abrir el blog.
5. Guarda como borrador para revisión. Publica únicamente cuando copy, datos, imagen, permisos y enlaces estén aprobados. La portada, archivos de categoría/etiqueta y artículo público consultan entradas publicadas; las vistas previas de borradores no se sirven de forma anónima.

No actives el registro público. Las cuentas reales deben crearse para personas identificadas y con permisos mínimos. EmDash no tiene correo integrado: la invitación genera un enlace que el administrador entrega por un canal seguro. No guardes claves, passkeys ni tokens en Git.

## Clasificación disponible en la revisión local

La persistencia local aislada `.wrangler/blog-emdash-2026-10-30` contiene dos categorías nativas (`produccion-audiovisual`, `comunicacion-marketing`) y seis etiquetas nativas (`streaming`, `realizacion`, `television`, `grabacion-edicion`, `comunicacion`, `marketing-digital`). Se derivan de las áreas de actividad existentes; no prueban ni aprueban casos, clientes o resultados. Las categorías ordenan secciones amplias y las etiquetas describen temas concretos. La persistencia de revisión no es una base productiva.

Para abrir esa revisión preparada con sus ocho términos, desde este checkout:

```sh
EMDASH_SITE_URL=http://localhost:4402 npm run build
EMDASH_SITE_URL=http://localhost:4402 npm run --ignore-scripts local:worker -- --persist-to .wrangler/blog-emdash-2026-10-30
```

Abre `http://localhost:4402/blog/` y `http://localhost:4402/_emdash/admin/`. Se omite el prearranque porque esta persistencia ya tiene sus migraciones locales aplicadas. El arranque habitual sin `--persist-to` usa `.wrangler/m4-astro-review`, que no recibe automáticamente estos términos. No se han copiado bases ni usuarios entre ambos estados.

La cuenta y la passkey de las pruebas son sintéticas y pertenecen al navegador de comprobación; no son una cuenta editorial del propietario ni credenciales que deban compartirse. Para el alta propia, usa el estado local independiente descrito en README y el asistente nativo.

El ciclo completo por la interfaz nativa también se verificó en la persistencia separada `.wrangler/blog-emdash-full-flow`, con una cuenta/passkey y contenido sintéticos locales. Se creó una categoría (`Producción audiovisual`), una etiqueta (`Streaming`) y una entrada marcada como sintética; se guardó como borrador, se publicó brevemente y se retiró desde EmDash. Mientras estuvo publicada, listado, artículo y archivos de categoría/etiqueta devolvieron 200 y mostraron la entrada. Después de retirarla, una consulta sin cookies devolvió 404 para el artículo y confirmó que el título ya no aparece en el listado ni en los archivos. No queda ninguna publicación sintética activa en esa persistencia.

En `.wrangler/blog-emdash-2026-10-30` se comprobó además la creación de borrador, asignación de los ocho términos nativos, carga/confirmación/lectura de un medio y guardado del texto alternativo; el borrador no se publicó. La comprobación sintética, capturas y evidencias de ambas persistencias locales están en `.private/blog-emdash-2026-10-30/`. No conservar publicaciones sintéticas como contenido editorial.

## Entrada de muestra y estructura editorial (revisión local, 31-10-2026)

La persistencia local `.wrangler/blog-muestra-editorial-2026-10-31` conserva una única entrada sintética publicada solo en localhost («Qué debe incluir una nota de prensa sobre tu evento»), con categoría `comunicacion-marketing`, etiqueta `comunicacion`, imagen de archivo autorizada y texto alternativo. Es contenido educativo de revisión, no un caso, cliente ni resultado de Directo. Se creó, categorizó, editó, retiró y volvió a publicar con la API autenticada de EmDash; una edición de una entrada publicada queda como revisión y solo es visible tras publicarla de nuevo.

Para estructurar entradas: usa `h2` para las secciones (aparecen en el índice lateral y numeradas), `h3` para subapartados, listas con viñetas o numeradas, una cita para ejemplos y enlaces internos (`/comunicacion-marketing/`, `/streaming/`, `/contacto/`). El editor del panel conserva esos bloques. La política editorial local rechaza cifras, años, porcentajes, términos del catálogo no autorizado y el marcador `todo` aunque sea la palabra española; no admite bloques de imagen incrustados en el cuerpo (solo la imagen destacada, con texto alternativo). El acceso al panel de esa persistencia fue una cuenta y passkey sintéticas de un navegador de pruebas ya cerrado: no existe una credencial reutilizable ni un alta del propietario. Las instrucciones para abrirla y para reponer la entrada en un estado nuevo están en `.private/redisenos-secciones-2026-10-31/BLOG-MUESTRA.md`.

## CMS de la web completa (fase 03, solo local)

**Estado:** implementado y probado en un Worker local con persistencia aislada (`.wrangler/fase-03-cms`, usuarios sintéticos). Estado de la fase 03: entonces no había D1 ni R2 de producción. Hoy existen las D1 y los KV de producción y el bucket R2 de producción está declarado en `wrangler.jsonc` (se crea antes de desplegar con él), pero no hay usuarios reales ni despliegue de producción. Informe: `.private/ejecucion-integral-2026-11-01/03-CMS.md`.

### Qué se edita y qué no
- **Se edita en el panel:** cada texto de las 12 páginas corporativas, el menú y el pie (etiquetas), `site_blocks` (bloques comunes), la ficha SEO nativa (título y descripción), 16 clientes, 25 logotipos de la banda, 12 proyectos (póster y vídeo), el equipo (9 fichas), las fotos de composición de 8 colecciones (24 ranuras; con las de las listas, 28 campos de imagen) y el blog. Una colección por página (`page_home`, `page_quienes`, …) con una sola entrada `main`; los campos tienen nombre semántico (`hero_titulo_a`, `stream_eyebrow`…), no `tNNN`.
- **Preguntas frecuentes** (`page_faq`, `/preguntas-frecuentes/`): portada, título y enlace de cada grupo, y cada pregunta y respuesta se editan en el panel; los grupos, el número de preguntas y los destinos de los enlaces son fijos en código (`src/components/m4/PreguntasFrecuentes.astro`), así que añadir o quitar una pregunta exige PR y siembra. La pregunta de WhatsApp solo se muestra mientras `contact.whatsapp_secondary_phone` esté aprobado (como el botón al que remite). El texto sembrado es un borrador para la revisión del propietario, sin aprobar. Se enlaza solo desde el pie.
- **Solo en código/PR:** estructura y orden de secciones, rutas, marca y logotipos de cabecera (`config/media-technical.json` lista cada imagen técnica con su motivo), microcopy fijo (`src/content/microcopy.json`), datos de contacto, redes y hechos (`content/facts.yaml`) y el esquema. El panel deniega (403) también a administradores escribir esquema, colecciones, campos, tipos de bloque, ajustes, menús, áreas de widgets, secciones, firmas (bylines) y redirecciones: el sitio no usa menús, widgets, secciones ni firmas de EmDash, y las redirecciones salen solo de `config/url-map.json` (`src/lib/editorial-policy.ts`, `panelWriteDenied`). Se pueden consultar, no cambiar.
- **Contrato:** `src/cms/contract.ts` es la fuente única. `npm run cms:seed` regenera `seed/seed.json`, `seed/content-drafts.json` y el microcopy; `npm run cms:seed:check` y el guard fallan si hay deriva o una clave heredada queda sin asignar.
- **Datos aprobados:** en un texto se escribe `{{fact:contact.email}}`; la web lo sustituye por el valor de `facts.yaml` si el hecho está aprobado. Teclear el dato a mano, o usar un hecho sin aprobación, bloquea la publicación. El CMS nunca escribe `facts.yaml`.

### Quién puede qué
| Rol | Hace |
|---|---|
| Colaborador (20) | Escribe borradores de entradas del blog; no publica |
| Autor (30) | Crea, edita y retira sus propias entradas; no toca páginas. Fuera de local no publica entradas del blog: toda entrada real es clase B |
| Editor (40) | Edita y publica páginas de **clase A**; envía a la papelera y restaura entradas; gestiona medios; crea etiquetas |
| Administrador (50) | Todo lo anterior; crea categorías; borra definitivamente desde la papelera (irreversible, ver «Guía editorial»); solo un administrador **registrado como aprobador** publica **clase B** |

- **Clase A:** texto sin cifras, porcentajes, años, superlativos, servicios fuera del catálogo ni marcadores; sin imágenes sin alt.
- **Clase B:** contiene alguna afirmación comprobable (cifra de actividad, año, «el mejor»…), un texto legal o **cualquier entrada real del blog, tenga o no afirmaciones** (`src/lib/editorial-policy.ts`, `needsApprover`: solo en local una entrada `synthetic` sin afirmaciones es clase A). En producción, por tanto, ni autores ni editores publican entradas del blog. Decisión pendiente: si las entradas sin afirmaciones pasan a clase A (cambio de código con su prueba) o siguen pasando todas por un aprobador. Exige aprobador registrado (`editorialReview.publishers` en el registro); queda anotado en el registro de decisiones (`plugin:dp-editorial-policy:decision:*`, visible en el panel «Inicio del equipo»).
- **Bloqueos duros para todos:** `lorem`, `example.com`, teléfonos de relleno, `TODO`/`PENDING` en mayúsculas, frases prohibidas, claves de hechos sin aprobar, logotipo sin confirmación de derechos y evidencia.
- Los textos legales se publican como clase B y, mientras tengan marcadores sin sustituir, ni siquiera el administrador puede.
- **Estructura (nadie, ni el administrador; auditoría del 3-11-2026):**
  - Las 17 páginas (incluidas «Cabecera y pie», «Bloques comunes» y las legales) no se retiran, no se envían a la papelera, no se duplican y no se crea una segunda entrada; su identificador es siempre `main`. Para cambiar una página se edita y se publica.
  - No se publica una página con un campo de texto vacío (fuera de local la ruta respondería 500).
  - Equipo, clientes, banda y proyectos: el identificador de cada ficha es fijo (el correo aprobado depende de él) y no se puede retirar, enviar a la papelera ni ocultar la última ficha visible publicada de una lista (Portfolio, Clientes y la banda nunca quedan vacíos).
  - Blog: el slug de una entrada solo admite minúsculas sin tildes, cifras y guiones (`a-z0-9-`) y no se cambia una vez publicada. Los enlaces internos del cuerpo (`/ruta/`, `/blog/slug/`, `/blog/categoria/…/`, `/blog/etiqueta/…/` o el dominio propio) deben apuntar a una página del sitio o a una entrada/término publicado; si no, la publicación se deniega con «Enlace interno roto».
  - Categorías cerradas: solo un administrador crea categorías; el editor puede crear etiquetas nuevas. Nadie cambia el slug ni borra una categoría o etiqueta **en uso** (409); el nombre visible sí se puede cambiar.
  - Implementación: `src/cms/local-gate.ts` (rutas del panel), `src/cms/write-guard.ts` (slugs y términos, tras autenticar), hooks de `src/cms/editorial-plugin.ts` (publicar, retirar, papelera) y reglas puras en `src/lib/editorial-policy.ts` con pruebas en `tests/editorial-policy.test.ts`.
- Solo local: `DP_SYNTHETIC_PUBLISHERS` (ids separados por comas) añade aprobadores sintéticos para pruebas; fuera de `APP_ENV=local` se ignora.

### Guía editorial breve
1. Abre `/_emdash/admin/` y entra en «Contenido». Elige la página y edita el campo; **guarda como borrador**: la web no cambia.
2. Pulsa **Publicar**. Si se bloquea, el mensaje dice el motivo (cifra, hecho sin aprobar, falta alt…). Si es una afirmación comprobable, pásala a un administrador aprobador.
3. Un cambio publicado se ve al momento para quien tiene sesión; hasta unos 5 min y medio para visitantes sin sesión en producción. Si te equivocas, «Revisiones» → restaurar la anterior y publicar.
4. Para datos de contacto o cifras, no los escribas: pide que el hecho se apruebe en `content/facts.yaml` (por PR) y usa su `{{fact:…}}`.
5. Blog: categoría (sección amplia) y etiquetas (tema), imagen destacada con alt. Los autores públicos («bylines») no son usuarios del panel.
6. Fotos: ver la guía de «Fotos y equipo editables». Solo JPEG, PNG, WebP o AVIF de hasta 10 MB (SVG, PDF y >10 MB rechazados). Nunca pongas fotos de personas sin su permiso.

7. **Deshacer la primera edición de una entrada.** La entrada sembrada en borrador nace con una revisión **sin autor** con el texto de la semilla (`cms-seed-remote.ts`; para las publicadas, la crea la propia publicación). Para volver atrás: «Revisiones» de la entrada → la revisión más antigua, la que no lleva autor → restaurar (crea un borrador con ese texto; la web no cambia) → publicar. Comprobado en `cms-e2e.mjs` con `POST /_emdash/api/revisions/{id}/restore`, no reescribiendo el texto a mano. Una entrada en borrador sembrada **antes** de este cambio, o creada con `cms:migrate` o `cms-blog-remote`, puede no tener revisión base: tras la primera edición, el original solo se recupera volviendo a escribirlo; volver a lanzar `cms-seed-remote.ts` crea la base de los borradores sembrados que no tengan ninguna revisión (nunca de los ya editados).
8. **Papelera.** Enviar una entrada a la papelera la retira del sitio. **Restaurarla la devuelve en borrador, no publicada**: hay que revisarla y publicarla de nuevo (la web no vuelve a mostrarla hasta entonces). Solo un administrador la **borra definitivamente**, y solo desde la papelera: es irreversible desde el panel; la única vuelta atrás es D1 Time Travel de la base (ventana limitada) o la copia de `cms:backup -- export`, y los medios de R2 no tienen Time Travel.
9. **Mensajes en inglés.** Los motivos de bloqueo de la política (publicar, retirar, enlaces, medios, taxonomías) están en español y salen de nuestro código. Los pocos que salen en inglés (403 «Insufficient permissions», 409 «Slug '…' already exists…») los emite EmDash 1.1.0 y no se pueden traducir sin bifurcar el núcleo: significan «tu rol no puede» y «ese identificador ya existe».

### Panel
EmDash 1.1.0 no permite un tema propio. Se usan la marca nativa (`admin.logo`, `siteName`, favicon) y una portada propia mediante la API de plugins: página «Inicio del equipo» y widget «Estado del contenido» (Block Kit, solo lectura). No se ha bifurcado el núcleo. La portada es visible para editor/administrador y devuelve 401 sin sesión.

### Sin fallback silencioso
La capa `src/lib/site-content.ts` lee contenido publicado. Si falta una entrada, en `APP_ENV=local` usa el borrador semilla y avisa en el log; en cualquier otro entorno lanza un error (no se sirve el JSON de borrador). **Antes de activar producción hay que sembrar las 79 entradas en borrador (`scripts/cms-seed-remote.ts`, abajo) y publicarlas desde el panel.** La puerta `npm run content:gate` (abajo) comprueba por lectura de la D1 que se hizo.

### Puerta de contenido (`content:gate`)
Lo publicado en la D1 puede romper la web fuera de local: una ruta sin versión publicada o con un campo obligatorio vacío lanza un error (`site-content.ts`), una clave de medio que ya no está en `src/lib/media-registry.ts` da 500 (así fue el de Quiénes somos del 01-12) y un `{{fact:…}}` sin aprobación también. `npm run launch:readiness` solo lee archivos locales y no ve nada de esto. La puerta lo lee **de la D1** (solo `SELECT`, nunca escribe; conexión como `cms-seed-remote`):

```sh
npm run content:gate -- --env <preview|production> --confirm-d1 <database_id de DB en wrangler.jsonc>
npm run content:gate -- --env local --confirm-d1 <id local> --persist-to .wrangler/<copia>   # ensayo
```
Sale con 0 si pasa; con 1 y la lista de problemas si: (a) alguna página, texto legal, bloque compartido o lista obligatoria (equipo, clientes, banda; proyectos puede estar vacío) no tiene entrada publicada; (b) a lo publicado le falta un campo obligatorio del contrato; (c) lo publicado cita una foto, un vídeo o una pieza del portfolio que no existe en el registro; (d) cita un `{{fact:…}}` sin aprobación válida; (e) la captura de uso de medios no está activa (sin ella la guarda de borrado cuenta 0 usos). Con 2: uso incorrecto o D1 sin migraciones. No sustituye a la revisión editorial: no mira que el texto sea cierto ni que las fotos subidas existan en R2.

**Cuándo se ejecuta (siempre con la sesión de wrangler del propietario; es solo lectura):**
1. **Antes de cada despliegue a producción**, también el cerrado: un cambio de código puede citar una clave de medio o un campo nuevo que lo publicado aún no tiene. Hasta que se publiquen las 79 entradas, el despliegue cerrado fallará en (a) y es lo esperado: el resultado se usa para saber qué falta, no como bloqueo del cerrado.
2. **Antes de activar el lanzamiento** (`config/launch.json`), tras publicar todo desde el panel: debe salir 0. Sin eso, una página sin publicar da 500 y el despliegue de activación hace rollback del Worker (la D1 no se revierte).
3. Tras restaurar una copia de la D1, o después de cambiar el registro de medios o el contrato.
`launch:readiness` lo recuerda al final de cada ejecución, pero no lo ejecuta ni se conecta a remoto. Pruebas: `tests/media-registry-refs.test.ts` (toda referencia de la semilla y del contrato existe en el registro; corre en `npm run test:cms` y en CI) y `tests/content-gate.test.ts` (lógica pura; el ensayo con una D1 local nueva, ~3 min, solo con `CONTENT_GATE_E2E=1 APP_ENV=local npx tsx --test tests/content-gate.test.ts`).

### Migración, caché, copia y WordPress
- `npm run cms:migrate -- --persist-to .wrangler/<fase-*>` crea los borradores a partir de la semilla y es idempotente (segunda ejecución: 0 creados). Como `cms-seed-remote` y `cms-blog-remote`, deja a cada borrador sin ninguna revisión su revisión base sin autor con el texto de la fuente (lógica común en `scripts/lib/base-revision.ts`: `ensureBaseRevisions`), para que la primera edición del panel no pierda el original; solo toca borradores sin revisión, sin propietario y sin puntero de borrador. `scripts/cms-provision.sh fase-<x> <puerto>` monta una persistencia nueva con usuarios sintéticos.
- Caché en memoria de 30 s por isolate con invalidación inmediata al publicar/retirar/restaurar. Medido en local: TTFB `/servicios/` ~4 ms en caliente y ~14 ms (máx. 45) tras publicar. No se añade KV; reevaluar con métricas de Cloudflare (`npm run cms:cache-cost`). En producción, otros isolates pueden mostrar el dato anterior hasta 30 s. Además, en producción el HTML de las visitas anónimas (GET sin consulta ni más cookies que las propias de Cloudflare —`__cf_bm`, `cf_clearance`, `_cfuvid`, `__cflb`, `__cfruid`—, fuera de `/_emdash` y `/api`) se guarda 5 min en la Cache API (`src/lib/html-cache.ts`, con la versión del Worker en la clave): sin sesión, un cambio publicado tarda como mucho unos 5 min y medio en verse; con cualquier otra cookie del sitio (sesión del panel o de Access) se ve al momento. No hay purga al publicar; un redespliegue cambia la versión de la clave y sirve de purga urgente. Las imágenes subidas (`/_emdash/api/media/file/*`) llevan `no-store` antes del corte y, después, la cabecera de EmDash (`max-age=0, must-revalidate`).
- `npm run cms:backup -- backup|restore|verify` copia y restaura D1 + R2 + KV **locales** con conteos y hashes. `npm run cms:backup -- export --env preview|production --out <carpeta fuera del repo> [--only d1,inventory,media,kv]` (por defecto `d1,media,kv`; `--only d1,inventory` es lo que usa la copia programada: solo las D1 y `MEDIA-INVENTARIO.json`, la lista de claves, tamaños y hashes de la tabla `media`, sin descargar objetos) copia DB y CONTACT_DB (SQL restaurable en una D1 nueva; el buscador FTS5 lo rehace EmDash), los objetos de medios de R2 `MEDIA` (wrangler no lista R2: las claves salen de la tabla `media` de la D1, así que otras claves, como `backups/`, no se copian; cada objeto con su Content-Type y comprobado frente al tamaño y al hash que guarda EmDash; se restauran con `wrangler r2 object put`) y, mientras siga declarado, todas las claves de MEDIA_KV (formato `wrangler kv bulk put`), con `manifest.json` (sha256), `MEDIA.json` y `RESTAURAR.txt`. Solo lee de Cloudflare y lo ejecuta el propietario con su sesión de wrangler. Mientras dura cada `d1 export --remote` la base **no atiende consultas**: la copia de producción, en una franja de poco tráfico. Las sesiones, retos y enlaces de acceso y los contadores de frecuencia se copian solo como esquema; aun así la carpeta entera (creada 0700, archivos 0600) es material sensible —usuarios, credenciales y tokens del CMS, datos personales de CONTACT_DB— y se guarda cifrada. Probado **solo en local** (`--env local`: exportar y restaurar en una persistencia aislada da tablas, índices, disparadores, filas y valores KV idénticos; la parte de R2, el 2026-11-05: descarga, comprobación de hash y restauración de un objeto con bytes idénticos); contra la preview, el 19-11-2026: `export --env preview` (2 D1, 43 objetos de R2 sin diferencias con la tabla `media`, 36 claves de MEDIA_KV, sha256 correctos) y restauración de las dos D1 en bases desechables con jurisdicción UE, con las mismas filas tabla a tabla salvo sesiones y contadores de frecuencia, que solo llevan esquema. Las bases desechables se borraron después. R2 y KV no se restauraron en recursos nuevos, y contra producción **no se ha ejecutado**. Para volver atrás en la misma base, D1 Time Travel. R2 no tiene versionado ni Time Travel: la vuelta atrás de los medios es esta copia (y, hasta retirarlo, el KV anterior). La vuelta a KV solo es limpia antes de subir nada a R2; después, primero hay que copiar a KV los objetos nuevos (`cms-backup export`) o se pierden.
- Siembra de preview/producción (ensayada contra la preview el 19-11-2026; producción sin tocar): `npx tsx scripts/cms-seed-remote.ts --env <preview|production> --confirm-d1 <database_id de DB en wrangler.jsonc> [--dry-run]`. Crea el esquema y las entradas que falten **en borrador** (`onConflict: skip`, nunca pisa lo editado), da a cada borrador su revisión base sin autor (ver «Guía editorial», punto 7) y marca hecha la autosiembra de EmDash. Antes activa la captura de uso de medios, como haría esa autosiembra (sin ella la guarda de borrado de medios cuenta 0 usos y deja borrar imágenes publicadas); exige que nadie use el panel mientras corre y, si no llega a «active», falla: repetirlo o, como administrador, `POST /_emdash/api/admin/media-usage/activation` con `{"writersDrained": true}` hasta «active». En producción no publica nunca: se publica desde el panel. `--publish` (solo preview; en local, como ensayo) publica únicamente lo que un editor podría publicar sin aprobador y con los campos obligatorios llenos; esas publicaciones no pasan por `content:beforePublish` y **no constan en la auditoría editorial**. Los scripts sin versionar `.wrangler/preview-remote/{seed,reseed}-preview.ts` publican todo y `reseed` pisa el panel: **no usarlos**, y nunca contra producción. Ensayo: `--env local --persist-to .wrangler/<copia>`. `--update-unedited` (solo preview o local) pone al día las entradas existentes que nadie ha tocado en el panel (sin revisión con autor, sin propietario y sin retirar); las demás se saltan y se listan. Con `--publish` publica la versión nueva si la política lo permite; si no, la deja como borrador pendiente sin tocar lo publicado. `--review` (solo preview, con `--publish`) publica además lo que la política retiene únicamente por aprobación de un administrador o por confirmación de derechos, para que el cliente revise la versión actual; **no es una aprobación** y el resto de bloqueos sigue igual. Ejecutar siempre antes con `--dry-run` (con `--update-unedited` lee la D1 sin escribir; sin ella solo imprime el plan). Ensayo de la sincronización: `SEED_SYNC_E2E=1 APP_ENV=local npx tsx --test tests/cms-seed-sync.test.ts`.
- Carga del blog (`content/blog/*.md`): `npm run cms:blog-remote -- --env <local|preview|production> --confirm-d1 <database_id de DB en wrangler.jsonc> [--persist-to .wrangler/<copia> (solo local)] [--dir <carpeta>] [--publish [--review]] [--retirar-antiguas] [--dry-run]` (`scripts/cms-blog-remote.ts`). Cada `.md` lleva frontmatter (`title`, `slug`, `seo_title` ≤60, `excerpt` ≤155 —también meta description—, `category`, `tags`, `featured_image` = clave de `src/lib/media-registry.ts`, `image_alt`) y cuerpo Markdown (marked → Portable Text). Antes de tocar nada (también con `--dry-run`, que no se conecta) valida campos, longitudes, categoría y etiquetas de `seed/seed.json`, imagen y fichero, slugs únicos, enlaces internos, y muestra el veredicto de `evaluatePublish` por entrada. Crea las entradas **en borrador** con `onConflict: skip` (un slug existente, también en la papelera, no se toca), sube la foto destacada (la variante de mayor resolución de `public/`) a R2 con fila en `media` (dedupe por sha256) y escribe la ficha SEO (`_emdash_seo`). `--publish` (solo local o preview) publica las que permite la política y `--review` también las retenidas solo por la aprobación/derechos que confirma el cliente (misma regla que `cms-seed-remote`); solo afecta a las entradas que se crean en esa pasada. `--retirar-antiguas` manda a la papelera (borrado suave del panel, restaurable) las 26 entradas de WordPress de `config/url-map.json` (filas `entrada`); idempotente, no toca medios ni otras entradas. Da también a cada borrador la revisión base sin autor (`scripts/lib/base-revision.ts`, igual que la siembra; la línea «revisión base … creadas» de la salida). Segunda pasada: 0 entradas, 0 medios, 0 revisiones base, 0 a la papelera. Ensayo: `--env local --confirm-d1 00000000-0000-0000-0000-000000000000 --persist-to .wrangler/blog-md-<x> --publish --review --retirar-antiguas` sobre una copia de la base (`cp -a`). Preview: `--env preview --confirm-d1 <id> --publish --review --retirar-antiguas` (antes `--dry-run`). **Producción**: solo `--env production --confirm-d1 <id> --retirar-antiguas` (crea borradores y manda las antiguas a la papelera) y después publicar cada entrada desde el panel con su aprobador; `--publish` no existe allí. Orden en un destino nuevo: migraciones de EmDash, `cms-seed-remote.ts` y este script. Ensayado contra la preview el 19-11-2026 (6 entradas nuevas, 26 antiguas a la papelera); producción no se ha tocado y no debe ejecutarse sin autorización, con Access del panel activo y el panel sin uso mientras corre.
- Vídeos: ver «Vídeo editable» más abajo (MP4 H.264 subido desde el panel; `video_key` queda como pieza del sitio de respaldo).
- WordPress: `src/cms/wp-contract.ts` define el mapeo y las reglas (todo entra como borrador, sin comentarios ni correos de autores, alt obligatorio, redirecciones `/{slug}/ → /blog/{slug}/`). No se ha leído ningún WXR ni se ha importado nada.

### Límites conocidos de EmDash 1.1.0
Sin singleton nativo (se impone por hook: no crear ni borrar la segunda entrada), `repeater` solo admite escalares (clientes, banda, proyectos y equipo son colecciones con una fila por elemento), los bylines no son usuarios, sin tema de panel propio y sin notificación de aprobación integrada (la hace el plugin con un registro de decisiones).

## Fotos y equipo editables (cierre, solo local)

**Estado:** implementado y probado en un Worker local con persistencia aislada y usuarios sintéticos (`scripts/cms-media-e2e.mjs`: 33 pasos; `scripts/cms-e2e.mjs`: 38; `npm run test:cms`: 139 pruebas, 137 sin `SEED_SYNC_E2E=1`). No hay producción, usuarios reales, despliegue ni medios reales. Informe y matriz en `.private/cierre-cms-imagenes-2026-11-01/`.

**Cómo ejecutar los dos e2e (cada uno exige una persistencia recién provisionada; ambos usan un Worker local en el mismo puerto):** `EMDASH_SITE_URL=http://localhost:4440 npm run build`; `EMDASH_SITE_URL=http://localhost:4440 scripts/cms-provision.sh fase-a 4440`; arrancar el Worker según la cabecera de ese script (`local:worker --persist-to .wrangler/fase-a --var "DP_SYNTHETIC_PUBLISHERS:…"`); `node scripts/cms-e2e.mjs --base http://localhost:4440 --persist .wrangler/fase-a`. Para `cms-media-e2e.mjs`, parar el Worker, provisionar otra persistencia (`fase-b`), arrancarlo sobre ella y ejecutar `node scripts/cms-media-e2e.mjs --base http://localhost:4440 --persist .wrangler/fase-b`. Las expectativas (equipo, estado de foto, alt por defecto, proyectos de clase B, quién publica cada ficha) se leen de `src/cms/contract.ts`, `src/cms/list-seeds.ts` y `src/lib/editorial-policy.ts`, y cada paso que cambia estado lo devuelve en un `finally`. Al acabar, borrar las persistencias `.wrangler/fase-*` (son desechables).

### Cómo funciona
- Cada ranura de foto (contrato `images` de `src/cms/contract.ts`) genera cuatro campos: selector de **foto del sitio** (`*_ref`, lista cerrada de `src/lib/media-registry.ts`, 134 imágenes autorizadas con su `srcset`), **foto subida** (`*`, campo `image` nativo), **texto alternativo** (`*_alt`) y **decorativa** (`*_decor`). Cada página añade `media_rights_source` (evidencia de derechos de lo subido).
- Prevalece la foto subida; si no hay, la elegida del sitio; si no, la de siempre. No hay URL libres ni rutas tecleadas. Una sola capa (`src/lib/media.ts` + `src/lib/site-content.ts`) resuelve la imagen y todos los componentes usan `imgAttrs()` (dimensiones, `srcset`, carga, prioridad y foco `object-position`).
- Equipo (`team`, 9 fichas): nombre, nombre en Inicio (opcional), cargo, presentación breve (opcional), estado de foto (`con_foto`/`pendiente`), retrato (subido o del sitio) con alt, mostrar en Inicio, orden en Quiénes somos y en Inicio, **correo público bajo el perfil en Inicio**. Las nueve fichas llevan hoy foto (`con_foto`); «pendiente» queda solo para quien no tenga: no se inventa foto. Nombres: nombre y primer apellido, conservando los compuestos (Francisco de Dios, Antonio de los Reyes); Sergio es «Sergio Maya» en todas las variantes.
- Correos: se leen del hecho aprobado de **la ficha** (`teamEmailFacts` en el contrato, por id `curro`/`sergio-maya`/`fran-vergara`, no por nombre visible): `contact.team_francisco_email`, `contact.team_sergio_email`, `contact.team_fran_email`. Se pintan como `mailto:` solo si el hecho está aprobado. Un correo escrito en el campo de la ficha lo publica únicamente un administrador registrado (clase B) y debe tener formato válido; vaciarlo devuelve el del hecho. No hay correos para el resto.
- Datos legales y redes: denominación, NIF y domicilio salen de `{{fact:entity.*}}` en Aviso legal y Privacidad; las tres redes aprobadas aparecen en pie, menú, Contacto y JSON-LD. La aprobación de estos datos **no** aprueba privacidad, cookies, condiciones ni retención (siguen marcadas como pendientes) y no marca el lanzamiento legal como aprobado.

### Guía editorial (sin credenciales)
1. **Cambiar la foto de portada o de una sección:** `/_emdash/admin/` → Contenido → la página (p. ej. «Quiénes somos») → sección de la foto. Elige otra «foto del sitio» o sube un archivo en el campo de imagen; escribe un **texto alternativo nuevo** que la describa (obligatorio al cambiarla y distinto del anterior), indica en «evidencia de derechos» quién autoriza la foto subida y, si hace falta, fija el **punto de foco** en el selector de la biblioteca. Guarda (borrador: la web no cambia) y **Publica**.
2. **Cambiar un retrato:** Contenido → Equipo → la persona → sube o elige el retrato, alt y derechos; publica la ficha. Cambia en Inicio y en Quiénes somos.
3. **Orden y visibilidad del equipo:** `Orden` (Quiénes somos) y `Orden en Inicio`; «Mostrar en Inicio» y «Mostrar en la web» ocultan o muestran. Publica cada ficha tocada.
4. **Logotipos y pósteres:** Clientes y Banda de logotipos (logotipo) y Proyectos (póster, sin logotipo sobreimpreso desde el 17-11-2026) funcionan igual (foto + derechos + visibilidad + orden).
5. **Revertir:** «Revisiones» de la ficha → restaurar la anterior → publicar. Para quitar a alguien de la web se publica su ficha con «Mostrar en la web» desactivado; retirarla o enviarla a la papelera solo se permite si quedan otras fichas visibles en la lista y, en local, devuelve su valor por defecto. Las páginas no se retiran: se edita la foto o el texto y se publica.
6. **Entradas del blog:** categoría, etiquetas, imagen destacada con alt (sin cambios respecto a la guía anterior).

### Reglas y bloqueos
Se rechaza (422/400): foto sin alt o con el alt sin actualizar, subida sin derechos, proveedor externo, SVG (también con extensión disfrazada), URL como texto, ruta tecleada o foto del sitio fuera de la lista, retrato incoherente con el estado, correo propio sin administrador. Un medio **en uso** no se puede borrar (409, `src/cms/middleware/media.ts`). Colaborador y autor no editan ni publican páginas; el editor no cambia esquema, usuarios ni tokens ni `facts.yaml`. Reemplazar un medio (`PUT /media/{id}/replace`) pasa las mismas comprobaciones de tipo, tamaño y firma que una subida.

### Migración de una persistencia existente
`npm run cms:migrate -- --persist-to .wrangler/<carpeta>` es idempotente (probada sobre una copia de la persistencia de integración: añade 104 campos y 2 colecciones nuevas; la segunda pasada crea 0 y no modifica ninguna fila previa). Vincula los logotipos heredados (`logo_path` exacto → clave autorizada) y sustituye nombres/alt/nota por defecto anteriores **solo si son idénticos** al valor obsoleto; una edición hecha en el CMS no se toca. Las revisiones en borrador con el valor antiguo no se reescriben.

### Límites conocidos (no resueltos)
- El fichero de un medio subido se sirve en `/_emdash/api/media/file/<clave>` de forma pública para quien conozca la clave, aunque no se haya publicado ninguna entrada que lo use (EmDash 1.1.0).
- El foco es una copia guardada en la entrada: cambiarlo en la biblioteca no actualiza las entradas ya publicadas; hay que volver a elegir la foto y publicar.
- Listas (equipo, clientes, banda, proyectos), **solo en local**: una ficha publicada sustituye a su valor por defecto (mismo identificador) y las demás siguen mostrándose con el suyo; retirarla devuelve el valor por defecto y, para ocultar a alguien, se publica su ficha con «Mostrar en la web» desactivado. En preview/producción no hay respaldo de borrador: hay que publicar todas las fichas antes de activar el lanzamiento. Publicar una ficha pide siempre «Derechos de uso confirmados» y su evidencia.
- Vídeos: editables (MP4 propio o pieza del sitio); ver «Vídeo editable». Logos de marca, SEO e imágenes técnicas siguen en código (`config/media-technical.json`).
- Probado también en el panel nativo con un navegador (passkey virtual, administrador y editor sintéticos invitados desde «Usuarios»; ver `.private/cierre-cms-imagenes-2026-11-01/FINAL.md`). Las subidas del panel van por `upload-url` → `PUT` y no pasan por el hook `media:beforeUpload`: `src/cms/middleware/media.ts` aplica allí las mismas reglas (JPEG/PNG/WebP/AVIF, 10 MB, firma real del archivo). La pestaña «From URL» del selector nativo existe, pero una URL externa se rechaza al publicar. Quedan sin crear los usuarios reales y sin entorno de producción. Cuentas previstas (administrador `info@`, tres editores) sin crear ni invitar.

## Vídeo editable (solo local, pendiente de preview)

**Qué se edita.** Portada de Inicio (`hero_video`, `hero_video_movil`), vídeo de fondo de la banda de clientes (`banda_video`, `banda_video_movil`) y cada proyecto (`video`, `video_vertical`, `video_key` como pieza del sitio de respaldo). Cada ranura admite un MP4 de la biblioteca de medios o, vacía, la pieza del sitio; el vídeo subido exige `media_rights_source` (derechos). El póster sigue siendo una imagen aparte y es el LCP de la portada. Guía para el cliente: `.private/entregas/guia-video-cliente.md`.

**Qué se acepta (validado en el Worker al subir, `src/lib/editorial-policy.ts`).** MP4 con vídeo H.264 (`avc1`/`avc3`), índice `moov` antes de `mdat` (faststart), hasta 40 MB (recomendado: portada 8 MB, trabajos 3 MB). Se rechazan con mensaje en español: HEVC/H.265, AV1, VP9, MOV (`qt`), WebM/MKV, MP4 sin faststart, contenido que no es vídeo y extensión/tipo cruzados. No hay transcodificación (decisión del propietario): el cliente debe exportar bien. El vídeo entra solo por el camino del panel (`upload-url` → `PUT` en streaming a R2 → `confirm`); por formulario multipart se rechaza porque se leería entero en memoria (128 MB).

**Cómo se sirve.** EmDash 1.1.0 responde siempre 200 completo en `/_emdash/api/media/file/<clave>`; sin 206 Safari/iOS no reproduce. `src/cms/media-range.ts` (enganchado en `src/cms/middleware/media.ts`) atiende las claves `.mp4` desde el binding `MEDIA` con 200/206/304/416, `Accept-Ranges`, `ETag` y `If-Range`, con la misma URL y bajo la misma compuerta (Access/local-gate). Con `DP_MEDIA_STORAGE=kv` no hay Range (solo vuelta atrás). Cada petición Range es una invocación del Worker.

**Pruebas.** `tests/media-video.test.ts` y `tests/video-ffmpeg.test.ts` (unitarias, MP4 reales de ffmpeg; se omite sin ffmpeg). `scripts/cms-media-e2e.mjs` (Worker local): rechaza sin faststart, HEVC, MOV, WebM, PNG disfrazado, `.mov` y 41 MB; sube un MP4 sintético de 2 s, lo publica en Inicio, comprueba 206/416/304/HEAD/GET completo, borrado bloqueado en uso, vuelta al vídeo del sitio al quitarlo, y los formularios de Inicio y Contacto con el proveedor simulado. `scripts/smoke.mjs` hace `Range: bytes=0-1` sobre el vídeo de la portada (subido: 206/416/304; del sitio: 200 o 206) y comprueba el formulario de Inicio y de Contacto (con `--local` envía además un mensaje sintético al proveedor simulado; nunca en remoto).

**Pendiente.** Los vídeos del sitio (`/assets/m4/coberturas/*.mp4`, Worker Assets) devuelven 200 a `Range` en `local:worker`: confirmar 206 en la preview y probar en Safari/iOS reales. Probar un PUT real de ~40 MB. Campos nuevos en la D1 de preview: por `cms-seed-remote`, no desde el panel.

## Migración desde WordPress

Ensayo local (1-11-2026, usuarios y persistencia sintéticos, nada publicado): del WXR recibido (4-10-2026, fuera del repositorio) se extrajeron SOLO las 26 entradas publicadas (sin comentarios, correos ni autores) y se importaron como **borradores** con la API nativa de EmDash: slug, título, fecha histórica, contenido (shortcodes y maquetadores limpiados), categorías, etiquetas y firma colectiva «Directo Producciones» (no es un usuario). Las categorías de WordPress se asignan a los dos filtros del blog (streaming → «Producción audiovisual»; comunicación, publicidad y redes sociales → «Comunicación y marketing») y se conservan además como etiquetas con las 4 etiquetas originales. La segunda ejecución no crea duplicados ni toca ediciones manuales. El inventario público actual de WordPress (26 entradas) coincide con el WXR. Los ficheros de `wp-content/uploads` devuelven 404 a la descarga simple (43 URLs): no se descargó ninguna imagen, no se sustituyó por fotos ajenas y los bloques de imagen del cuerpo conservan su URL original hasta tener una copia de las subidas; el vídeo de una entrada queda como enlace. Mientras el cuerpo tenga imágenes, la política editorial impide publicar. Las redirecciones deben usar la ruta fechada original (`/AAAA/MM/DD/slug/` → `/blog/slug/`); `wp-contract.ts` ya la usa. El WordPress **no** está migrado a producción ni hay nada publicado.

Cuando se disponga de la exportación autorizada, consérvala fuera del repositorio y trabaja primero sobre un D1/R2 local aislado. Inventaría cantidades y slugs; importa y compara borradores/publicados, fechas, autoría, taxonomías, imágenes y enlaces; corrige duplicados y genera una tabla de redirecciones. Revisa visualmente cada entrada y contrasta el resultado antes de sustituir el contenido actual. El guard local bloquea las rutas de importación/exportación de EmDash; no se debe quitar ese bloqueo hasta revisar la versión de origen, el formato y el flujo de permisos.

El resto de la web no debe importarse como si fueran entradas del blog. Inicio, Quiénes somos, Servicios, Portfolio y Contacto son páginas Astro. Compara su contenido actual con el inventario de páginas de WordPress, traslada lo que falte a las rutas y componentes correspondientes y registra las fuentes y aprobaciones en `content/facts.yaml`. El copy que solo existe en el sitio antiguo no pasa a ser un hecho aprobado automáticamente.

## Producción: arranque del panel y carga de contenido (preparado, sin ejecutar)

**Estado:** preparado en código y probado en local y con los Workers locales de `scripts/env-smoke.mjs`. **Nada de esto se ha ejecutado en remoto**: no hay Worker de producción, administrador, contenido publicado ni copia de producción. Los pasos con datos de cuenta, DNS y fechas están en documentación privada.

- **Autenticación.** La preview usa la autenticación de Cloudflare Access de EmDash. Producción conserva las passkeys de EmDash y añade delante una compuerta de Access en el Worker (`src/config/env-policy.ts`): en `/_emdash` y `/_emdash/*`, asistente y alta incluidos, exige un JWT de Access verificado (firma, emisor, audiencia y vigencia), antes y después del corte. Sin JWT responde 403; sin `ACCESS_TEAM_DOMAIN`/`ACCESS_AUD` en `env.production.vars`, 503. Antes del corte el resto del sitio da 503, salvo los estáticos del panel para quien ya entró por Access (cookie `CF_Authorization`). Las imágenes del blog (`/_emdash/api/media/file/*`) solo son públicas con el sitio activado. `npm run launch:readiness` bloquea si falta la configuración de Access o si la AUD es la de la preview.
- **Aplicaciones de Access de producción (por crear):** una para el panel (`/_emdash` del dominio raíz) con política Allow, y otra más específica para `/_emdash/api/media/file` con política Bypass; sin la segunda, Access cortaría las imágenes del blog tras el corte. La AUD de la primera se copia a `wrangler.jsonc` mediante PR (no es secreto).
- **Orden previsto:**
  1. Despliegue cerrado con el dominio raíz asociado al Worker (todo en 503 salvo el panel). Vía versionada (D-62): PR del propietario con `closedDeploy: true` en `config/launch.json` (sin activar); `deploy.yml` despliega con `launch:readiness -- --closed` y el smoke `--closed` (ver `OPERACION-INFRA.md`). Exige antes la app de Access del panel en `wrangler.jsonc`.
  2. Siembra con `scripts/cms-seed-remote.ts` (ver «Migración, caché, copia y WordPress») tras las migraciones y **antes de que nadie abra el panel**.
  3. Con **solo el propietario** en la política de Access (quien pase Access mientras el asistente esté sin completar puede crear el administrador): `/_emdash/admin/` → asistente → administrador con passkey registrada en el dominio de producción (las de la preview no sirven: la passkey va ligada al host) y una segunda passkey de respaldo en otro dispositivo.
  4. Segundo administrador. Después se añaden a la política de Access los demás correos y se invita con enlace: cada persona necesita estar en la política **y** registrar su passkey.
  5. Aprobadores reales en `config/editorial-review.json` (`publishers`) mediante PR y redespliegue: sin ellos nadie publica clase B (legales, textos con afirmaciones y todas las entradas reales del blog), ni siquiera el administrador.
  6. Publicar desde el panel las 79 entradas (páginas, listas y legales con su texto aprobado) y el blog, una vez cargado (hoy no hay vía: ver «Pendientes»). Las páginas no se ven en producción hasta activar: las comprueba el smoke del despliegue de activación, y una página sin contenido publicado da 500 y provoca el rollback del Worker (la D1 no se revierte).
  7. Primera copia con `cms:backup -- export --env production` (sin tráfico, la indisponibilidad de la exportación no afecta a nadie; es la única que incluye los objetos de medios) y anotar el punto de Time Travel de las dos D1. Antes del lanzamiento, preparar también la copia programada diaria («Copia programada y restauración») y lanzarla una vez a mano.
  8. `npm run content:gate -- --env production --confirm-d1 <id>` debe salir 0 (ver «Puerta de contenido») y, después, activar el lanzamiento (`config/launch.json`).
- **Recuperación de acceso:** sin correo integrado, la recuperación depende de tener dos administradores con dos passkeys cada uno. El procedimiento de emergencia sobre D1 está descrito en «Recuperación de acceso al panel» (sin ensayar).
- **Pendiente de decidir:** mantener Access delante de las passkeys también tras el corte (comportamiento actual: cada editor necesita su correo en la política) o dejarlo solo para el arranque y bloquear el asistente después.

## Recuperación de acceso al panel

**Estado: sin ensayar.** Derivado de leer el esquema y el código de EmDash 1.1.0 (`node_modules/emdash` y `@emdash-cms/auth`), no de una prueba. No describe una recuperación disponible ni implica que producción esté protegida: hoy no hay panel de producción. Antes de fiarse de él, ensayarlo en una persistencia local aislada y después en la preview.

**Cuándo.** Solo si se han perdido las passkeys de **todos** los administradores. Antes, probar a entrar con el segundo administrador (cada uno tiene dos passkeys, ver «Producción: arranque del panel»). EmDash no envía correo, así que no hay enlace de recuperación automático. Esta vía no sustituye a Access: quien ejecuta el procedimiento sigue necesitando estar en la política de Access del panel.

**Tablas de la D1 del CMS (`DB`, no `CONTACT_DB`) que intervienen**

| Tabla | Para qué |
|---|---|
| `users` | Cuentas. Una persona administradora tiene `role = 50`. Hace falta conocer su `id`. |
| `credentials` | Passkeys (`user_id`, clave pública, contador). Se registran desde el panel; borrar filas solo hace falta si se quiere invalidar una passkey perdida o robada. |
| `auth_tokens` | Tokens de un solo uso. Se guarda solo el hash SHA-256 (`hash`, `type`, `user_id`, `expires_at`). El tipo `recovery` o `magic_link` inicia sesión sin passkey y caduca a los 15 min. |
| `auth_challenges` | Retos WebAuthn efímeros. No se tocan. |

**Procedimiento (acciones remotas: solo con autorización del propietario)**

1. Anotar el punto de Time Travel de la D1 del CMS (`npx wrangler d1 time-travel info DB --env production`) y, si es posible, una exportación (`cms:backup -- export`).
2. Localizar la cuenta administradora: `npx wrangler d1 execute DB --env production --remote --command "SELECT id, email, role FROM users WHERE role = 50"`.
3. Generar en local un token y su hash, sin dejarlo en el repo ni en el chat. `hash` es el SHA-256 de los bytes del token, en base64url sin relleno (lo que hace `hashToken` en `@emdash-cms/auth`):

   ```sh
   node -e "const c=require('crypto');const t=c.randomBytes(32);console.log('TOKEN', t.toString('base64url'));console.log('HASH', c.createHash('sha256').update(t).digest('base64url'))"
   ```
4. Insertar el token de recuperación, con caducidad de unos 15 minutos y en formato ISO UTC (así lo escribe y lo compara el código):

   ```sh
   npx wrangler d1 execute DB --env production --remote --command "INSERT INTO auth_tokens (hash, user_id, type, expires_at) VALUES ('<HASH>', '<id del paso 2>', 'recovery', '<ahora + 15 min, p. ej. 2026-12-01T10:15:00.000Z>')"
   ```
5. Con la sesión de Access abierta, visitar `https://directoproducciones.com/_emdash/admin/login/magic-link?token=<TOKEN>` y confirmar. El token se consume al usarse.
6. Ya dentro, registrar **dos** passkeys nuevas en dispositivos distintos desde la cuenta del panel y borrar las antiguas perdidas. Si no se pueden borrar desde el panel, `DELETE FROM credentials WHERE user_id = '<id>' AND id = '<credencial>'`.
7. Comprobar que se puede iniciar sesión solo con la passkey nueva y que no queda ningún token sin consumir: `SELECT type, expires_at FROM auth_tokens`.
8. Anotar el incidente (quién, cuándo, por qué) en el registro privado, sin el token ni el hash.

**Límites y dudas sin resolver**

- No está comprobado que el panel acepte un `recovery` insertado a mano ni que la pantalla `/login/magic-link` esté disponible sin correo configurado: hay que verlo en el ensayo.
- Si ya no existe ninguna fila de `users`, esta vía no sirve; reabrir el asistente de alta (`emdash:setup_complete` en `options`) es más delicado y no se documenta hasta ensayarlo.
- El rpId de las passkeys es el dominio: las de la preview no valen en producción.

## Copia programada y restauración (preparada, sin activar)

**Estado:** preparada en `.github/workflows/backup.yml` y probada solo en local con herramientas simuladas (`tests/backup-workflow.test.ts`). **No se ha ejecutado nada en remoto**: el bucket, la clave y la variable no existen todavía y, sin la clave, el job falla sin subir nada. Lo crea el propietario con los pasos de abajo.

**Qué hace.** Cada día a las 03:17 UTC (y a mano: Actions → Backup → Run workflow), en el entorno de GitHub `production`, y solo si `vars.LAUNCH_ACTIVATED == 'true'` o es manual:

1. Comprueba `BACKUP_RECIPIENT` (clave **pública** age, `age1…`, como secreto o variable del entorno `production`). Si falta o no es una clave pública, falla con un mensaje claro **antes** de exportar nada.
2. Exporta `DB` y `CONTACT_DB` con `wrangler d1 export` a través de `scripts/cms-backup.mjs export --env production --only d1,inventory` (mismo SQL restaurable que `cms:backup -- export`: sesiones, retos y tokens solo con esquema; el buscador FTS5 se rehace solo) y genera el inventario de medios (`MEDIA-INVENTARIO.json`: clave, tamaño y hash de lo que EmDash tiene registrado en R2; **no son los objetos** ni una lectura del bucket, porque wrangler no lista R2).
3. Cifra cada archivo con `age -r <BACKUP_RECIPIENT>` (`DB.sql`, `CONTACT_DB.sql`, `MEDIA-INVENTARIO.json`, `manifest.json`) y borra el texto plano del disco efímero del runner.
4. Sube solo los `.age`, con `wrangler r2 object put`, a `directo-producciones-backups/d1/AAAA-MM-DD/<archivo>.age` (bucket privado y separado, jurisdicción UE), vuelve a descargar cada objeto y lo compara.
5. Retención: borra las claves de los días 31 a 37 anteriores (una semana de margen); la regla de ciclo de vida de abajo borra cualquier otra a los 30 días.

**Garantías (con test).** Sin `upload-artifact` ni cachés de la copia; cifrado obligatorio (sin clave válida no se sube nada, y si `age` falla tampoco); entorno `production`; sin `cat`, `tee`, `echo` ni trazas del volcado (el repositorio y los registros de CI son públicos): el log solo lleva conteos y mensajes fijos. Mientras dura `d1 export` la base no atiende consultas: por eso va de madrugada. Cada copia lleva datos personales (CONTACT_DB) y credenciales del CMS (DB): se guarda solo cifrada.

**Puesta en marcha (propietario; son acciones remotas, no las hace el repositorio ni el agente).**

1. **Clave age**, en el equipo del propietario y **fuera del repositorio** (no se llama `.key` ni `.pem`, para no chocar con el escáner de secretos):
   ```sh
   age-keygen -o ~/backup-age-identity.txt   # imprime «Public key: age1…»; el archivo lleva la clave PRIVADA
   chmod 600 ~/backup-age-identity.txt
   ```
   **Quién la guarda:** el propietario. La clave privada (`AGE-SECRET-KEY-…`) se guarda en su gestor de contraseñas y en una copia offline (por ejemplo, un papel o una memoria USB cifrada en lugar seguro), nunca en el repositorio, en GitHub, en Cloudflare ni en el chat. Sin ella las copias no se pueden descifrar: perderla equivale a no tener copias; conviene una segunda persona de confianza con una copia sellada. Solo la clave **pública** (`age1…`) va a GitHub.
2. **Bucket privado y separado**, en la jurisdicción UE (la jurisdicción se fija al crear y no se cambia):
   ```sh
   npx wrangler r2 bucket create directo-producciones-backups --jurisdiction eu
   npx wrangler r2 bucket dev-url get directo-producciones-backups --jurisdiction eu        # debe indicar que NO está habilitado (r2.dev apagado)
   npx wrangler r2 bucket domain list directo-producciones-backups --jurisdiction eu        # debe salir vacío: sin dominio público
   npx wrangler r2 bucket lifecycle add directo-producciones-backups caduca-30d d1/ --expire-days 30 --jurisdiction eu
   ```
   No se asocia a ningún Worker ni binding de `wrangler.jsonc` (la copia no se sirve desde la web). Es otro bucket distinto del de medios (`directo-producciones-media`).
3. **Variable en GitHub** (entorno `production`): `BACKUP_RECIPIENT` = la clave pública `age1…` (como variable o como secreto; el workflow acepta cualquiera de los dos). Si ambos existen, manda el secreto. El token `CLOUDFLARE_API_TOKEN` del entorno ya tiene D1 Edit y Workers R2 Storage Edit (ver `OPERACION-INFRA.md`): no hace falta otro.
4. **Primera copia a mano**: Actions → Backup → Run workflow. Comprobar que acaba en verde y que existen los cuatro objetos (`npx wrangler r2 object get directo-producciones-backups/d1/AAAA-MM-DD/manifest.json.age --file manifest.json.age --jurisdiction eu --remote`), y ensayar **de inmediato** una restauración completa (abajo) en una D1 nueva. Una copia que nunca se ha restaurado no cuenta.
5. **Programada**: con `LAUNCH_ACTIVATED=true` corre sola cada día. GitHub desactiva los workflows programados de un repositorio público tras 60 días sin actividad: comprobar de vez en cuando que la última ejecución es reciente (o lanzarla a mano).

**Restauración (siempre en una D1 NUEVA, nunca sobre la viva).** Hacer todo en una carpeta temporal fuera del repositorio (`mktemp -d`, permisos 0700) y borrarla al terminar: el texto plano lleva usuarios, credenciales y datos personales.

1. Descargar y descifrar con la clave privada del propietario (`age` instalado en su equipo):
   ```sh
   cd "$(mktemp -d)" && chmod 700 .
   for f in DB.sql CONTACT_DB.sql manifest.json MEDIA-INVENTARIO.json; do
     npx wrangler r2 object get "directo-producciones-backups/d1/AAAA-MM-DD/$f.age" --file "$f.age" --jurisdiction eu --remote
     age -d -i ~/backup-age-identity.txt -o "$f" "$f.age"
   done
   sha256sum DB.sql CONTACT_DB.sql      # deben coincidir con los de manifest.json (campo sha256)
   ```
2. Crear una base **nueva y vacía** (nombre distinto del de producción) y cargar el SQL. El `.sql` crea las tablas, así que sobre una base con datos fallaría; si algo falla se borra la base nueva y se repite:
   ```sh
   npx wrangler d1 create directo-producciones-cms-restaurada --jurisdiction eu
   npx wrangler d1 execute directo-producciones-cms-restaurada --remote --file DB.sql
   # CONTACT_DB, igual, en otra base nueva (solo si hay que recuperar solicitudes):
   npx wrangler d1 create directo-producciones-solicitudes-restaurada --jurisdiction eu
   npx wrangler d1 execute directo-producciones-solicitudes-restaurada --remote --file CONTACT_DB.sql
   ```
   Para ensayar sin red: `npx wrangler d1 execute DB --local --persist-to .wrangler/fase-restaurada-<fecha> --file DB.sql` y `npm run content:gate -- --env local --confirm-d1 00000000-0000-0000-0000-000000000000 --persist-to .wrangler/fase-restaurada-<fecha>`.
3. Validar con la puerta de contenido **contra la base restaurada** (solo `SELECT`). `content:gate` lee el `database_id` de `wrangler.jsonc`, así que se hace en una **copia desechable del repositorio** (no se hace commit): se sustituye ahí el `database_id` de `DB` en `env.preview` por el de la base nueva y se ejecuta `npm run content:gate -- --env preview --confirm-d1 <id de la base restaurada>`. Debe salir 0 (ver «Puerta de contenido»). El inventario de medios sirve para comprobar que los objetos que cita existen en `directo-producciones-media` (el hash `sha1:` es el que guardó EmDash).
4. Para dejarla en producción (solo con autorización del propietario y tras confirmar el punto de Time Travel de la base viva): apuntar el `database_id` de `DB` (y, si procede, de `CONTACT_DB`) en `env.production` de `wrangler.jsonc` por pull request y redesplegar; no se importa nada sobre la base viva. Para volver atrás en la misma base solo con lo reciente, D1 Time Travel (30 días) es más simple que esta copia.
5. Borrar la carpeta temporal y, si era un ensayo, las bases `*-restaurada`.

**Límites y sin verificar.**
- **Los objetos de medios de R2 no se copian aquí**: solo su inventario. R2 no tiene versionado: la copia de los objetos sigue siendo `cms:backup -- export` a mano (se descarga y comprueba cada objeto); hoy tampoco se ha ensayado restaurarlos en un bucket nuevo.
- El workflow **no se ha ejecutado en GitHub**: sin verificar que `age` se instala con `apt` en `ubuntu-latest`, que `wrangler r2 object delete` de una clave inexistente no da error (si diera error, el paso solo avisa y la copia ya subida es válida) ni el consumo de la cuota de D1 durante la exportación. Tampoco que el token tenga los permisos suficientes sobre el bucket nuevo.
- Con `LAUNCH_ACTIVATED` sin activar, la copia programada no corre (solo la manual): antes del lanzamiento hay que lanzarla a mano tras sembrar y tras cada carga importante.
- Solo age (no gpg): una sola clave pública. Rotarla = generar otra, cambiar `BACKUP_RECIPIENT` y conservar la anterior para descifrar las copias antiguas.

## Legales y privacidad

Las cuatro páginas legales son borradores, no textos vigentes (en la preview pueden estar publicadas con `--review` para que el cliente las revise, sin aprobación jurídica). Condiciones del servicio (`legal_condiciones`, `/condiciones/`, enlazada en la fila legal del pie) lleva un borrador neutro de seis apartados, sin aprobar: identifica al titular por token y deja lo demás (aceptación, precio y pagos, cambios y cancelaciones, material y usos, desplazamientos) a lo que se acuerde en cada encargo, sin fijar plazos, importes, contenido del presupuesto, versión ni canales de reclamación. Todavía no trata los servicios continuos de comunicación y marketing ni el alquiler de material. El texto definitivo depende de las respuestas del propietario y de una revisión jurídica, y sustituye al borrador en los mismos campos. El aviso legal y las condiciones de uso no pueden cerrarse hasta validar titular, NIF, domicilio, canal y condiciones reales. Denominación social, NIF y domicilio social están aprobados (1-11-2026) y se leen de `content/facts.yaml` por token; el resto de menciones, condiciones, política de privacidad, retención y cookies siguen pendientes de revisión jurídica.

La política de privacidad describe el formulario implementado: la web envía nombre, correo, servicio y mensaje con un POST propio al destinatario aprobado (`contact.form_recipient_email`); no abre WhatsApp. Los plazos de conservación del buzón y del proveedor de correo, la base jurídica, el canal para ejercer derechos y el resto de la política siguen pendientes de validación antes de publicar.

La página de cookies indica que la web solo usa cookies técnicas necesarias (sin analítica ni publicidad). El panel de preferencias de demostración (t022–t029) solo se pinta en local (`src/components/m4/Cookies.astro`), así que no contradice t015 en la preview. Antes de producción hay que inspeccionar cookies y almacenamiento del Worker, EmDash, Cloudflare y cualquier integración. Si se usan cookies no exentas, se requiere consentimiento previo válido, con aceptar y rechazar igualmente accesibles; no actives etiquetas antes de ese control.

## Pendientes antes de llamar al blog «listo»

- Ensayo local hecho: las 26 entradas publicadas del WXR del 4-10-2026 están importadas como borradores en una persistencia aislada (0 publicadas). Faltan los medios (los ficheros de `wp-content/uploads` no se pueden descargar del sitio público: se necesita una copia de las subidas), la revisión editorial/de derechos y aplicar las redirecciones con ruta fechada (`src/cms/wp-contract.ts`).
- Decidir si la ruta pública de medios por clave es aceptable en producción (el panel ya se probó en local con un navegador).
- Confirmar quiénes serán administradores, aprobadores y editores; crear sus cuentas con la secuencia de «Producción: arranque del panel».
- Crear las aplicaciones de Access de producción y, con su AUD en `wrangler.jsonc`, activar `closedDeploy` para el despliegue cerrado previo a la activación.
- Cargar en producción las entradas de `content/blog` con `scripts/cms-blog-remote.ts` (ver «Migración, caché, copia y WordPress»): ya ensayado en preview el 19-11-2026; falta ejecutarlo en producción con autorización, y publicarlas desde el panel con aprobador.
- La siembra (`cms-seed-remote`), la carga del blog (`cms-blog-remote`) y la copia (`cms:backup -- export`) con restauración de las D1 en bases desechables ya se ensayaron contra la preview el 19-11-2026. Falta restaurar medios de R2 en un bucket nuevo y repetir la copia en producción.
- Copia programada: crear la clave age, el bucket `directo-producciones-backups` y la variable `BACKUP_RECIPIENT`, lanzarla a mano y ensayar la restauración en una D1 nueva (ver «Copia programada y restauración»).
- Revisar en el panel roles, passkeys, recuperación de acceso, migraciones y carga/lectura de medios en R2.
- Probar listado, portada, taxonomías, imágenes, búsquedas/enlaces y publicación con contenido aprobado.

EmDash está configurado en local como CMS del blog y de los textos de la web (fase 03). Las cuentas de producción, la migración de WordPress, la publicación de las 79 entradas en un entorno real y el backend productivo (D1 y R2) todavía no están activados.
