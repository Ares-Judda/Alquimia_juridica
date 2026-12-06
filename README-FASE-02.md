# Alquimia Jurídica — Fase 02

Parche incremental para el proyecto inicial (Next.js App Router, TypeScript, Tailwind y Lucide). Copiar `src/` sobre la carpeta `src/` del proyecto. Reemplazar los archivos coincidentes. No sustituye `package.json`, `next.config.ts` ni las imágenes existentes. No requiere dependencias adicionales.

## Rutas
- `/servicios`: 4 grupos jurídicos.
- `/peritajes`: 7 especialidades con búsqueda y categorías.
- `/peritajes/[slug]`: fichas individuales con metadatos y generación estática.

## Validación local
1. `npm run dev`.
2. Revisar inicio, menú, botones, catálogo y fichas. Buscar `firmas`, seleccionar categorías, probar una búsqueda sin resultados y restablecer filtros. Revisar móvil y teclado.
3. Probar `/peritajes/no-existe` (debe mostrar una página no encontrada).
4. Ejecutar `npx tsc --noEmit`, `npx eslint .` y `npm run build`.

## Contenido pendiente
El contenido parte del sitio histórico https://serviciosjuridicopericiales.es.tl/B-I-E-N-V-E-N-I-D-O-S.htm, con descripciones generales nuevas. Validar la oferta vigente, alcances y canales de contacto antes de publicar. Se omite grafología de esta primera entrega: no confundirla con grafoscopía ni presentar inferencias de personalidad como evidencia científica. Los productos, eventos, formularios y citas se abordarán después. No se envían solicitudes reales: los botones conducen al bloque de contacto existente. No se modifica la imagen provisional del hero.

Se revisaron los archivos del parche; no se ejecutó una compilación con las dependencias de la aplicación local.
