# Alquimia Jurídica — Fase 01

Implementación inicial para el proyecto Next.js App Router creado previamente.

## Instalación
1. Extraer el ZIP y copiar `src` y `public` a la raíz del proyecto; aceptar reemplazar los tres archivos de `src/app`.
2. Instalar `lucide-react` si aún no está instalado: `npm install lucide-react`.
3. Ejecutar `npm run dev` y abrir http://localhost:3000.
4. Ejecutar `npx tsc --noEmit`, `npx eslint .` y `npm run build`.

## Alcance
- Header responsive, menú móvil y Hero Section.
- Tokens globales, Tailwind CSS, fuentes mediante next/font.
- Secciones de servicios, metodología, nosotros y contacto en versión preliminar, con anclas funcionales.
- No se incluyen formulario, agenda funcional, estadísticas o testimonios inventados. El botón de consulta lleva al bloque de contacto, que enlaza temporalmente al sitio anterior.
- El escudo es un recorte del recurso original y la fotografía del hero un recorte del prototipo elegido, ambos provisionales. Sustituir por recursos gráficos finales de alta resolución y logotipo oficial transparente antes de producción.
- No incluye package.json ni modifica la configuración existente. Requiere Tailwind CSS 4 y las dependencias del proyecto inicial. next/font descarga las fuentes durante la compilación.
- No se pudo ejecutar la compilación contra el proyecto local del usuario; verificar con los comandos indicados.
