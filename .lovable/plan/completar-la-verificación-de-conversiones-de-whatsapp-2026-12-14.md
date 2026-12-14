# Completar la verificación de conversiones de WhatsApp

## Estado actual (verificado ahora)
- `__root.tsx`: el detector global solo reconoce `wa.me/56982752313` y envía `whatsapp_click` + conversión.
- `FloatingWhatsApp.tsx`: ya no tiene seguimiento propio.
- `cuidadora-adulto-mayor.tsx`: el envío del formulario envía `whatsapp_click` (form) + conversión.
- No hay cambios de código pendientes. Falta verificar y guardar.

## Pasos (sin nuevos cambios de código salvo que una prueba falle)
1. Una sola prueba en navegador (escritorio 1280 px y móvil 390 px), bloqueando la apertura real de WhatsApp y registrando llamadas a `gtag` y solicitudes a Google:
   - Botón flotante: 1 `whatsapp_click` + 1 conversión.
   - Resto de botones de la página de cuidadoras (encabezado, menú móvil, portada, cobertura, dos finales, pie): 1 + 1 cada uno.
   - Formulario completo (todos los obligatorios, nombre incluido): 1 + 1.
   - Formulario inválido, carga de página, enlace a otro número y enlace no WhatsApp: 0 conversiones.
   - Solicitudes `/pagead/conversion/18197430103/?label=6KNdCIfpi60dENf-muVD`, una por interacción válida.
   - Consentimiento por defecto sin cambios.
2. Compilación de producción y TypeScript.
3. Guardar los cambios en el repositorio. No publicar.
4. Informe final: archivos modificados, cambios, resultado por prueba, solicitudes a Google Ads, ausencia de duplicados y limitaciones.
