import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

for (const route of ["/", "/peritajes", "/publicaciones", "/contacto"]) {
  test(`auditoría automatizada WCAG de ${route}`, async ({ page }, testInfo) => {
    await page.goto(route);
    if (route === "/contacto") await expect(page.getByRole("button", { name: "Probar formulario" })).toBeVisible();
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
    await testInfo.attach("axe-results.json", { body: JSON.stringify(results.violations, null, 2), contentType: "application/json" });
    expect(results.violations.map(({ id, impact, nodes }) => ({ id, impact, targets: nodes.map(({ target }) => target) }))).toEqual([]);
  });
}
