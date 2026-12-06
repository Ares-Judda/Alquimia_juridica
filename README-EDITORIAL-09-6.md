# Alquimia Jurídica — 09.6 / Editorial Shell & Professional Profile

Parche incremental sobre fase 09.5, con la integración histórica, temas y hotfix de navegación anteriores. No sustituye el repositorio entero. Conserva el escudo, contenido curricular, fotografía original, cuatro mega menús, navegación por teclado, cierre Escape/fuera del menú, selector de tema, enlaces de consulta, API, SEO y animaciones globales. No requiere dependencias nuevas.

## Cambios
- Navbar flotante y sticky, con una sola fila, cápsula de navegación, acciones circulares, paneles separados y bordes orgánicos. La antigua barra auxiliar se elimina para evitar duplicación; Equipo y Contacto siguen disponibles en menú y footer.
- Footer: CTA de consulta en un panel editorial azul noche, enlaces abiertos sobre la superficie del tema, botón Volver arriba.
- Equipo: perfil editorial con fotografía original sin recorte de proporción, etiquetas de disciplinas, acceso a trayectoria y consulta. Los cuatro grupos curriculares aparecen completos, en orden, sin acordeones. Se conserva la advertencia de vigencia no verificada. Las áreas jurídica y pericial también reciben acabados diferenciados.
- Se ajusta la variable de altura de cabecera para mantener visibles los destinos de navegación por anclas.

## Instalación
1. Detener `npm run dev`.
2. Copiar `src` y `tests` dentro del proyecto. Revisar diferencias si hubo ediciones locales.
3. `npm run dev`, revisar `/nosotros/equipo` y el navbar/footer en ambos temas, desde 320px a escritorio.
4. Detener dev y ejecutar `npm run validate`.
5. `npx playwright test tests/e2e/editorial-shell.spec.ts tests/e2e/premium-navigation.spec.ts tests/e2e/theme-motion.spec.ts`.

Validaciones del parche: análisis sintáctico TypeScript y CSS e importaciones locales; no compilación integral ni ejecución de Playwright en el repositorio real. No se verifican credenciales ni vigencia del currículum.

Commit sugerido: `feat: unificar navegación, footer y perfiles con el diseño editorial premium`
