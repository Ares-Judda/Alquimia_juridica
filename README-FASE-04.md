# Alquimia Jurídica — Fase 04

## Instalación
Requiere las fases 01, 02 y 03. Detener el servidor. Copiar la carpeta `src` sobre la del proyecto existente y reemplazar los archivos coincidentes. No borrar otros archivos ni modificar las dependencias. Ejecutar `npm run dev`.

## Rutas
- `/`: sección institucional editorial renovada.
- `/nosotros`: identidad, misión, visión, principios y trayectoria digital.
- `/nosotros/equipo`: áreas profesionales y perfiles preparados para datos reales.

El menú Nosotros lleva a su página; el equipo es accesible desde Nosotros y el footer. Se reutilizan los recursos gráficos de la fase 03. No requiere nuevas dependencias ni base de datos.

## Actualizar contenido
Editar `src/content/institutional.ts`. El arreglo `professionals` comienza vacío deliberadamente: no hay datos personales o credenciales confirmados. Agregar únicamente registros reales y autorizados con `id`, `name`, `role`, `area` (`legal` o `forensic`), `biography`, `specialties`, y opcionalmente `credentials` y `portrait`. Para retratos, crear `public/images/team/`, guardar allí las imágenes autorizadas y usar una ruta local como `/images/team/nombre.webp`. Sin fotografía, se presenta un icono neutral. No publicar datos que no estén autorizados. Misión, visión y principios son propuestas editoriales a revisar antes de publicar; la trayectoria no contiene fechas ni cifras de experiencia no verificadas.

## Pruebas
- Abrir `/`, `/nosotros` y `/nosotros/equipo` y comprobar navegación, menú móvil, enlaces de servicios y contacto.
- Verificar los dos recursos gráficos de fase 03 y el diseño a 360, 768 y 1440 px.
- Ejecutar `npx tsc --noEmit`, `npx eslint .` y `npm run build`.
- Los botones de contacto mantienen el bloque existente; no se añade un sistema de citas.

No se ha ejecutado el proyecto Next.js completo en el entorno local del usuario.
