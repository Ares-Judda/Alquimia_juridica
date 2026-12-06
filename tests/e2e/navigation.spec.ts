import { test, expect } from "@playwright/test";

test("las páginas principales responden y presentan contenido", async ({ page }) => {
  test.setTimeout(120_000);
  for (const route of ["/", "/servicios", "/peritajes", "/nosotros", "/nosotros/equipo", "/capacitacion", "/publicaciones", "/contacto"]) {
    const response = await page.goto(route);
    expect(response?.status(), route).toBe(200);
    await expect(page.locator("main h1")).toBeVisible();
  }
});

test("busca una especialidad y abre su ficha", async ({ page }) => {
  await page.goto("/peritajes");
  await page.getByRole("searchbox", { name: "Buscar especialidad" }).fill("GRAFOSCOPIA");
  await expect(page.getByRole("heading", { name: "Grafoscopía", exact: true })).toBeVisible();
  await page.getByRole("link", { name: "Conocer Grafoscopía", exact: true }).click();
  await expect(page).toHaveURL(/\/peritajes\/grafoscopia$/);
  await expect(page.getByRole("heading", { level: 1, name: "Grafoscopía" })).toBeVisible();
});

test("muestra y restablece el estado sin resultados", async ({ page }) => {
  await page.goto("/publicaciones");
  await page.getByRole("searchbox", { name: "Buscar publicación" }).fill("zzzzzzzz");
  await expect(page.getByRole("heading", { name: "No encontramos publicaciones" })).toBeVisible();
  await page.getByRole("button", { name: "Restablecer filtros" }).click();
  await expect(page.getByRole("heading", { name: "Decálogo del perito" })).toBeVisible();
});

test("menú móvil accesible mediante teclado", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const toggle = page.getByRole("button", { name: "Abrir menú" });
  await toggle.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("navigation", { name: "Navegación móvil" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(toggle).toBeFocused();
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
});

test("ruta inexistente presenta la página personalizada", async ({ page }) => {
  const response = await page.goto("/ruta-inexistente-fase-09");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1, name: "Página no encontrada." })).toBeVisible();
});
