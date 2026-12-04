# Revisión de los textos legales (2026-12-02)

Autor: agente de Gentle AI, por encargo del cliente («los textos legales revisalos tu»). **No es asesoramiento jurídico**: es una revisión técnica contra lo que la web hace de verdad. Las referencias a artículos están marcadas «(verificar)» porque no se han contrastado con el texto oficial vigente; conviene que una persona con formación jurídica las confirme antes del lanzamiento.

## Qué hace la web realmente (comprobado en el código)

| Aspecto | Estado en el repositorio |
|---|---|
| Formulario de contacto | POST a `/api/contacto`; envía nombre, correo, servicio y mensaje a `info@directoproducciones.com` por Cloudflare Email Sending. Verificación antiabuso con Cloudflare Turnstile y límite de frecuencia por IP. |
| Almacenamiento de consultas | `CONTACT_PERSISTENCE=off` en preview y producción: **no se guardan** en D1. El texto («no los guarda») es correcto solo mientras siga así. |
| Analítica | `ANALYTICS_ENABLED=false`: no se carga nada. Existe un emisor de GA4 con consentimiento, bloqueado. No hay Cloudflare Web Analytics. |
| Cookies para quien visita | Ninguna propia. Cloudflare puede poner cookies técnicas de seguridad. Las de `astro-session` y `CF_Authorization` solo existen en el panel de edición. |
| Terceros | Fotos, vídeos y tipografías se sirven desde la propia web (R2 en jurisdicción UE, vía Cloudflare). Enlaces a redes y WhatsApp solo se abren si se pulsan. |
| Correo | Zoho Mail (decidido el 2026-12-02; el cambio desde SiteGround está previsto «a partir de las 8 de la tarde»). |

## Qué he cambiado (en `src/content/m4-draft.json` y la semilla `seed/`)

1. **Aviso legal:** el párrafo de identificación cita ahora la Ley 34/2002 (LSSI-CE) y la última sección remite a las políticas de privacidad y de cookies.
2. **Privacidad:**
   - Cita el RGPD (Reglamento (UE) 2016/679) y la LOPDGDD (Ley Orgánica 3/2018).
   - Añade que no hay decisiones automatizadas con efectos jurídicos ni perfiles (RGPD art. 13.2.f, verificar).
   - Nombra a Zoho como proveedor del correo en lugar de «el proveedor del buzón de correo» (art. 13.1.e, destinatarios; verificar).
3. **Actualización del 2026-12-04:** véase «Estado de los puntos pendientes» más abajo (RM, DPO, plazo, transferencias y formulario).
4. **Cookies y Condiciones:** sin cambios. El texto de cookies es coherente con el código; las Condiciones no tratan datos ni mencionan servicios retirados.

Los textos se editan en el panel (colecciones «Legal · …»). Si el cliente prefiere otra redacción, se cambia ahí sin tocar código.

## Estado de los puntos pendientes (actualizado el 2026-12-04)

Petición del propietario (L49): «Nueva Información Local en realidad si busca toda la info que necesites para completar los datos legales porfavor». Los puntos 1 a 7 quedan resueltos con las fuentes de la columna «Cómo se resolvió». Siguen siendo texto técnico, no asesoramiento jurídico.

| # | Punto | Estado | Cómo se resolvió |
|---|---|---|---|
| 1 | **Registro Mercantil** | Resuelto | Nuevo hecho aprobado `entity.mercantile_registry`: Registro Mercantil de Sevilla, tomo 6279, folio 144, hoja SE-111584, inscripción 1ª. Fuente: BORME núm. 223, 23-11-2016, anuncio 474677 (https://www.boe.es/borme/dias/2016/11/23/pdfs/BORME-A-2016-223-41.pdf). El aviso legal lo cita con `{{fact:entity.mercantile_registry}}` tras el domicilio. Es un dato de 2016: si hubo asientos posteriores, lo vigente está en el Registro. |
| 2 | **Delegado de Protección de Datos (DPO)** | Resuelto | La política de privacidad dice: «No hemos designado un delegado de protección de datos porque no estamos obligados a ello». |
| 3 | **Plazo de conservación** | Resuelto | «El tiempo necesario para responder y, como máximo, 12 meses desde la última comunicación, salvo obligación legal de conservarlas más tiempo». |
| 4 | **Teléfono en el aviso legal** | Resuelto | `contact.public_phone` aprobado el 2026-12-04 (decisión 3A del propietario). |
| 5 | **Transferencias fuera del EEE** | Resuelto | «Algunos proveedores (Cloudflare, Zoho) pueden tratar datos fuera del Espacio Económico Europeo; en ese caso lo hacen con las garantías del RGPD, como las cláusulas contractuales tipo de la Comisión Europea o el Marco de Privacidad de Datos UE-EE. UU.». No afirma qué garantía concreta aplica cada proveedor: eso no está comprobado contra sus contratos de encargo. |
| 6 | **Texto corto del formulario** | Resuelto | `ContactForm.astro` pinta, antes del aviso existente: «Responsable: Nueva Información Local S.L. Finalidad: atender tu consulta. Derechos y más información en la política de privacidad.» El responsable sale del hecho aprobado `entity.legal_name`. |
| 7 | **Personas del equipo y logos de clientes** | Resuelto | Derechos autorizados por el propietario el 2026-12-04 (L41). |

Los textos nuevos están en la semilla (`seed/content-drafts.json`, `seed/seed.json`) y en `src/content/m4-draft.json`. En producción, el 04-12-2026, los legales con los datos registrales se fusionaron y desplegaron (PR #33) y los borradores nuevos de «Legal · Aviso legal» y «Legal · Privacidad» se crearon sobre lo publicado; quedan por publicar desde el panel por un aprobador (no consta que ya estén publicados).

## Dependencias y riesgos

- **Si se activa `CONTACT_PERSISTENCE=on`**, hay que cambiar privacidad y el aviso del formulario antes (hoy afirman que no se guardan datos).
- **Si se activa analítica** (GA4 o Cloudflare Web Analytics), hay que actualizar cookies y privacidad y, con GA4, pedir consentimiento previo (AEPD, guía de cookies; verificar).
- **El inventario de cookies de Cloudflare** (`__cf_bm`, `cf_clearance`) no está detallado en cuanto a duración: no lo he verificado. Hay que comprobarlo en el navegador (herramientas de desarrollo) con la web desplegada y, si hace falta, añadirlo a la tabla.
- **Panel de edición:** los datos de quienes editan (correo, nombre) los trata Cloudflare Access; es otro tratamiento, interno, que no figura en la política pública.
- El nombre de Zoho en la política da por hecho que el cambio de correo está hecho al publicar. Si se publica antes, mantener «SiteGround» o la fórmula genérica.
- La web está abierta en producción desde el 04-12-2026; lo que no se ha verificado en producción (cookies de Cloudflare, publicación de los dos borradores nuevos) se indica arriba.
