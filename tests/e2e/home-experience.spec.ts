import { expect, test } from "@playwright/test";

test("el explorador de inicio permite navegar a las fichas existentes", async ({ page }) => {
  await page.goto("/");
  const explorer = page.getByRole("region", { name: /La evidencia, desde distintas perspectivas/ });
  await expect(explorer.getByRole("button", { name: /Documentos y firmas/ })).toHaveAttribute("aria-pressed", "true");
  await expect(explorer.getByRole("link", { name: /Grafoscopía/ })).toBeVisible();
  const category = explorer.getByRole("button", { name: /Identificación/ });
  await category.focus();
  await page.keyboard.press("Enter");
  await expect(category).toHaveAttribute("aria-pressed", "true");
  await expect(explorer.getByRole("link", { name: /Grafoscopía/ })).toHaveCount(0);
  await explorer.getByRole("link", { name: /Antropología forense/ }).click();
  await expect(page).toHaveURL(/\/peritajes\/antropologia-forense$/);
});

test("el inicio conserva sus anclas y no desborda en móvil con movimiento reducido", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.locator("#metodologia")).toBeVisible();
  await expect(page.locator("#contacto")).toBeVisible();
  await expect(page.getByRole("region", { name: "¿Qué podemos hacer por ti?" })).toBeVisible();
  const sizes = await page.evaluate(() => ({ width: document.documentElement.clientWidth, scroll: document.documentElement.scrollWidth }));
  expect(sizes.scroll).toBeLessThanOrEqual(sizes.width + 1);
});
