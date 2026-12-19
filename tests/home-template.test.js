import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { services } from "../js/data.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const homeHtml = readFileSync(path.join(root, "index.html"), "utf8");
const mainJs = readFileSync(path.join(root, "js", "main.js"), "utf8");

test("homepage keeps its hero and enables reference photos only for its service preview", () => {
  const heroPosition = homeHtml.indexOf('class="hero-section"');
  const servicePosition = homeHtml.indexOf('id="servicios"');

  assert.notEqual(heroPosition, -1);
  assert.ok(servicePosition > heroPosition);
  assert.match(homeHtml, /data-service-limit="3"/);
  assert.match(homeHtml, /data-show-images="true"/);
  assert.match(
    mainJs,
    /Imagen referencial de la plantilla/,
    "service photos are visibly labelled as template references",
  );

  for (const service of services.slice(0, 3)) {
    assert.ok(service.image);
    assert.ok(service.imageAlt);
    assert.ok(
      existsSync(path.join(root, decodeURIComponent(service.image))),
      `${service.image} exists`,
    );
  }
});

test("homepage project cards separate real customer photos from template references", () => {
  const projectGrid = homeHtml.match(
    /<div class="home-project-grid">([\s\S]*?)<\/div>\s*<div class="section-action">/,
  );
  assert.ok(projectGrid, "homepage includes the project preview grid");

  const images = [...projectGrid[1].matchAll(/<img\b[^>]*\bsrc="([^"]+)"/g)];
  assert.equal(images.length, 3);
  assert.equal(
    images.filter(([, src]) => src.startsWith("Proyectos%20reales/")).length,
    2,
  );
  assert.equal(
    images.filter(([, src]) => src.startsWith("Plantillas%20Web/")).length,
    1,
  );
  assert.equal(
    [...projectGrid[1].matchAll(/class="home-project-badge"/g)].length,
    3,
  );
});

test("homepage footer uses Hedman branding and confirmed contact details", () => {
  const footer = homeHtml.match(
    /<footer class="site-footer home-footer">([\s\S]*?)<\/footer>/,
  );
  assert.ok(footer, "homepage includes the template-style footer");
  assert.match(footer[1], /Logo%20Hedman\.webp/);
  assert.match(footer[1], /\+50763173442/);
  assert.match(footer[1], /15\+ años de experiencia/);
  assert.match(footer[1], /Ciudad de Panamá y Panamá Oeste/);
  assert.doesNotMatch(footer[1], /6000-0000|info@ejemplo\.com|Materiales certificados/);
});
