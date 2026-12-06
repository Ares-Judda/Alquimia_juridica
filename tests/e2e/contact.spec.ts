import { test, expect } from "@playwright/test";

const origin = "http://127.0.0.1:3100";
const valid = {
  name: "Persona de Prueba", email: "prueba@example.com", phone: "", area: "forensic",
  specialty: "grafoscopia", message: "Solicitud ficticia de información.", consent: true, website: "", token: "",
};

test("preselecciona la especialidad y simula un envío", async ({ page }) => {
  await page.goto("/peritajes/grafoscopia");
  await page.getByRole("link", { name: "Solicitar información", exact: true }).click();
  await expect(page.getByLabel("Área de atención")).toHaveValue("forensic");
  await expect(page.getByLabel("Especialidad")).toHaveValue("grafoscopia");
  await page.getByLabel("Nombre completo").fill(valid.name);
  await page.getByLabel("Correo electrónico").fill(valid.email);
  await page.getByLabel("¿Qué información necesitas?").fill(valid.message);
  await page.getByRole("checkbox", { name: /acepto participar/i }).check();
  await page.getByRole("button", { name: "Probar formulario" }).click();
  await expect(page.getByText("Prueba local completada. No se envió ningún correo.")).toBeVisible();
});

test("API acepta únicamente la simulación válida", async ({ request }) => {
  const response = await request.post("/api/contact", { headers: { Origin: origin }, data: valid });
  expect(response.status()).toBe(200);
  expect(await response.json()).toMatchObject({ ok: true, mock: true });
  expect(response.headers()["cache-control"]).toContain("no-store");
});

test("API rechaza origen externo, datos inválidos y consentimiento ausente", async ({ request }) => {
  for (const { headers, data, status } of [
    { headers: { Origin: "https://external.test" }, data: valid, status: 403 },
    { headers: { Origin: origin }, data: { ...valid, specialty: "no-existe" }, status: 400 },
    { headers: { Origin: origin }, data: { ...valid, consent: false }, status: 400 },
    { headers: { Origin: origin }, data: { ...valid, website: "spam" }, status: 400 },
  ]) {
    expect((await request.post("/api/contact", { headers, data })).status()).toBe(status);
  }
});

test("API limita formato, JSON defectuoso y tamaño", async ({ request }) => {
  expect((await request.post("/api/contact", { headers: { Origin: origin, "Content-Type": "text/plain" }, data: "text" })).status()).toBe(415);
  expect((await request.post("/api/contact", { headers: { Origin: origin, "Content-Type": "application/json" }, data: "{" })).status()).toBe(400);
  expect((await request.post("/api/contact", { headers: { Origin: origin }, data: { ...valid, message: "x".repeat(17_000) } })).status()).toBe(413);
});

test("los encabezados HTTP están activos y el entorno no es indexable", async ({ page }) => {
  const response = await page.goto("/");
  const headers = response?.headers() ?? {};
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["x-frame-options"]).toBe("DENY");
  expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
  expect(headers["permissions-policy"]).toContain("camera=()");
  expect(headers["x-powered-by"]).toBeUndefined();
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
});
