import { expect, test } from "@playwright/test";

test("la composición de inicio es asimétrica en escritorio y conserva los enlaces", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const section = page.locator("#servicios");
  const cards = section.locator("article");
  await expect(cards).toHaveCount(3);
  const [first, second, third] = await Promise.all([0, 1, 2].map(i => cards.nth(i).boundingBox()));
  if (!first || !second || !third) throw new Error("No se pudieron medir los tres pilares");
  expect(first.height).toBeGreaterThan(second.height);
  expect(third.y).toBeGreaterThan(second.y);
  await section.getByRole("link", { name: "Explorar servicios jurídicos" }).click();
  await expect(page).toHaveURL(/\/servicios$/);
});

test("el índice de especialidades conserva la numeración al filtrar", async ({ page }) => {
  await page.goto("/peritajes");
  await expect(page.locator(".forensic-entry")).toHaveCount(10);
  await page.getByRole("searchbox", { name: "Buscar especialidad" }).fill("grafoscopia");
  await expect(page.locator(".forensic-entry")).toHaveCount(1);
  await expect(page.locator(".forensic-entry-index")).toHaveText("02");
  await page.getByRole("link", { name: "Conocer Grafoscopía", exact: true }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Grafoscopía" })).toBeVisible();
});

for (const colorScheme of ["light", "dark"] as const) {
  test(`composición sin desbordamiento en ${colorScheme} a 320 y 1024 px`, async ({ page }) => {
    test.setTimeout(180_000);
    await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
    for (const width of [320, 1024]) {
      await page.setViewportSize({ width, height: 850 });
      for (const route of ["/", "/servicios", "/peritajes", "/peritajes/valuaciones", "/nosotros", "/nosotros/equipo", "/capacitacion", "/publicaciones", "/contacto"]) {
        await page.goto(route);
        await expect(page.locator("main h1").first()).toBeVisible();
        await expect(page.locator("html")).toHaveAttribute("data-theme", colorScheme);
        const excess = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        expect(excess, `${route}, ${width}px, ${colorScheme}`).toBeLessThanOrEqual(1);
      }
    }
  });
}
