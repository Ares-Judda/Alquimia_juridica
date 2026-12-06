import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("el mega menú muestra todas las especialidades y navega a la ficha", async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Navegación principal" });
  const trigger = nav.getByRole("button", { name: "Peritajes", exact: true });
  await trigger.focus();
  await page.keyboard.press("Enter");
  await expect(trigger).toHaveAttribute("aria-expanded", "true");
  const panel = page.locator("#desktop-panel-forensic");
  await expect(panel.locator('a[href^="/peritajes/"]')).toHaveCount(10);
  await expect(panel.getByRole("link", { name: /Antropología forense/ })).toBeVisible();
  await page.keyboard.press("Tab");
  await expect(panel.getByRole("link", { name: "Ver catálogo pericial" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  await trigger.click();
  await panel.getByRole("link", { name: "Grafoscopía", exact: true }).click();
  await expect(page).toHaveURL(/\/peritajes\/grafoscopia$/);
  await expect(nav.getByRole("button", { name: "Peritajes", exact: true })).toHaveAttribute("data-active", "true");
  await expect(panel).toBeHidden();
});

test("el menú se cierra al hacer clic fuera y los paneles no se superponen", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Navegación principal" });
  await nav.getByRole("button", { name: "Servicios", exact: true }).click();
  await expect(page.locator("#desktop-panel-legal")).toBeVisible();
  await nav.getByRole("button", { name: "Nosotros", exact: true }).click();
  await expect(page.locator("#desktop-panel-legal")).toBeHidden();
  await expect(page.locator("#desktop-panel-about")).toBeVisible();
  const panel = await page.locator("#desktop-panel-about").boundingBox();
  if (!panel) throw new Error("Panel no visible");
  expect(panel.y + panel.height).toBeLessThan(890);
  await page.mouse.click(10, Math.ceil(panel.y + panel.height + 5));
  await expect(page.locator("#desktop-panel-about")).toBeHidden();
});

test("el menú móvil permite consultar especialidades sin desbordar el viewport", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const width of [320, 390, 768, 1024]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/");
    await page.getByRole("button", { name: "Abrir menú" }).click();
    const nav = page.getByRole("navigation", { name: "Navegación móvil" });
    await nav.getByRole("button", { name: "Peritajes", exact: true }).click();
    await expect(nav.getByRole("link", { name: "Grafoscopía", exact: true })).toBeVisible();
    const sizes = await page.evaluate(() => ({ width: document.documentElement.clientWidth, scroll: document.documentElement.scrollWidth }));
    expect(sizes.scroll).toBeLessThanOrEqual(sizes.width + 1);
    await page.keyboard.press("Escape");
    await expect(page.getByRole("button", { name: "Abrir menú" })).toBeFocused();
  }
});

test("el panel de servicios permite preseleccionar una solicitud jurídica", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await page.getByRole("navigation", { name: "Navegación principal" }).getByRole("button", { name: "Servicios", exact: true }).click();
  await page.locator("#desktop-panel-legal").getByRole("link", { name: /Contratos y convenios/ }).click();
  await expect(page).toHaveURL(/\/contacto\?area=legal&specialty=legal-2$/);
  await expect(page.getByLabel("Área de atención")).toHaveValue("legal");
  await expect(page.getByLabel("Especialidad")).toHaveValue("legal-2");
});

test("auditoría de accesibilidad del mega menú abierto", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await page.getByRole("navigation", { name: "Navegación principal" }).getByRole("button", { name: "Peritajes", exact: true }).click();
  const results = await new AxeBuilder({ page }).include("header").withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
  expect(results.violations.map(({ id, nodes }) => ({ id, targets: nodes.map(node => node.target) }))).toEqual([]);
});
