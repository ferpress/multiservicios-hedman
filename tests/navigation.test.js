import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const publicPages = [
  "index.html",
  "servicios.html",
  "nosotros.html",
  "cotizacion.html",
  "proyectos.html",
];

test("every page uses an accessible same-tab Services dropdown", () => {
  for (const page of publicPages) {
    const html = readFileSync(path.join(root, page), "utf8");
    const menuStart = html.indexOf('<div id="primary-menu"');
    const navEnd = html.indexOf("</nav>", menuStart);

    assert.notEqual(menuStart, -1, `${page} has a primary menu`);
    assert.notEqual(navEnd, -1, `${page} closes its navigation`);
    const menu = html.slice(menuStart, navEnd);

    assert.match(menu, /id="services-menu-toggle"/);
    assert.match(menu, /aria-expanded="false"/);
    assert.match(menu, /aria-controls="services-submenu"/);
    assert.match(menu, /id="services-submenu"/);
    const weldingLink =
      page === "servicios.html"
        ? /href="#servicio-herreria"/
        : /href="servicios\.html#servicio-herreria"/;
    assert.match(menu, weldingLink);
    assert.doesNotMatch(menu, /target="_blank"/);
  }
});
