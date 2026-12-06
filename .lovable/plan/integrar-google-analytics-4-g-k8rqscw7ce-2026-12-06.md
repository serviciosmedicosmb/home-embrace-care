# Integrar Google Analytics 4 (G-K8RQSCW7CE)

## Cómo está configurada hoy la etiqueta de Google

- **Un solo cargador gtag.js**, en `src/routes/__root.tsx` (dentro de `<head>`, aplica a todas las páginas):
  `https://www.googletagmanager.com/gtag/js?id=AW-18197430103`, seguido de `gtag('js')` y `gtag('config', 'AW-18197430103')`.
- **No hay** GA4, Tag Manager, Consent Mode ni banner de cookies.
- **Conversión de Google Ads** (`src/lib/googleAds.ts`): envía `conversion` a `AW-18197430103/6KNdCIfpi60dENf-muVD`.
  Hoy **solo la dispara el botón flotante de WhatsApp** (`FloatingWhatsApp.tsx`). Los otros ~30 botones de WhatsApp (encabezado, Hero, planes, servicios, pie, blog, páginas de servicios, formularios de enfermería y cuidadoras) no registran nada.
- Cambios de ruta: la web navega sin recargar (historial del navegador). Hoy Ads solo cuenta la primera carga.

## Qué haré

1. **Reutilizar el mismo gtag.js** (sin segundo script). Añadir en el mismo bloque:
   - Consent Mode v2 por defecto **antes** de cualquier `config`: `ad_personalization: denied`, `ad_user_data: denied`, `ad_storage: denied`, `analytics_storage: granted` (ver "Consentimiento").
   - `gtag('set', { allow_google_signals: false, allow_ad_personalization_signals: false })`.
   - `gtag('config', 'G-K8RQSCW7CE')` (con `allow_google_signals: false` y `allow_ad_personalization_signals: false`).
   - El `config` de AW-18197430103 queda igual.
2. **page_view sin duplicados**: el `config` de GA4 envía la primera visita y la medición mejorada de GA4 registra los cambios de ruta. **No** añadiré page_view manual. Debes dejar activa en GA4 (Flujo de datos > Medición mejorada) la opción "Cambios de página basados en eventos del historial del navegador".
3. **Evento `whatsapp_click`**: un único escucha global de clics (en `__root.tsx`) que detecta enlaces a `wa.me`, más una llamada en los dos formularios que abren WhatsApp con `window.open` (enfermería y cuidadoras). Parámetros enviados, solo genéricos: `link_location` (p. ej. `header`, `floating`, `footer`, `form`, `content`) y `page_path` sin parámetros de consulta. **Nunca** el número, el texto del mensaje, nombres ni datos del formulario.
4. **Conversión de Ads intacta**: `trackWhatsAppClick` y su llamada en el botón flotante no cambian. No la extiendo a otros botones salvo que me lo pidas.
5. Sin cambios en diseño, textos, SEO, precios, Webpay ni Mercado Pago.

## Consentimiento

No existe banner. Propuesta por defecto: analítica activa sin personalización publicitaria ni cookies publicitarias (Ads seguirá contando conversiones de forma modelada, con menor precisión). Si prefieres cumplir con consentimiento previo explícito (recomendable con la Ley 21.719 de protección de datos), puedo añadir después un banner discreto que active la analítica solo tras aceptar; eso sí cambiaría lo que ve el visitante, por eso no lo incluyo sin tu aprobación.

## Archivos a modificar

- `src/routes/__root.tsx` — consentimiento, configuración GA4 y escucha global de clics.
- `src/lib/googleAds.ts` — nueva función `trackWhatsAppEvent` (la conversión existente no cambia).
- `src/routes/enfermeria-a-domicilio.tsx` y `src/routes/cuidadora-adulto-mayor.tsx` — una línea en el envío del formulario a WhatsApp.

## Verificación

Compilación y TypeScript; prueba en navegador confirmando un solo gtag.js, solicitudes a GA4 y Ads, un page_view por navegación y `whatsapp_click` sin datos personales.
