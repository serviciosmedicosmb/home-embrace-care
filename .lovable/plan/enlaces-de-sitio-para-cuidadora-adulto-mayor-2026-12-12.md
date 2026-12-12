# Enlaces de sitio para /cuidadora-adulto-mayor

## Auditoría (estado actual)
- Archivo único: `src/routes/cuidadora-adulto-mayor.tsx`. Secciones: portada, "Nuestros servicios de cuidado" (12 tarjetas), "¿Para quién está dirigido?", beneficios, cobertura RM, preguntas frecuentes, recurso gratuito y contacto.
- Ya existe `id="contacto"` en la sección de contacto.
- "Turnos de 12 horas" y "Turnos de 24 horas" son dos tarjetas dentro de la cuadrícula de servicios.
- **No existe ningún contenido de "Cuidadoras por horas"**: no hay tarjeta, texto ni pregunta sobre esa modalidad.
- El enrutador tiene restauración de desplazamiento activa; el encabezado es fijo (aprox. 72–80 px).

## Cambios
1. `id="servicios"` en la sección "Nuestros servicios de cuidado".
2. `id="turnos-12-horas"` e `id="turnos-24-horas"` en sus tarjetas respectivas (campo `id` opcional en la lista de servicios).
3. `id="preguntas-frecuentes"` en la sección de preguntas.
4. `#contacto` se conserva tal cual.
5. `#por-horas`: nueva tarjeta "Cuidadoras por horas" en la cuadrícula de servicios, antes de "Turnos de 12 horas", con el mismo estilo e icono de reloj de la línea actual. Descripción exacta: "Servicio flexible de cuidado y acompañamiento a domicilio para adultos mayores, adaptado a las necesidades de cada familia."; no se añaden precios ni condiciones.
6. Desfase del encabezado: clase `scroll-mt-24` en cada elemento con ancla (no cambia el aspecto).
7. Desplazamiento suave y apertura directa: un pequeño efecto en la página que, al cargar o cambiar el hash, busca el elemento y hace `scrollIntoView({ behavior: "smooth" })` (instantáneo si el usuario prefiere movimiento reducido), con reintento breve tras la hidratación para URLs abiertas desde Google Ads, pestaña nueva o recarga.

## No se toca
Diseño, textos, otras páginas, rutas, `FloatingWhatsApp.tsx`, `src/lib/googleAds.ts`, etiqueta gtag ni la conversión AW-18197430103/6KNdCIfpi60dENf-muVD. Sin dependencias nuevas. Sin publicar.

## URLs para Google Ads
- https://serviciosmedicosmb.com/cuidadora-adulto-mayor#turnos-12-horas
- https://serviciosmedicosmb.com/cuidadora-adulto-mayor#turnos-24-horas
- https://serviciosmedicosmb.com/cuidadora-adulto-mayor#servicios
- https://serviciosmedicosmb.com/cuidadora-adulto-mayor#preguntas-frecuentes
- https://serviciosmedicosmb.com/cuidadora-adulto-mayor#contacto
- https://serviciosmedicosmb.com/cuidadora-adulto-mayor#por-horas

## Validación
Navegador a 390 px, 768 px y 1280 px: abrir cada URL con ancla en carga directa y recarga, comprobar que el título queda visible bajo el encabezado, y que el botón de WhatsApp sigue abriendo el número correcto y disparando la conversión existente una sola vez. Compilación y TypeScript.
