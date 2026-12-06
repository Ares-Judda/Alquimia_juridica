# Migración a la copia consolidada

El ZIP contiene el árbol de archivos fuente completo, no un parche. Se generó a partir del ZIP proporcionado por el propietario y no de una rama remota. Los archivos sin cambios también están incluidos. Consulta `docs/inventory.md` para movimientos, eliminaciones y adiciones.

## Importante: no eliminar el historial Git ni secretos locales

Conservar `.git/` de la carpeta original, `.env.local` y cualquier otro archivo privado de configuración que ya exista. El ZIP no los incluye deliberadamente. `node_modules/`, `.next/`, `next-env.d.ts`, `*.tsbuildinfo`, `playwright-report/` y `test-results/` son regenerables y no forman parte del código fuente. No copiar las dependencias de Windows a otro sistema.

## Sustitución segura (Windows)

1. Detener el servidor y hacer una copia de respaldo del directorio. Ejecutar `git status` y confirmar/guardar cambios no versionados. Crear una rama `refactor/project-consolidation` desde tu versión actual.
2. Extraer el ZIP en una carpeta nueva. Conservar el proyecto original como respaldo; trasladar únicamente el `.git` original y los `.env*` privados si decides usar la nueva carpeta como directorio de trabajo. No sobrescribir `.env.example` de esta entrega con una plantilla antigua.
3. Alternativamente, copiar el árbol del ZIP sobre el proyecto original y eliminar **solo** los archivos fuente señalados como eliminados o movidos en el inventario. No usar un comando de borrado global sin revisar.
4. `npm ci` (con acceso a internet), `npx playwright install chromium`, `npm run validate:all`, `npm audit`.
5. Comparar visualmente todas las páginas en claro y oscuro. Confirmar los datos y configuración. Revisar `git status`, `git diff --stat`, `git diff` y el contenido de cualquier archivo de configuración antes del commit.

El lockfile fue actualizado de forma conservadora desde las versiones ya bloqueadas: se agregó Zod como dependencia directa y se retiró el grafo exclusivo de Motion, sin cambiar versiones del resto. La comparación del lock y el manifiesto pasó, pero la instalación limpia requiere verificación online. Si npm ci falla por dependencias opcionales o peers, conservar el lock y revisar el diagnóstico antes de modificar versiones; no usar --force ni borrar el lock como primera medida.

Commit sugerido: `refactor: consolidar arquitectura, seguridad, pruebas y documentación del proyecto`.
