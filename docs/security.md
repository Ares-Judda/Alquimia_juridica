# Seguridad y privacidad

## Controles implementados

| Riesgo | Control actual | Límite / verificación |
|---|---|---|
| Entrada inválida | Esquema Zod estricto, límites de longitud y consistencia área/especialidad | Validación siempre en servidor; pruebas de casos límite. |
| Cuerpo excesivo | 16 KiB reales y comprobación de Content-Length | Configurar límites y tiempos en CDN/hosting. |
| Petición de origen externo | Comparación exacta del encabezado Origin y JSON | Origin no identifica usuarios ni detiene clientes automatizados. |
| Automatización | Honeypot, Turnstile verificado en servidor, hostname y action | Rate limiting distribuido pendiente de infraestructura. |
| Exposición de credenciales | Variables de entorno y módulos server-only | No versionar secretos; rotar si se expusieron previamente. |
| Error de proveedor | Timeout, mensajes genéricos, respuesta no-store | Aceptación del proveedor no garantiza entrega en buzón. |
| Inyección en correo | Texto plano, asunto fijo por área, email validado | No incorporar HTML de entrada. |
| Clickjacking y MIME | X-Frame-Options, X-Content-Type-Options | Verificar los encabezados en CDN y producción. |
| Datos personales | Consentimiento, aviso configurable, mensaje breve, sin adjuntos ni BD | El proveedor y buzón sí pueden almacenar datos. |
| Indexación de pruebas | Noindex por defecto, sitemap opt-in | Noindex/robots no son autenticación ni control de acceso. |

## Comportamiento seguro por defecto

Los correos reales están permitidos solo con NODE_ENV=production, configuración completa, mock desactivado y fuera de Vercel preview/development. En otros proveedores proteger previews y configurar CONTACT_DEV_MOCK=true o dejar las credenciales vacías. El modo local de simulación únicamente funciona en desarrollo y no invoca proveedores. El envío queda desactivado cuando falta la URL del aviso de privacidad. Un URL válido no prueba que el aviso esté publicado, aprobado o sea legalmente suficiente.

No se implementa un rate limiter en memoria porque no protege de manera consistente múltiples instancias ni entornos serverless. Antes de habilitar contacto real, configurar límites por IP y por volumen en el CDN/hosting, tamaño de petición, tiempo máximo y alertas de abuso. Evitar guardar texto de mensajes, tokens o datos personales en logs. Validar que Turnstile tenga el hostname exacto y que Resend use un dominio verificado. Mantener la política de retención de correo y acceso institucional documentada.

## Pendientes de lanzamiento

- Aprobar aviso de privacidad, datos del despacho, disponibilidad de servicios, acreditaciones y derechos sobre fotografías.
- Revisar CSP en modo Report-Only con Next/font, scripts de hidratación, GSAP y Turnstile; luego aplicar la política verificada. No aplicar una CSP que rompa la navegación o habilite innecesariamente scripts inseguros. HSTS solo tras comprobar HTTPS y subdominios.
- Auditoría de dependencias y secretos; pruebas de abuso y envío controlado con datos ficticios; revisión de registros del proveedor.
- Usar protección de acceso para entornos privados y previews. Configurar monitoreo, alertas y proceso de reversión.

## Referencias de ingeniería

- OWASP ASVS 5.0.0: https://owasp.org/projects/ASVS/ (referencia de controles, no certificación).
- OWASP Cheat Sheet Series: https://cheatsheetseries.owasp.org/ (validación, secretos y cabeceras).
- Next.js Production Checklist: https://nextjs.org/docs/app/guides/production-checklist
- Turnstile: https://developers.cloudflare.com/turnstile/get-started/server-side-validation/

No se afirma que la aplicación esté libre de vulnerabilidades o que cumpla íntegramente ASVS ni la legislación mexicana. El control de producción debe basarse en evidencia y una revisión específica del responsable del tratamiento de datos.
