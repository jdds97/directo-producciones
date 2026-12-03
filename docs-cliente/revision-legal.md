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
3. **Cookies y Condiciones:** sin cambios. El texto de cookies es coherente con el código; las Condiciones no tratan datos ni mencionan servicios retirados.

Los textos se editan en el panel (colecciones «Legal · …»). Si el cliente prefiere otra redacción, se cambia ahí sin tocar código.

## Lo que falta y necesito del cliente

| # | Punto | Por qué | Texto exacto que necesito |
|---|---|---|---|
| 1 | **Registro Mercantil** | La LSSI-CE art. 10 (verificar) exige los datos de inscripción de una sociedad. Hoy el aviso no los lleva. | «Inscrita en el Registro Mercantil de [provincia], tomo [N], folio [N], hoja [SE-N], inscripción [N]» (de la nota simple o de las escrituras). |
| 2 | **Delegado de Protección de Datos (DPO)** | RGPD art. 13.1.b y art. 37 (verificar): solo si es obligatorio. Para una productora pequeña lo probable es que no. | Una de estas dos frases: «No hemos designado DPO porque no estamos obligados» o «Nuestro DPO es [nombre], [correo]». |
| 3 | **Plazo de conservación** | RGPD art. 13.2.a (verificar): hoy dice «el tiempo necesario… y después durante los plazos legales», sin cifra. | «Conservamos las consultas [N] meses desde la última comunicación». Propuesta técnica ya preparada: 90 días si se activa guardarlas en la web (ver `OPERACION-INFRA.md`). |
| 4 | **Teléfono en el aviso legal** | LSSI-CE art. 10 (verificar) pide un medio de contacto directo; el correo ya lo cumple. El hecho `contact.public_phone` está en estado `decided`, no aprobado, así que no puedo insertarlo. | «Apruebo el teléfono 679 729 727 como dato de contacto público del aviso legal». |
| 5 | **Transferencias fuera del EEE** | RGPD art. 13.1.f (verificar): hoy el texto dice «con las garantías adecuadas» sin concretarlas. | Qué garantía aplican Zoho y Cloudflare (cláusulas contractuales tipo, Marco de Privacidad de Datos UE-EEUU…) según sus contratos de encargo. No la escribo sin ese dato. |
| 6 | **Texto corto del formulario** | LOPDGDD art. 11 (verificar) pide en la primera capa: responsable, finalidad y vía de ejercicio de derechos. El aviso bajo el botón (`ContactForm.astro`, fuera de lo que me autorizaron) no nombra al responsable ni la finalidad. | Visto bueno para esta frase: «Responsable: Nueva Información Local S.L. Finalidad: atender tu consulta. Derechos y más información en la política de privacidad.» |
| 7 | **Personas del equipo y logos de clientes** | Las fotos, nombres y logos de `team`, `clients` y `band_logos` están sin derechos confirmados (`rights_ok: false`). | «Confirmo que tenemos autorización de estas personas y empresas para publicar su imagen y logo: [lista]». |

## Dependencias y riesgos

- **Si se activa `CONTACT_PERSISTENCE=on`**, hay que cambiar privacidad y el aviso del formulario antes (hoy afirman que no se guardan datos).
- **Si se activa analítica** (GA4 o Cloudflare Web Analytics), hay que actualizar cookies y privacidad y, con GA4, pedir consentimiento previo (AEPD, guía de cookies; verificar).
- **El inventario de cookies de Cloudflare** (`__cf_bm`, `cf_clearance`) no está detallado en cuanto a duración: no lo he verificado. Hay que comprobarlo en el navegador (herramientas de desarrollo) con la web desplegada y, si hace falta, añadirlo a la tabla.
- **Panel de edición:** los datos de quienes editan (correo, nombre) los trata Cloudflare Access; es otro tratamiento, interno, que no figura en la política pública.
- El nombre de Zoho en la política da por hecho que el cambio de correo está hecho al publicar. Si se publica antes, mantener «SiteGround» o la fórmula genérica.
- Nada de esto se ha desplegado ni verificado en producción.
