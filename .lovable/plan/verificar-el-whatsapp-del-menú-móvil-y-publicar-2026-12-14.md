# Verificar el WhatsApp del menú móvil y publicar

## Estado actual
- La corrección de conversiones ya está guardada en el repositorio (detector global en `src/routes/__root.tsx`).
- Este proyecto no tiene dominio propio conectado: publicar aquí actualiza `home-embrace-care.lovable.app`. serviciosmedicosmb.com se despliega desde GitHub mediante Cloudflare.

## Pasos
1. Una sola prueba en navegador (móvil 390 px, página de cuidadoras): abrir el menú, pulsar "Atención inmediata" del menú desplegado, bloqueando la apertura real de WhatsApp. Esperado: exactamente 1 `whatsapp_click` (ubicación `header`) y 1 `conversion` con `send_to: AW-18197430103/6KNdCIfpi60dENf-muVD`, más 1 solicitud a `/pagead/conversion/18197430103/?label=6KNdCIfpi60dENf-muVD`.
2. Si la prueba falla: detenerse e informar, sin publicar.
3. Si pasa: revisar el análisis de seguridad y publicar en Lovable.
4. Comprobar serviciosmedicosmb.com: buscar en su código servido la lógica nueva del detector. Si Cloudflare aún no la tiene, informar que el despliegue de Cloudflare está pendiente (no tengo acceso a Cloudflare).

## Sin cambios
Formulario de enfermería, boletín, etiquetas, consentimiento, diseño. Sin repetir pruebas ya completadas.
