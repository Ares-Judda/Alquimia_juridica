import { expect, test } from "@playwright/test";

const routes = ["/", "/servicios", "/peritajes", "/peritajes/valuaciones", "/nosotros", "/nosotros/equipo", "/capacitacion", "/capacitacion/curso-dactiloscopia-2009", "/publicaciones", "/publicaciones/decalogo-del-perito", "/contacto", "/ruta-inexistente"];

test("respeta el sistema inicialmente y conserva el tema elegido al navegar y recargar", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light", reducedMotion: "reduce" });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const root = page.locator("html");
  const toggle = page.getByRole("button", { name: "Tema oscuro" });
  await expect(root).toHaveAttribute("data-theme", "light");
  await expect(toggle).toHaveAttribute("aria-pressed", "false");
  const lightHeader = await page.locator("header").evaluate(el => getComputedStyle(el).backgroundColor);
  await toggle.focus();
  await page.keyboard.press("Space");
  await expect(root).toHaveAttribute("data-theme", "dark");
  await expect(toggle).toHaveAttribute("aria-pressed", "true");
  await expect.poll(() => page.locator("header").evaluate(el => getComputedStyle(el).backgroundColor)).not.toBe(lightHeader);
  await page.getByRole("navigation", { name: "Navegación principal" }).getByRole("button", { name: "Peritajes", exact: true }).click();
  await page.locator("#desktop-panel-forensic").getByRole("link", { name: "Ver catálogo pericial" }).click();
  await expect(page).toHaveURL(/\/peritajes$/);
  await expect(root).toHaveAttribute("data-theme", "dark");
  await page.reload();
  await expect(root).toHaveAttribute("data-theme", "dark");
  await toggle.click();
  await expect(root).toHaveAttribute("data-theme", "light");
  await page.reload();
  await expect(root).toHaveAttribute("data-theme", "light");
});

test("el sistema oscuro se adopta sin elección guardada", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/contacto");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(page.locator("html")).toHaveCSS("color-scheme", "dark");
  await page.emulateMedia({ colorScheme: "light" });
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});

test("todas las familias de rutas mantienen el tema y no desbordan en móvil", async ({ page }) => {
  test.setTimeout(180_000);
  await page.emulateMedia({ colorScheme: "dark", reducedMotion: "reduce" });
  await page.setViewportSize({ width: 320, height: 780 });
  for (const route of routes) {
    await page.goto(route);
    await expect(page.locator("main h1").first()).toBeVisible();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    const dimensions = await page.evaluate(() => ({ width: document.documentElement.clientWidth, scroll: document.documentElement.scrollWidth }));
    expect(dimensions.scroll, route).toBeLessThanOrEqual(dimensions.width + 1);
    await expect(page.getByRole("button", { name: "Tema oscuro" })).toBeVisible();
  }
});

test("la iluminación sigue al puntero y el progreso responde al scroll", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light", reducedMotion: "no-preference" });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/peritajes");
  const card = page.locator(".catalog-card").first();
  await card.scrollIntoViewIfNeeded();
  await card.hover({ position: { x: 40, y: 40 } });
  await expect(card).toHaveAttribute("data-pointer-active", "");
  const before = await card.evaluate(el => (el as HTMLElement).style.getPropertyValue("--pointer-x"));
  await card.hover({ position: { x: 100, y: 45 } });
  await expect.poll(() => card.evaluate(el => (el as HTMLElement).style.getPropertyValue("--pointer-x"))).not.toBe(before);
  await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" }));
  await expect.poll(() => page.locator(".reading-progress > div").evaluate(el => Number((el as HTMLElement).style.transform.match(/scaleX\(([^)]+)\)/)?.[1] ?? 0))).toBeGreaterThan(.98);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator(".reading-progress")).toBeHidden();
  await expect(page.locator("[data-pointer-active]")).toHaveCount(0);
});
