import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const projectHtml = readFileSync(path.join(root, "proyectos.html"), "utf8");
const servicesHtml = readFileSync(path.join(root, "servicios.html"), "utf8");
const projectImageDirectory = path.join(
  root,
  "Proyectos reales",
  "imagenes",
  "web",
);

test("the real-project gallery includes every supplied web-ready photo", () => {
  const expectedFiles = readdirSync(projectImageDirectory)
    .filter((file) => file.endsWith(".jpg"))
    .sort();
  const gallerySources = [
    ...projectHtml.matchAll(
      /<img\b[^>]*\bsrc="Proyectos%20reales\/imagenes\/web\/([^"]+)"/g,
    ),
  ]
    .map((match) => decodeURIComponent(match[1]))
    .sort();

  assert.equal(expectedFiles.length, 13);
  assert.deepEqual(gallerySources, expectedFiles);
  assert.doesNotMatch(projectHtml, /Plantillas%20Web|Plantillas Web/);
});

test("template references appear in Services and are labelled as references", () => {
  const galleryMatch = servicesHtml.match(
    /<section class="section template-reference-section"[\s\S]*?<\/section>/,
  );
  assert.ok(galleryMatch, "Services contains a template-reference gallery");
  assert.match(galleryMatch[0], /no muestran trabajos realizados por Hedman/);

  const referenceImages = [
    ...galleryMatch[0].matchAll(/<img\b[^>]*\bsrc="([^"]+)"/g),
  ];
  assert.equal(referenceImages.length, 15);
  assert.ok(
    referenceImages.every(([, src]) => src.startsWith("Plantillas%20Web/")),
  );
  assert.doesNotMatch(galleryMatch[0], /contacto-mapa-referencia/);
  assert.ok(
    [...galleryMatch[0].matchAll(/<img\b[^>]*>/g)].every(([image]) =>
      /\balt="[^"]+"/.test(image),
    ),
  );
});
