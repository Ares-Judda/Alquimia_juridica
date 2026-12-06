# Alquimia Jurídica — Fase 06

## Instalación
Sobre las fases 01–05 y las correcciones LCP/scroll, copiar únicamente `src/` de esta actualización. No se modifican `layout.tsx`, `globals.css`, `hero-section.tsx`, las dependencias ni los recursos gráficos. Revisar diferencias si existen modificaciones locales en header, footer, navegación o Home. No requiere nuevas dependencias.

## Rutas
- `/publicaciones`: catálogo con búsqueda y categorías.
- `/publicaciones#biblioteca`: cuatro enlaces de consulta institucional.
- `/publicaciones/decalogo-del-perito`
- `/publicaciones/microlofoscopia-archivo`
- `/publicaciones/consulta-de-legislacion`
- `/publicaciones/no-existe`: debe mostrar 404.

## Contenido
`src/content/publications.ts`: fichas editoriales breves, con atribución y fuente, no reproducción de artículos. No hay fechas inventadas ni afirmaciones de vigencia. Revisar con el despacho antes de publicar. El artículo de microlofoscopía se presenta como archivo y no como consenso científico. Tecnología forense está preparada como categoría sin publicaciones porque no se recuperó su contenido original. Los portales de Diputados y DOF no pudieron abrirse directamente desde el entorno de consulta; confirmar disponibilidad desde el navegador.

## Pruebas
- Buscar `huellas`, `microlofoscopia`, `ETICA`, y combinar categoría con búsqueda; probar vacío y restablecer.
- Abrir fichas, enlaces de origen, biblioteca y rutas inexistentes.
- Verificar encabezado a 375, 768, 1280 y 1500 px. El menú compacto se conserva hasta 1500 px para evitar desbordamiento; el resto de rutas sigue disponible.
- `npx tsc --noEmit`, `npx eslint .`, `npm run build`.
- Validar manualmente que las advertencias LCP y scroll anteriores no reaparecen.

## Git
Crear `feature/legal-library` desde develop actualizado, si la rama anterior ya se integró. Commit sugerido: `feat: incorporar biblioteca jurídica y revista digital`.
