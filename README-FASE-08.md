# Alquimia Jurídica — Fase 08: SEO técnico

Actualización incremental para el proyecto Next.js con las fases 01–07 incorporadas. No requiere nuevas dependencias. No sustituye `package.json`, `next.config.ts`, `globals.css`, `hero-section.tsx`, los componentes de contacto ni `/api/contact`.

## Instalación

1. Integra la fase 07 en `develop` y confirma que no hay cambios sin guardar: `git status`.
2. `git switch develop`; `git pull --ff-only origin develop`; `git switch -c feature/technical-seo`.
3. Copia `src/`, `public/`, `scripts/`, `seo.env.example` y, si deseas guardar esta guía, `README-FASE-08.md` a la raíz del proyecto. Compara las diferencias antes de reemplazar archivos si hiciste modificaciones propias. Se actualizan los 11 archivos `page.tsx` existentes y `layout.tsx`. El layout incluye explícitamente `data-scroll-behavior="smooth"`, conserva los tipos y fuentes originales. El Hero no se modifica, por lo que se conserva `loading="eager"` si ya lo añadiste. Si existe un `favicon.ico` de Next.js en `src/app`, reemplázalo por el incluido. Evita duplicar los archivos robots, sitemap o iconos con otras convenciones equivalentes.
4. Agrega estas dos líneas a `.env.local`, **sin eliminar la configuración de contacto**:

```dotenv
SEO_SITE_URL=
SEO_ALLOW_INDEXING=false
```

5. Reinicia `npm run dev` y verifica las páginas. No es necesario activar las variables todavía.

## Pruebas

```powershell
node scripts/check-seo.mjs
npx tsc --noEmit
npx eslint .
npm run build
```

El script usa TypeScript (dependencia de desarrollo del proyecto), Node.js y los archivos de contenido. No depende de red ni instala paquetes. Comprueba la configuración, rutas, metadatos, robots, sitemap y JSON-LD. La prueba de integración de Next.js y la revisión de HTML en navegador son complementarias, no se sustituyen por este script.

- `/`: title y descripción de inicio; favicon institucional.
- `/peritajes/grafoscopia`: title específico y breadcrumb visible.
- `/publicaciones/decalogo-del-perito`: tipo Open Graph article.
- `/contacto?area=forensic&specialty=grafoscopia`: verifica la preselección anterior y, cuando se configura dominio, una canónica sin parámetros.
- `/robots.txt`: permite rastreo de páginas públicas y excluye `/api/`. Antes de la publicación no anuncia el sitemap.
- `/sitemap.xml`: sin URLs en desarrollo o si la indexación está desactivada, intencionalmente.
- `/images/seo/social-preview.jpg`: vista previa social de 1200 × 630.
- `/ruta-inexistente` y `/peritajes/no-existe`: interfaz 404. Next.js puede responder 200 en una respuesta ya transmitida (streaming); comprobar además que la página no se indexe.
- Revisa en código fuente/DevTools los metadatos y `noindex`. No se emiten canónicas ni URLs absolutas de redes sociales cuando no hay dominio.

## Activación de producción (solo después de aprobación)

En las variables de entorno **del entorno de producción**, establece `SEO_SITE_URL` con el origen HTTPS real (sin ruta, parámetros ni puerto) y `SEO_ALLOW_INDEXING=true`. No uses dominios ficticios. El modo de desarrollo siempre aplica noindex y Vercel preview/development también lo aplica si `VERCEL_ENV` está disponible. En otros proveedores, conserva `SEO_ALLOW_INDEXING=false` en las vistas previas. Protege ambientes privados con autenticación: noindex y robots.txt no son medidas de control de acceso.

Vuelve a compilar/desplegar tras cambiar estas variables (los archivos de metadatos pueden generarse durante el build). Confirma que las 19 URLs vigentes respondan correctamente en el dominio, que el sitemap liste URLs oficiales sin duplicados y que las páginas publicables permitan indexación. Si agregas nuevas páginas de contenido, sus slugs se incorporan automáticamente desde los archivos de datos; si agregas nuevas rutas estáticas, actualiza `src/lib/seo/routes.ts`.

Comprueba las etiquetas canónicas de cada página, Open Graph, Twitter y el JSON-LD de Organization/WebSite (Home) y BreadcrumbList (fichas y equipo). La imagen social es común a todas las páginas, con títulos/descripciones individuales. No se agrega LocalBusiness ni se inventan direcciones, teléfonos, calificaciones, horarios, fechas de fundación o lastmod. La composición social reutiliza el fondo ilustrativo y el escudo de fase 03.

Una vez publicado, registra/verifica la propiedad en Google Search Console, envía `sitemap.xml` y revisa cobertura y errores. La indexación y las posiciones no están garantizadas por esta implementación. Para los dos sitios históricos, investiga si sus proveedores permiten redirecciones 301 URL por URL al dominio nuevo; si no, planifica enlaces visibles al nuevo sitio con el propietario. No se han configurado redirecciones remotas ni se han modificado los sitios antiguos.

## Commit sugerido

```powershell
git add src public scripts seo.env.example README-FASE-08.md
git diff --cached --stat
git commit -m "feat: implementar SEO técnico y metadatos de Alquimia Jurídica"
git push -u origin feature/technical-seo
```

No incluyas `.env.local`. Si no copiaste este README al proyecto, omítelo de `git add`. Abre el PR hacia `develop` después de validar.

## Validación de entrega

11 comprobaciones automatizadas de lógica SEO pasaron sobre una copia acumulada de los ZIP 01–08. Se verificó sintaxis de 21 archivos TS/TSX y sus importaciones locales. No se ejecutó el build real de Next.js, ESLint del proyecto, Lighthouse ni un despliegue, ya que no se dispone de la instalación local del usuario. La configuración final de hosting, privacidad y datos de contacto sigue pendiente. Los cambios manuales del usuario no están presentes en los ZIP de referencia: revisar diferencias al integrar.

Referencias: https://nextjs.org/docs/app/getting-started/metadata-and-og-images ; https://nextjs.org/docs/app/api-reference/functions/generate-metadata ; https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap ; https://nextjs.org/docs/app/api-reference/file-conventions/metadata/robots ; https://developers.google.com/search/docs/appearance/structured-data/organization ; https://developers.google.com/search/docs/crawling-indexing/block-indexing
