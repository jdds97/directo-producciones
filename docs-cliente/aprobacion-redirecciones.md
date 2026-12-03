# Aprobación de las redirecciones de la web antigua

- **Qué es esto.** La web antigua (WordPress) tiene direcciones que Google y otras webs ya conocen. Al cambiar de web, cada dirección antigua tiene que apuntar a algo útil o decir claramente que desapareció.
- **Por qué importa para Google.** Sin esto, las direcciones antiguas darían error 404 y Google seguiría mostrándolas un tiempo y se perdería parte del posicionamiento y la gente que llega desde un enlace antiguo vería un error.
- **Qué os pedimos.** Revisad cada fila y rellenad la última columna con **sí**, **no** o **cambio** (si el destino es otro, escribidlo). Solo se activan las filas que aprobéis.
- **Estado: aprobada.** El propietario (Jesús De Dios Sánchez) aprobó el 04-12-2026 las 55 redirecciones tal como se proponen aquí, sin cambios de destino ni de código (decisión 1A). Quedan registradas en `config/url-map.json` con esa fecha.
- **Qué significan los tipos.** **301** = «esta página se ha mudado aquí» (Google traslada el valor de la antigua a la nueva). **410** = «esta página se ha retirado a propósito» (es una señal más clara para Google que un 404). Nunca se redirige «todo a Inicio»: Google lo trata como un error.
- **Dónde está la propuesta.** Esta hoja se genera de `config/url-map.json` (59 URLs más 2 direcciones técnicas) y lo aplicado se comprueba con `npm run redirects:check`. Con la aprobación del 04-12-2026 se aplican las 55 (las que figuran como «Sí» en la última columna).

Todas las direcciones son de `https://directoproducciones.com` (la antigua también respondía en `www.`).

## Entradas del blog antiguo

26 URL (13 × 301, 13 × 410)

| URL antigua | Destino propuesto | Tipo | Motivo | ¿Apruebas? (sí/no/cambio) |
|---|---|---|---|---|
| `/2019/07/17/directo-producciones-llevara-la-comunicacion-del-campeon-espanol-guillermo-flores-objetivotokio2020/` | — (se retira) | 410 | Sin entrada equivalente en el blog nuevo (tema ajeno a los servicios actuales). | **Sí** (aprobado el 04-12-2026) |
| `/2019/07/24/macarena-television-online-streaming/` | `/blog/streaming-hermandades-sevilla/` | 301 | Retransmisión de la Macarena: mismo tema que el artículo nuevo sobre streaming para hermandades. | **Sí** (aprobado el 04-12-2026) |
| `/2019/09/04/gestion-de-marketing-en-redes-sociales-del-tenista-javier-barranco-cosano/` | — (se retira) | 410 | Sin entrada equivalente en el blog nuevo (tema ajeno a los servicios actuales). | **Sí** (aprobado el 04-12-2026) |
| `/2019/09/06/claves-para-hacer-marketing-en-el-sector-de-la-energia/` | — (se retira) | 410 | Sin entrada equivalente en el blog nuevo (tema ajeno a los servicios actuales). | **Sí** (aprobado el 04-12-2026) |
| `/2019/09/09/streaming-ventajas-y-desventajas/` | `/blog/streaming-eventos-sevilla/` | 301 | Streaming en general (ventajas e inconvenientes): lo cubre la guía nueva de streaming de eventos. | **Sí** (aprobado el 04-12-2026) |
| `/2019/09/10/por-que-es-conveniente-tener-un-seguro-para-el-ordenador/` | — (se retira) | 410 | Sin entrada equivalente en el blog nuevo (tema ajeno a los servicios actuales). | **Sí** (aprobado el 04-12-2026) |
| `/2019/09/17/por-que-las-comercializadoras-electricas-han-cambiado-de-nombre/` | — (se retira) | 410 | Sin entrada equivalente en el blog nuevo (tema ajeno a los servicios actuales). | **Sí** (aprobado el 04-12-2026) |
| `/2019/09/18/por-que-el-sector-de-la-energia-tiene-poca-cabida-en-la-television/` | — (se retira) | 410 | Sin entrada equivalente en el blog nuevo (tema ajeno a los servicios actuales). | **Sí** (aprobado el 04-12-2026) |
| `/2019/09/23/descubre-esta-guia-para-registrar-un-dominio-paso-a-paso/` | — (se retira) | 410 | Sin entrada equivalente en el blog nuevo (tema ajeno a los servicios actuales). | **Sí** (aprobado el 04-12-2026) |
| `/2019/09/24/internet-uso-de-madrid-y-valencia/` | — (se retira) | 410 | Sin entrada equivalente en el blog nuevo (tema ajeno a los servicios actuales). | **Sí** (aprobado el 04-12-2026) |
| `/2019/09/25/david-soria-marca-personal-gestion-redes-sociales/` | — (se retira) | 410 | Sin entrada equivalente en el blog nuevo (tema ajeno a los servicios actuales). | **Sí** (aprobado el 04-12-2026) |
| `/2019/09/15/como-tramitar-un-alta-de-gas-natural-de-manera-online/` | — (se retira) | 410 | Sin entrada equivalente en el blog nuevo (tema ajeno a los servicios actuales). | **Sí** (aprobado el 04-12-2026) |
| `/2019/09/30/nazareno-doshermanas-futbol-sala-en-directo-retransmision/` | `/blog/streaming-eventos-sevilla/` | 301 | Retransmisión de un evento deportivo: tema cubierto por la guía de streaming de eventos. | **Sí** (aprobado el 04-12-2026) |
| `/2019/10/04/instagram-threads-como-funciona/` | — (se retira) | 410 | Sin entrada equivalente en el blog nuevo (tema ajeno a los servicios actuales). | **Sí** (aprobado el 04-12-2026) |
| `/2019/10/13/uso-de-internet-en-castilla-la-mancha-y-cataluna-porcentajes-y-diferencias/` | — (se retira) | 410 | Sin entrada equivalente en el blog nuevo (tema ajeno a los servicios actuales). | **Sí** (aprobado el 04-12-2026) |
| `/2019/10/15/pena-lopez-gestion-marketing-comunicacion/` | — (se retira) | 410 | Sin entrada equivalente en el blog nuevo (tema ajeno a los servicios actuales). | **Sí** (aprobado el 04-12-2026) |
| `/2019/11/25/gran-poder-sevilla-streaming-television-online/` | `/blog/streaming-hermandades-sevilla/` | 301 | Retransmisión del Gran Poder: mismo tema que el artículo nuevo sobre streaming para hermandades. | **Sí** (aprobado el 04-12-2026) |
| `/2020/01/28/fitur-2020-retransmision-streaming/` | `/blog/streaming-eventos-sevilla/` | 301 | Retransmisión en streaming de FITUR: tema cubierto por la guía de streaming de eventos. | **Sí** (aprobado el 04-12-2026) |
| `/2020/02/07/en-directo-concierto-de-las-cigarreras-en-la-basilica-del-cachorro/` | `/blog/streaming-eventos-sevilla/` | 301 | Concierto retransmitido en directo: tema cubierto por la guía de streaming de eventos. | **Sí** (aprobado el 04-12-2026) |
| `/2020/02/08/directo-producciones-emite-el-espectaculo-sonando-a-sevilla-desde-1980-organizado-por-virgen-de-los-reyes/` | `/blog/streaming-eventos-sevilla/` | 301 | Espectáculo emitido en directo: tema cubierto por la guía de streaming de eventos. | **Sí** (aprobado el 04-12-2026) |
| `/2020/02/22/scientiffic-nutrition-streaming-real-betis/` | `/blog/streaming-eventos-sevilla/` | 301 | Streaming de un evento deportivo: tema cubierto por la guía de streaming de eventos. | **Sí** (aprobado el 04-12-2026) |
| `/2020/02/28/sentencia-via-crucis-retransmision-directo-producciones/` | `/blog/streaming-hermandades-sevilla/` | 301 | Retransmisión de un vía crucis: mismo tema que el artículo nuevo sobre streaming para hermandades. | **Sí** (aprobado el 04-12-2026) |
| `/2020/03/18/esperanza-macarena-television-streaming-sevilla/` | `/blog/streaming-hermandades-sevilla/` | 301 | Retransmisión de la Esperanza Macarena: mismo tema que el artículo nuevo sobre streaming para hermandades. | **Sí** (aprobado el 04-12-2026) |
| `/2021/09/16/xerez-cd-modelo-streaming-television/` | `/blog/streaming-eventos-sevilla/` | 301 | Streaming de partidos de un club: tema cubierto por la guía de streaming de eventos. | **Sí** (aprobado el 04-12-2026) |
| `/2022/10/24/club-atletico-central-television-exito-streaming/` | `/blog/streaming-eventos-sevilla/` | 301 | Streaming de partidos de un club: tema cubierto por la guía de streaming de eventos. | **Sí** (aprobado el 04-12-2026) |
| `/2022/11/24/directo-producciones-se-estrena-en-television-101tv-sevilla/` | `/blog/realizacion-multicamara-sevilla/` | 301 | Producción de televisión propia: lo más cercano es el artículo nuevo de producción para televisión y realización multicámara; equivalencia aproximada. | **Sí** (aprobado el 04-12-2026) |

## Páginas

13 URL (7 × 301, 6 se mantienen)

| URL antigua | Destino propuesto | Tipo | Motivo | ¿Apruebas? (sí/no/cambio) |
|---|---|---|---|---|
| `/blog/` | (la misma dirección) | 200 (se mantiene) | La página existe con la misma dirección en la web nueva; no hace falta redirigir. | No hace falta |
| `/` | (la misma dirección) | 200 (se mantiene) | La página existe con la misma dirección en la web nueva; no hace falta redirigir. | No hace falta |
| `/servicios/` | (la misma dirección) | 200 (se mantiene) | La página existe con la misma dirección en la web nueva; no hace falta redirigir. | No hace falta |
| `/proyectos/` | `/portfolio/` | 301 | Misma función que la página nueva; propuesta sin aprobar. | **Sí** (aprobado el 04-12-2026) |
| `/inicio/` | `/` | 301 | Alias de Inicio: no es «todo a Inicio» sino una única URL equivalente (hay que permitir ese destino al aprobarla). Es una sola dirección equivalente, no «todo a Inicio». | **Sí** (aprobado el 04-12-2026) |
| `/galeria/` | `/portfolio/` | 301 | La galería de WordPress es el equivalente funcional del portfolio. | **Sí** (aprobado el 04-12-2026) |
| `/quienes-somos/` | (la misma dirección) | 200 (se mantiene) | La página existe con la misma dirección en la web nueva; no hace falta redirigir. | No hace falta |
| `/contacto/` | (la misma dirección) | 200 (se mantiene) | La página existe con la misma dirección en la web nueva; no hace falta redirigir. | No hace falta |
| `/guillermo-flores-juegos-olimpicos-tokio-2020/` | `/comunicacion-marketing/` | 301 | Landing de un caso de comunicación deportiva; sin página propia en el sitio nuevo. Revisar contenido antes de aprobar. | **Sí** (aprobado el 04-12-2026) |
| `/tu-boda-en-streaming/` | `/streaming/` | 301 | Landing del servicio de bodas en streaming; el servicio vive en Producción audiovisual. Revisar contenido antes de aprobar. | **Sí** (aprobado el 04-12-2026) |
| `/politica-de-cookies/` | `/cookies/` | 301 | Misma función que la página nueva; propuesta sin aprobar. | **Sí** (aprobado el 04-12-2026) |
| `/aviso-legal/` | (la misma dirección) | 200 (se mantiene) | La página existe con la misma dirección en la web nueva; no hace falta redirigir. | No hace falta |
| `/politica-de-privacidad/` | `/privacidad/` | 301 | Misma función que la página nueva; propuesta sin aprobar. | **Sí** (aprobado el 04-12-2026) |

## Archivos del blog antiguo (categorías, etiquetas y autor)

12 URL (12 × 301, 0 × 410)

| URL antigua | Destino propuesto | Tipo | Motivo | ¿Apruebas? (sí/no/cambio) |
|---|---|---|---|---|
| `/category/comunicacion/` | `/blog/` | 301 | Es un filtro del blog antiguo; el índice del blog nuevo es el destino estable. | **Sí** (aprobado el 04-12-2026) |
| `/category/programa-tv/` | `/blog/` | 301 | Es un filtro del blog antiguo; el índice del blog nuevo es el destino estable. | **Sí** (aprobado el 04-12-2026) |
| `/category/publicidad/` | `/blog/` | 301 | Es un filtro del blog antiguo; el índice del blog nuevo es el destino estable. | **Sí** (aprobado el 04-12-2026) |
| `/category/redes-sociales/` | `/blog/` | 301 | Es un filtro del blog antiguo; el índice del blog nuevo es el destino estable. | **Sí** (aprobado el 04-12-2026) |
| `/category/sin-categoria/` | `/blog/` | 301 | Es un filtro del blog antiguo; el índice del blog nuevo es el destino estable. | **Sí** (aprobado el 04-12-2026) |
| `/category/streaming/` | `/blog/` | 301 | Es un filtro del blog antiguo; el índice del blog nuevo es el destino estable. | **Sí** (aprobado el 04-12-2026) |
| `/tag/barranco-cosano/` | `/blog/` | 301 | Es un filtro del blog antiguo; el índice del blog nuevo es el destino estable. | **Sí** (aprobado el 04-12-2026) |
| `/tag/gran-poder/` | `/blog/` | 301 | Es un filtro del blog antiguo; el índice del blog nuevo es el destino estable. | **Sí** (aprobado el 04-12-2026) |
| `/tag/instagram/` | `/blog/` | 301 | Es un filtro del blog antiguo; el índice del blog nuevo es el destino estable. | **Sí** (aprobado el 04-12-2026) |
| `/tag/redes-sociales/` | `/blog/` | 301 | Es un filtro del blog antiguo; el índice del blog nuevo es el destino estable. | **Sí** (aprobado el 04-12-2026) |
| `/author/directo-admin/` | `/blog/` | 301 | Archivo de autor sin equivalente; el blog es el destino estable. | **Sí** (aprobado el 04-12-2026) |
| `/category/videoclip/` | `/blog/` | 301 | Es un filtro del blog antiguo; el índice del blog nuevo es el destino estable. | **Sí** (aprobado el 04-12-2026) |

## Tienda y abonos

8 URL (0 × 301, 8 × 410)

| URL antigua | Destino propuesto | Tipo | Motivo | ¿Apruebas? (sí/no/cambio) |
|---|---|---|---|---|
| `/carrito/` | — (se retira) | 410 | La web nueva no incluye tienda, carrito ni abonos (decisión del proyecto). | **Sí** (aprobado el 04-12-2026) |
| `/shop/` | — (se retira) | 410 | La web nueva no incluye tienda, carrito ni abonos (decisión del proyecto). | **Sí** (aprobado el 04-12-2026) |
| `/product/abono-general-cajasol-voley/` | — (se retira) | 410 | La web nueva no incluye tienda, carrito ni abonos (decisión del proyecto). | **Sí** (aprobado el 04-12-2026) |
| `/product/abono-simpatizante-cajasol-voley/` | — (se retira) | 410 | La web nueva no incluye tienda, carrito ni abonos (decisión del proyecto). | **Sí** (aprobado el 04-12-2026) |
| `/product/abono-cajasol-voley-junior/` | — (se retira) | 410 | La web nueva no incluye tienda, carrito ni abonos (decisión del proyecto). | **Sí** (aprobado el 04-12-2026) |
| `/product/abono-cajasol-voley-colaborador-camiseta-entrenamiento/` | — (se retira) | 410 | La web nueva no incluye tienda, carrito ni abonos (decisión del proyecto). | **Sí** (aprobado el 04-12-2026) |
| `/product-category/abonos-cajasol-voley/` | — (se retira) | 410 | La web nueva no incluye tienda, carrito ni abonos (decisión del proyecto). | **Sí** (aprobado el 04-12-2026) |
| `/product-category/uncategorized/` | — (se retira) | 410 | La web nueva no incluye tienda, carrito ni abonos (decisión del proyecto). | **Sí** (aprobado el 04-12-2026) |

## Feeds, mapa del sitio y archivos de medios

3 direcciones técnicas (no están en el inventario de 59 URLs; las propone el mapa como patrones). Se pide aprobar 2.

| URL antigua | Destino propuesto | Tipo | Motivo | ¿Apruebas? (sí/no/cambio) |
|---|---|---|---|---|
| `/feed/` | `/rss.xml` | 301 | El feed principal de la web antigua tenía respuesta; la web nueva publica el RSS del blog en `/rss.xml`. | **Sí** (aprobado el 04-12-2026) |
| `/sitemap_index.xml` | `/sitemap.xml` | 301 | El mapa del sitio antiguo (Yoast) pasa al mapa de la web nueva; los mapas hijos antiguos dejan de existir y se retiran en Search Console. | **Sí** (aprobado el 04-12-2026) |
| `/wp-content/uploads/` (todas las imágenes antiguas) | — (sin regla) | 404 natural | Las imágenes antiguas ya daban 404 al descargarlas. Se pierde el posicionamiento histórico en Google Imágenes; si alguna imagen con tráfico se conserva, se decide por archivo. | No hace falta |

## Resumen

| Grupo | URL | 301 | 410 | Se mantienen |
|---|---|---|---|---|
| Entradas del blog antiguo | 26 | 13 | 13 | 0 |
| Páginas | 13 | 7 | 0 | 6 |
| Archivos del blog antiguo (categorías, etiquetas y autor) | 12 | 12 | 0 | 0 |
| Tienda y abonos | 8 | 0 | 8 | 0 |
| **Total del inventario** | **59** | **32** | **21** | **6** |
| Feeds y mapa del sitio | 2 | 2 | 0 | 0 |

**A aprobar: 53 del inventario + 2 técnicas = 55.**
