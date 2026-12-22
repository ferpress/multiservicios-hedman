import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const deployment = readFileSync(
  path.join(root, ".github", "workflows", "deploy-pages.yml"),
  "utf8",
);
const lighthouse = readFileSync(
  path.join(root, ".github", "workflows", "lighthouse.yml"),
  "utf8",
);

test("Pages deployment includes all public pages and their image directories", () => {
  for (const page of [
    "index.html",
    "servicios.html",
    "nosotros.html",
    "proyectos.html",
    "cotizacion.html",
  ]) {
    assert.ok(deployment.includes(page), `${page} is included in deployment`);
  }

  assert.ok(deployment.includes("Plantillas Web/recortes"));
  assert.ok(deployment.includes("Proyectos reales/imagenes/web"));
  assert.ok(deployment.includes("css Logo"));
  assert.ok(!deployment.includes("cp -R backend-python"));
  assert.ok(!deployment.includes("cp -R seller-local"));
});

test("Lighthouse checks the Projects page", () => {
  assert.match(lighthouse, /http:\/\/localhost:4173\/proyectos\.html/);
});
