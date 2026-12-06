import { test, expect } from "@playwright/test";

test("las rutas por tipo de visitante conducen a los módulos existentes", async ({ page }) => {
  await page.goto("/");
  const section = page.getByRole("region", { name: "¿Qué podemos hacer por ti?" });
  await section.getByRole("link", { name: "Explorar capacitación" }).click();
  await expect(page).toHaveURL(/\/capacitacion$/);
});
test("el catálogo muestra la especialidad recuperada y su estado", async ({ page }) => {
  await page.goto("/peritajes");
  await page.getByRole("searchbox", { name: "Buscar especialidad" }).fill("antropologia");
  await page.getByRole("link", { name: "Conocer Antropología forense" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Antropología forense" })).toBeVisible();
  await expect(page.getByText("Especialidad recuperada del catálogo anterior.", { exact: false })).toBeVisible();
  await page.getByRole("link", { name: "Solicitar información" }).click();
  await expect(page).toHaveURL(/area=forensic&specialty=antropologia-forense/);
});
