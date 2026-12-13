# Centralizar la conversión de Google Ads en los clics de WhatsApp

## Estado actual (verificado)
- `src/routes/__root.tsx`: el detector global captura clics en `a[href*="wa.me"]` y solo envía `whatsapp_click` (GA4).
- `src/components/site/FloatingWhatsApp.tsx`: único lugar que ejecuta `trackWhatsAppClick()` (conversión `AW-18197430103/6KNdCIfpi60dENf-muVD`).
- Formulario de cuidadoras (`cuidadora-adulto-mayor.tsx`): campos obligatorios (teléfono, servicio) validados por el navegador; al enviarse abre WhatsApp con `window.open` hacia el número comercial. Es decir, sí genera una solicitud válida que abre WhatsApp, por lo que corresponde una conversión tras la validación.
- Otros `window.open` a WhatsApp: formulario de enfermería y suscripción al boletín del blog. No forman parte de esta corrección; no se tocan.

## Cambios
1. `__root.tsx` (detector global):
   - Reconocer solo enlaces cuyo destino sea `wa.me/56982752313` (se compara con `WHATSAPP_NUMBER` de `src/lib/contact.ts`); cualquier otro enlace se ignora.
   - Por cada clic válido: `trackWhatsAppEvent(ubicación)` + `trackWhatsAppClick()`, una vez cada uno.
2. `FloatingWhatsApp.tsx`: quitar `onClick={trackWhatsAppClick}` y su import, solo después de comprobar en el navegador que el detector reconoce el botón flotante (ubicación `floating`).
3. `cuidadora-adulto-mayor.tsx`: añadir `trackWhatsAppClick()` junto al `trackWhatsAppEvent("form")` existente dentro de `onSubmit`, que solo se ejecuta tras superar la validación. Como se abre con `window.open` y no con un enlace, el detector global no lo cuenta: no hay duplicado.
4. Sin cambios en `src/lib/googleAds.ts`, la etiqueta base, GA4, consentimiento, diseño, anclas, teléfonos ni otras funciones. Sin nuevas etiquetas ni acciones de conversión.

## Verificación (Playwright, escritorio 1280 px y móvil 390 px)
- Interceptar llamadas a `gtag` y solicitudes a Google, bloqueando la apertura real de WhatsApp.
- Cada botón de WhatsApp de la página de cuidadoras (encabezado, menú móvil, portada, cobertura, dos botones finales, pie, flotante) y una muestra de la portada: exactamente 1 `whatsapp_click` y 1 `conversion` con `send_to` correcto, y la solicitud `/pagead/conversion/18197430103/?label=6KNdCIfpi60dENf-muVD`.
- Formulario válido: 1 `whatsapp_click` (form) + 1 conversión. Formulario inválido: 0.
- Carga de página, clic en enlace no WhatsApp (Instagram/Facebook, menú) y un enlace `wa.me` a otro número simulado: 0 conversiones.
- Consentimiento por defecto sin cambios.
- Compilación de producción y TypeScript.

## Informe final
Archivos modificados, cambios, resultado por prueba, solicitudes a Google Ads, ausencia de duplicados y limitaciones (consentimiento denegado para anuncios = conversiones modeladas; 204 confirma envío, no atribución; clics no garantizan mensaje enviado). No publicar.
