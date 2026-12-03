// /blog/ móvil: Lighthouse marcaba «target-size» en a.journal-link. Causa medida: `content-visibility: auto` en .journal-row. Una fila fuera de
// pantalla no se maquetaba y su enlace «Leer entrada» (la última, la de más abajo) quedaba con una caja fuera de su fila, encima de los
// enlaces de «Explorar por etiqueta» (en Chrome 412 px: enlace en y=4037 con la fila terminando en y=3804). Mientras las filas lleven
// enlaces, no pueden saltarse la maquetación: la regla de CSS no debe volver.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const css = readFileSync('src/styles/blog-editorial.css', 'utf8');
const rules = [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map(m => ({ selector: m[1].trim(), body: m[2] }));

test('las filas, la lista y el archivo del blog no usan content-visibility (sus enlaces necesitan caja real)', () => {
  const skipping = rules.filter(r => /journal-(?:row|feed|archive|link)/.test(r.selector) && /content-visibility\s*:\s*(?:auto|hidden)/.test(r.body));
  assert.deepEqual(skipping.map(r => r.selector), []);
});
test('PRESERVE: .journal-link sigue dando un objetivo táctil de al menos 24 px de alto', () => {
  const link = rules.find(r => r.selector === '.blog-editorial .journal-link');
  assert.ok(link, 'falta la regla de .journal-link');
  assert.ok(Number(/min-height:\s*(\d+)px/.exec(link.body)?.[1]) >= 24);
});
