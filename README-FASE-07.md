# Fase 07 — Centro de contacto y atención profesional

Actualización incremental para las fases 01–06. Mantiene `layout.tsx`, `globals.css`, `hero-section.tsx`, `next.config.ts` y el lockfile intactos. El CTA anterior del hero y otros enlaces a `/#contacto` siguen funcionando: conducen al nuevo CTA del Home. La navegación principal, footer y fichas de servicios enlazan directamente a `/contacto`. Si personalizaste archivos coincidentes, revisa las diferencias antes de reemplazarlos.

## 1. Instalación

Desde la raíz del proyecto, en una rama basada en develop que incluya las fases anteriores:

```powershell
npm install zod@^4
```

Copia la carpeta `src` al proyecto. Copia `contact.env.example` a la raíz como plantilla sin secretos. Si ya tienes `.env.local`, agrega las variables sin reemplazar las existentes. Si no existe, puedes ejecutar `Copy-Item contact.env.example .env.local`.

## 2. Prueba local sin enviar correo

```dotenv
CONTACT_DEV_MOCK=true
CONTACT_SITE_ORIGIN=http://localhost:3000
```

Reinicia `npm run dev` y abre `http://localhost:3000/contacto`. Usa exclusivamente datos ficticios, por ejemplo «Persona Prueba», `prueba@example.com` y «Solicito información sobre los servicios periciales». Selecciona un área y acepta la prueba. La API responderá que no se envió ningún correo. Este modo está condicionado por `NODE_ENV=development`; no funciona en `npm run build` + `npm run start` ni en producción. El origen debe coincidir exactamente con el navegador. No hay persistencia local ni registros de solicitudes en esta implementación.

## 3. Configuración de envíos reales

- Crear una cuenta de Resend, verificar el dominio de envío y crear una API key con permisos de envío. Usar un remitente de ese dominio y el buzón oficial de recepción. Documentación: https://resend.com/docs/api-reference/emails/send-email
- Crear un widget Turnstile en Cloudflare con el hostname autorizado. Configurar su clave pública y secreta. Se verifica el token, hostname y acción `contact` en el servidor. Documentación: https://developers.cloudflare.com/turnstile/get-started/server-side-validation/
- Publicar y validar con el responsable el aviso de privacidad antes de habilitar envíos. Configurar una URL HTTPS o ruta propia publicada. Informar también del uso de proveedores, conservación y canales de derechos que correspondan. No se incluye un aviso jurídico ficticio ni se garantiza cumplimiento normativo. No solicitar expedientes o datos sensibles mediante el formulario.
- Confirmar el teléfono oficial de WhatsApp, si se requiere. Solo dígitos, incluido el código de país. Se abre una conversación con mensaje genérico; no se transfieren los datos del formulario.

Variables en el entorno de despliegue:

```dotenv
CONTACT_DEV_MOCK=false
CONTACT_SITE_ORIGIN=https://TU-DOMINIO-REAL
RESEND_API_KEY=
CONTACT_FROM_EMAIL=
CONTACT_TO_EMAIL=
CONTACT_TURNSTILE_SITE_KEY=
CONTACT_TURNSTILE_SECRET_KEY=
CONTACT_PRIVACY_URL=
CONTACT_WHATSAPP_NUMBER=
```

Completar con valores reales. Sin los valores obligatorios el endpoint devuelve 503 y el botón permanece deshabilitado. WhatsApp es opcional. No publicar las claves en Git ni usar prefijo `NEXT_PUBLIC_` para los secretos. La clave pública del widget se transmite explícitamente al componente. La integración real requiere un despliegue que soporte Route Handlers de Next.js; no es compatible con exportación estática pura.

El proveedor de correo acepta la solicitud de envío; eso no confirma recepción en el buzón. Ante un timeout, comprobar el proveedor antes de reintentar. Se utiliza correo en texto plano, destinatario fijo del servidor y Reply-To del visitante. Los mensajes pueden existir en el proveedor y en el buzón, aunque esta aplicación no usa base de datos. Definir retención y acceso del personal antes de producción.

## 4. Pruebas de aceptación

| Caso | Resultado esperado |
|---|---|
| `/contacto` | Formulario responsive y canales configurados |
| `/peritajes/grafoscopia` → Solicitar información | Área pericial y grafoscopía preseleccionadas |
| `/servicios` → Solicitar información | Área jurídica y servicio preseleccionados |
| `/contacto?area=invalid&specialty=invalid` | Área general, sin especialidad |
| Cambiar área del formulario | Se restablece la especialidad |
| Correo inválido o mensaje corto | No se envía |
| Consentimiento no marcado | No se envía |
| Modo local con datos ficticios válidos | Confirmación explícita de simulación |
| POST sin origen autorizado | 403 si está habilitado |
| POST con tipo distinto a JSON | 415 si origen autorizado |
| POST mayor a 16 KiB | 413 si origen autorizado |
| POST con especialidad de otra área o honeypot completo | 400 |
| Producción sin credenciales | 503, sin envío |
| Turnstile inválido o repetido en modo real | 403 |
| Error de proveedor | Mensaje de error sin mostrar detalles internos |

```powershell
npx tsc --noEmit
npx eslint .
npm run build
```

No se ha ejecutado build completo ni llamadas reales a Resend/Turnstile desde el entorno de generación. No se ha podido instalar Zod allí debido a falta de resolución DNS del registro npm. La validación de sintaxis y las comprobaciones locales de configuración no reemplazan las pruebas de integración. Antes de publicar, añade límites de solicitudes en el hosting/CDN para `/api/contact`, supervisión sin datos personales y verifica los escenarios reales con un buzón de prueba. Turnstile, el honeypot, los límites de tamaño y la verificación de origen reducen el abuso, pero no garantizan eliminarlo. No se implementó rate limiting distribuido, agenda ni expedientes.

## 5. Commit sugerido

```powershell
git add src package.json package-lock.json contact.env.example
git diff --cached --stat
git commit -m "feat: implementar centro de contacto y solicitudes de atención profesional"
git push -u origin feature/contact-center
```

Incluir el README de fase si lo conservas en el proyecto. Nunca agregar `.env.local`.
