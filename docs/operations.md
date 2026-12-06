# Operación y publicación

## Configuración

Copiar `.env.example` a `.env.local` solo en una instalación sin archivo previo. Usar el gestor de secretos del hosting en producción. Todas las variables se mantienen sin `NEXT_PUBLIC_`.

| Variable | Uso |
|---|---|
| CONTACT_DEV_MOCK | `true` en desarrollo para simulación; `false` en producción. |
| CONTACT_SITE_ORIGIN | Origen exacto, HTTPS en producción, sin slash final. |
| RESEND_API_KEY | Clave privada del proveedor de correo. |
| CONTACT_FROM_EMAIL | Remitente de dominio verificado. |
| CONTACT_TO_EMAIL | Buzón institucional. |
| CONTACT_TURNSTILE_SITE_KEY | Clave pública del widget, enviada explícitamente a la UI. |
| CONTACT_TURNSTILE_SECRET_KEY | Clave privada de verificación. |
| CONTACT_PRIVACY_URL | Aviso aprobado y publicado, ruta local o HTTPS. |
| CONTACT_WHATSAPP_NUMBER | Número oficial internacional solo dígitos, opcional. |
| SEO_SITE_URL | Dominio canónico HTTPS. |
| SEO_ALLOW_INDEXING | `false` hasta autorizar indexación. |

Las variables SEO utilizadas por páginas estáticas deben estar configuradas durante `npm run build`; recompilar cuando cambien. Contacto lee su configuración en servidor al atender solicitudes. Ningún proveedor se configura automáticamente por esta entrega.

## Integración continua

El workflow de GitHub Actions ejecuta `npm ci`, validación estática, SEO, Vitest, build, auditoría de dependencias de producción y pruebas de navegador. Dependabot propone actualizaciones periódicas; no se habilita merge automático. Mantener protección de ramas según permisos del repositorio y exigir aprobación y checks verdes. Los reportes se conservan como artefactos de CI, no en Git. La auditoría de producción tiene umbral alto; revisar también hallazgos moderados y de desarrollo.

## Lanzamiento

1. Usar Node 24 LTS y ejecutar `npm ci`, `npx playwright install chromium`, `npm run validate:all`, `npm audit`.
2. Verificar la versión compilada con `npm run start`, ambas paletas, teclado, móvil, navegación dinámica y formularios deshabilitados sin configuración.
3. Aprobar textos, fotografía de archivo y credenciales; configurar dominio HTTPS, aviso, buzón, Turnstile, límites de abuso y políticas de seguridad.
4. Realizar una prueba controlada de envío en un entorno autorizado. Verificar recepción, no solo respuesta HTTP.
5. Medir Lighthouse móvil y escritorio, comprobar contrastes, lector de pantalla, zoom, Core Web Vitals y rastreo. Solo entonces activar SEO_ALLOW_INDEXING y recompilar. Enviar sitemap a Search Console.
6. Registrar versión, commit y configuración no secreta. Mantener la última compilación estable disponible para reversión.

No activar indexación ni envíos por defecto. La aplicación no incluye despliegue automático; el proveedor final se selecciona fuera de esta revisión. En caso de incidencia, desactivar contacto retirando configuración, revertir al commit estable y revisar el estado de proveedores sin exponer datos de clientes.
