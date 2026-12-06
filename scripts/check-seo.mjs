import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import ts from "typescript";

// Ejecuta las funciones puras de SEO sin requerir un servidor Next.js.
const root = fileURLToPath(new URL("../src/", import.meta.url));
const loaded = new Map();
function load(relative) {
  const filename = path.join(root, `${relative}.ts`);
  if (loaded.has(filename)) return loaded.get(filename).exports;
  const source = fs.readFileSync(filename, "utf8");
  const { outputText, diagnostics } = ts.transpileModule(source, {
    fileName: filename,
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS, strict: true },
    reportDiagnostics: true,
  });
  assert.equal(diagnostics?.filter((item) => item.category === ts.DiagnosticCategory.Error).length ?? 0, 0, filename);
  const loadedModule = { exports: {} };
  loaded.set(filename, loadedModule);

  const run = vm.runInThisContext(
    `(function (module, exports, require) { ${outputText}\n})`,
    { filename }
  );

  run(loadedModule, loadedModule.exports, (specifier) => {
    assert.ok(
      specifier.startsWith("@/"),
      `Unexpected import: ${specifier}`
    );

    const relativePath = specifier.slice(2).replace(/^src\//, "");
    return load(relativePath);
  });

  return loadedModule.exports;
}

const { parseSiteOrigin, getSeoConfig, absoluteSiteUrl } = load("config/seo");
const { getPublicRoutes } = load("lib/seo/routes");
const { createPageMetadata } = load("lib/seo/metadata");
const { createOrganizationGraph, createBreadcrumbData, serializeStructuredData } = load("lib/seo/structured-data");
const sitemap = load("app/sitemap").default;
const robots = load("app/robots").default;
// Este dominio es un valor sintético de prueba, no una dirección del despacho.
const origin = "https://seo-check.example.mx";
const production = { SEO_SITE_URL: origin, SEO_ALLOW_INDEXING: "true", NODE_ENV: "production" };
let passed = 0;
function test(name, check) { check(); passed++; console.log(`OK ${name}`); }

const saved = Object.fromEntries(["SEO_SITE_URL", "SEO_ALLOW_INDEXING", "NODE_ENV", "VERCEL_ENV"].map((key) => [key, process.env[key]]));
try {
  test("Validación del dominio HTTPS", () => {
    assert.equal(parseSiteOrigin(`${origin}/`), origin);
    for (const bad of [undefined, "", "http://localhost:3000", "https://localhost", "https://example.com", "https://127.0.0.1", "https://demo.test", `${origin}/path`, `${origin}?a=1`, `${origin}#x`, "https://user:pass@seo-check.example.mx", "https://seo-check.example.mx:8443"]) assert.equal(parseSiteOrigin(bad), undefined, String(bad));
  });
  test("Opt-in de indexación", () => {
    assert.equal(getSeoConfig(production).indexable, true);
    assert.equal(getSeoConfig({ ...production, SEO_ALLOW_INDEXING: "false" }).indexable, false);
    assert.equal(getSeoConfig({ ...production, SEO_SITE_URL: "" }).indexable, false);
  });
  test("Desarrollo y preview no indexables", () => {
    assert.equal(getSeoConfig({ ...production, NODE_ENV: "development" }).indexable, false);
    assert.equal(getSeoConfig({ ...production, VERCEL_ENV: "preview" }).indexable, false);
  });
  test("URLs internas sin redirecciones externas", () => {
    assert.equal(absoluteSiteUrl("/peritajes/grafoscopia", origin), `${origin}/peritajes/grafoscopia`);
    for (const bad of ["//external.test", "https://external.test", "/\\external.test"]) assert.throws(() => absoluteSiteUrl(bad, origin));
  });
  test("Inventario de rutas únicas y públicas", () => {
    const routes = getPublicRoutes();
    const expected = 8 + load("content/services").forensicServices.length + load("content/training").trainingEvents.length + load("content/publications").publications.length;
    assert.equal(routes.length, expected);
    assert.equal(new Set(routes).size, routes.length);
    for (const route of ["/", "/contacto", "/peritajes/grafoscopia", "/publicaciones/decalogo-del-perito", "/capacitacion/curso-dactiloscopia-2009"]) assert.ok(routes.includes(route));
    assert.ok(routes.every((route) => !route.startsWith("/api") && !route.includes("[") && !route.includes("?") && !route.includes("#")));
    console.log(`   ${routes.length} rutas públicas`);
  });
  delete process.env.SEO_SITE_URL;
  delete process.env.VERCEL_ENV;
  process.env.NODE_ENV = "development";
  process.env.SEO_ALLOW_INDEXING = "false";
  const input = { title: "Grafoscopía", description: "Examen especializado de escritura y firmas.", path: "/peritajes/grafoscopia" };
  test("Sin dominio: noindex, sin canónica ni sitemap", () => {
    const metadata = createPageMetadata(input);
    assert.equal(metadata.robots.index, false);
    assert.equal(metadata.alternates, undefined);
    assert.equal(metadata.openGraph.images, undefined);
    assert.deepEqual(sitemap(), []);
    assert.equal(robots().sitemap, undefined);
  });
  Object.assign(process.env, production);
  test("Metadatos independientes, Open Graph y Twitter", () => {
    const metadata = createPageMetadata(input);
    assert.equal(metadata.title, "Grafoscopía");
    assert.equal(metadata.alternates.canonical, `${origin}${input.path}`);
    assert.equal(metadata.openGraph.title, "Grafoscopía | Alquimia Jurídica");
    assert.equal(metadata.openGraph.images[0].width, 1200);
    assert.equal(metadata.twitter.card, "summary_large_image");
    assert.equal(metadata.robots.index, true);
    assert.equal(createPageMetadata({ ...input, type: "article" }).openGraph.type, "article");
    assert.equal(createPageMetadata({ ...input, home: true, path: "/" }).title.absolute, "Alquimia Jurídica | Abogados y Peritos");
  });
  test("Sitemap y robots de producción", () => {
    assert.deepEqual(sitemap().map(({ url }) => url), getPublicRoutes().map((route) => absoluteSiteUrl(route, origin)));
    assert.ok(sitemap().every((item) => !Object.hasOwn(item, "lastModified")));
    assert.equal(robots().sitemap, `${origin}/sitemap.xml`);
    assert.equal(robots().rules.disallow, "/api/");
  });
  test("Preview con dominio: conserva canónica y aplica noindex", () => {
    process.env.VERCEL_ENV = "preview";
    assert.equal(createPageMetadata(input).robots.index, false);
    assert.equal(createPageMetadata(input).alternates.canonical, `${origin}${input.path}`);
    assert.deepEqual(sitemap(), []);
    assert.equal(robots().sitemap, undefined);
    delete process.env.VERCEL_ENV;
  });
  test("JSON-LD de organización sin datos inventados", () => {
    const graph = createOrganizationGraph(origin)["@graph"];
    assert.equal(graph[0]["@type"], "Organization");
    assert.equal(graph[0].url, `${origin}/`);
    for (const field of ["address", "telephone", "aggregateRating", "foundingDate"]) assert.ok(!Object.hasOwn(graph[0], field));
    assert.equal(graph[1].publisher["@id"], graph[0]["@id"]);
  });
  test("Breadcrumbs y serialización defensiva de JSON-LD", () => {
    const data = createBreadcrumbData(origin, [{ name: "Inicio", path: "/" }, { name: "Peritajes", path: "/peritajes" }, { name: "Grafoscopía", path: input.path }]);
    assert.deepEqual(data.itemListElement.map((item) => item.position), [1, 2, 3]);
    assert.equal(data.itemListElement[2].item, `${origin}${input.path}`);
    const malicious = { title: "</script><script>" };
    const result = serializeStructuredData(malicious);
    assert.ok(!result.includes("<"));
    assert.deepEqual(JSON.parse(result), malicious);
  });
} finally {
  for (const [key, value] of Object.entries(saved)) {
    if (value === undefined) delete process.env[key]; else process.env[key] = value;
  }
}
console.log(`\n${passed} comprobaciones SEO correctas.`);
