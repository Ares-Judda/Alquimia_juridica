# Alquimia Jurídica — Abogados y Peritos

Plataforma institucional de servicios jurídicos, peritajes, formación y publicaciones. Su identidad editorial combina azul institucional, marfil, dorado, temas claro y oscuro y movimiento progresivo accesible.

## Requisitos

- Node.js 24 LTS recomendado (el rango declarado admite Node 22.13+ de la rama 22 y Node 24 o superior; CI usa 24).
- npm, Git y acceso a npm y Google Fonts para una instalación/compilación nueva.
- Chromium de Playwright para pruebas de navegador. No se requiere una base de datos.

## Desarrollo local (PowerShell)

```powershell
npm ci
Copy-Item .env.example .env.local  # Solo si .env.local no existe.
npm run dev
```

Abrir <http://localhost:3000>. El formulario solo simula solicitudes en desarrollo con `CONTACT_DEV_MOCK=true`. No utilizar datos reales en las pruebas. No versionar `.env.local` ni compartir las claves.

## Comandos

| Comando | Propósito |
|---|---|
| `npm run dev` | Servidor local. |
| `npm run typecheck` | Genera tipos de rutas y valida TypeScript. |
| `npm run lint` | ESLint sin advertencias. |
| `npm run test:seo` | 11 comprobaciones del SEO técnico. |
| `npm run test:unit` | Vitest; funciones puras y contacto con proveedores simulados. |
| `npm run build` | Compilación de producción. |
| `npm run start` | Ejecuta la compilación de producción. |
| `npm run validate` | Tipos, lint, SEO, Vitest y build. |
| `npm run test:e2e` | Navegación y flujos de usuario. |
| `npm run test:a11y` | Auditoría automatizada de accesibilidad. |
| `npm run test:browser` | Todas las pruebas de navegador. |
| `npm run validate:all` | Validación más navegador. |
| `npm run audit:prod` | Auditoría de dependencias de producción con umbral alto. |

Antes de las pruebas de navegador: `npx playwright install chromium`. Playwright inicia su propio servidor de desarrollo en el puerto 3100 con datos ficticios y credenciales vacías. No iniciar ese servidor manualmente. `npm run audit:prod` requiere conexión a npm y no sustituye la revisión de los avisos de todas las dependencias.

## Organización

```text
src/
  app/           Rutas, layouts, API y metadatos de Next.js
  components/    Navegación, experiencia global y SEO compartido
  config/        Identidad SEO y encabezados HTTP
  content/       Catálogos y contenido editorial tipados
  features/      Home, servicios, contacto, formación, publicaciones, institución
  lib/           Funciones reutilizables de búsqueda y SEO
public/          Recursos gráficos utilizados por la aplicación
tests/           Pruebas unitarias, E2E y accesibilidad
docs/            Arquitectura, seguridad, operación y trazabilidad
.github/         CI y propuestas de actualización de dependencias
scripts/         Comprobaciones SEO
```

## Documentación vigente

- [Arquitectura y convenciones](docs/architecture.md)
- [Seguridad y privacidad](docs/security.md)
- [Operación y publicación](docs/operations.md)
- [Criterios de aceptación](docs/quality/acceptance.md)
- [Evidencia de la revisión](docs/quality/refactor-validation.md)
- [Migración desde la entrega anterior](docs/migration.md)
- [Inventario completo de cambios](docs/inventory.md)
- [Historial de desarrollo](docs/history/README.md)

## Estado de publicación

El código está consolidado para validación local. La entrega no equivale a una auditoría externa, una certificación de seguridad o WCAG, ni autorización para desplegar. La publicación queda condicionada a una instalación limpia, CI verde, revisión de contenido y derechos de uso, credenciales oficiales, aviso de privacidad, protección contra abuso y mediciones de rendimiento. No se han realizado envíos reales ni cambios en GitHub desde esta revisión.
