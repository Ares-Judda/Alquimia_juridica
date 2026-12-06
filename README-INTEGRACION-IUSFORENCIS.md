# Integración IUSFORENCIS — actualización posterior a fase 09

## Aplicación
- Partir de develop con las fases 01–09 integradas y sin cambios pendientes. Crear `feature/legacy-content-integration`.
- Copiar `src`, `public`, `tests` al proyecto. Revisar diferencias de los archivos existentes si fueron editados localmente. No copiar dependencias, `.git`, configuraciones del proyecto antiguo ni archivos de entorno.
- No requiere paquetes nuevos. Ejecutar `npm run validate`, `npm run test:e2e`, `npm run test:a11y`.

## Cambios y procedencia
- `Home.jsx`: segmentación por públicos, ahora con enlaces reales y responsive.
- `About.jsx`, `JULY3.jpg`, `DirectorioAbogados.jsx`: perfil curricular de archivo en `/nosotros/equipo`, retrato original optimizado, antecedentes agrupados y enlace al contacto. No implica vigencia de cargos. Validar autorización de publicación de imagen y datos, y actualizar CV antes del lanzamiento. El directorio previo solo contenía un perfil; no se crea un directorio duplicado.
- `PeritajesDetalles.jsx`: antropología forense, balística forense y valuaciones, identificadas como disponibilidad por confirmar. Se enriquecen objetivos y ejemplos del resto de servicios, sin prometer certeza absoluta. Se conserva acústica forense. La búsqueda incluye alcance y objetivos; el contacto y sitemap se derivan del catálogo.
- `Decalogo.jsx`: síntesis de los diez principios en la ficha existente; no se reproduce el texto literal.
- `Specialties.jsx`: orientación sobre consumo y asuntos laborales, sin afirmar que las autoridades históricas siguen vigentes. Se conserva el orden de servicios jurídicos y los identificadores de contacto.

## Excluido o pendiente
- No migrar testimonios sin comprobación, contactos históricos, cobertura nacional, cargos actuales, acreditaciones vigentes ni video externo sin revisión. No publicar grafología laboral o análisis de dibujos como instrumentos diagnósticos/forenses. No habilitar tienda, pagos o comercialización de reactivos sin un alcance confirmado. No migrar enlaces institucionales obsoletos ni duplicar módulos actuales.
- El contenido curricular histórico se muestra en la página de equipo; si no está autorizado para publicarse, retirar `<LegacyProfessionalProfile />` de `src/app/nosotros/equipo/page.tsx` y no copiar la foto. Confirmar disponibilidad de servicios antes de activar indexación.
- Los archivos actualizados usan imports relativos para no depender de la variante del alias `@/` de tu tsconfig. Revisar especialmente los archivos reemplazados.
- La actualización se basó en los ZIP de las nueve fases, no en el estado remoto ni en cambios locales posteriores. No modifica layout, hero, SEO, script de SEO, package.json, next.config ni workflow. Las pruebas E2E y el build completo deben correr en tu entorno.

## Rutas a revisar
`/`, `/nosotros/equipo`, `/peritajes`, `/peritajes/antropologia-forense`, `/peritajes/balistica-forense`, `/peritajes/valuaciones`, `/publicaciones/decalogo-del-perito`. Con indexación configurada y activa, sitemap incluye las tres rutas nuevas (22 públicas previstas). En desarrollo permanece vacío.
