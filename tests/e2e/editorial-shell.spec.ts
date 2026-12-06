import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

for (const colorScheme of ["light", "dark"] as const) {
  test(`cabecera, pie y perfil editorial en ${colorScheme}`, async ({ page }) => {
    await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
    for (const width of [320, 768, 1200, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/nosotros/equipo");
      const header = page.locator("header.site-header");
      await expect(header).toBeVisible();
      await expect(page.getByRole("button", { name: "Tema oscuro" })).toBeVisible();
      const bounds = await header.boundingBox();
      if (!bounds) throw new Error("Cabecera no visible");
      expect(bounds.x).toBeGreaterThan(0);
      expect(bounds.x + bounds.width).toBeLessThan(width);
      const profile = page.getByRole("region", { name: "Lic. Julietina Rivera Soto" });
      await expect(profile.getByRole("heading", { name: "Formación y asociaciones" })).toBeVisible();
      await expect(profile.getByRole("heading", { name: "Experiencia pericial" })).toBeVisible();
      await expect(profile.getByRole("heading", { name: "Docencia y proyección" })).toBeVisible();
      await expect(profile.getByRole("heading", { name: "Vinculación profesional" })).toBeVisible();
      await expect(profile.locator("details")).toHaveCount(0);
      await expect(profile.getByText(/Su vigencia actual está pendiente de verificación/)).toBeVisible();
      await expect(page.locator("footer").getByRole("link", { name: "Volver arriba" })).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(1);
    }
  });
}

test("el perfil mantiene la navegación a su trayectoria y la consulta", async ({ page }) => {
  await page.goto("/nosotros/equipo");
  const profile = page.getByRole("region", { name: "Lic. Julietina Rivera Soto" });
  await profile.getByRole("link", { name: "Explorar trayectoria" }).click();
  await expect(page).toHaveURL(/#trayectoria-curricular$/);
  await profile.getByRole("link", { name: "Solicitar orientación" }).click();
  await expect(page).toHaveURL(/\/contacto$/);
});

test("auditoría de accesibilidad de cabecera, perfil y pie", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ colorScheme: "light", reducedMotion: "reduce" });
  await page.goto("/nosotros/equipo");
  const result = await new AxeBuilder({ page }).include("header.site-header").include("section[aria-labelledby='legacy-profile-title']").include("footer").withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
  expect(result.violations.map(({ id, nodes }) => ({ id, targets: nodes.map(node => node.target) }))).toEqual([]);
});
