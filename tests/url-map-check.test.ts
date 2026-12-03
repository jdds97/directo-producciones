// urlmap:check: el destino de una fila APROBADA puede ser una entrada del blog nuevo (content/blog/<slug>.md) si el archivo existe.
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

// El script se ejecuta con el mismo cargador TypeScript (tsx) que el runner de tests, pero con cwd en un directorio temporal.
const ROOT = resolve(import.meta.dirname, '..');
const row = (destino: string) => ({
  url: 'https://www.directoproducciones.com/2019/07/24/entrada-antigua/', path: '/2019/07/24/entrada-antigua/', tipo: 'entrada', alcance: 'conservar_adaptar_contenido',
  accion: 'redirigir', estado: 'decidida', destino, codigo: 301, nota: 'x', aprobado_por: 'x', aprobado_el: '2026-12-04',
});
function check(destino: string) {
  const dir = mkdtempSync(join(tmpdir(), 'urlmap-'));
  try {
    mkdirSync(join(dir, 'config')); mkdirSync(join(dir, 'content', 'blog'), { recursive: true });
    writeFileSync(join(dir, 'content', 'blog', 'entrada-nueva.md'), '---\n---\n');
    writeFileSync(join(dir, 'config', 'url-map.json'), JSON.stringify({ version: 1, rows: [row(destino)], patrones: [] }));
    const r = spawnSync(process.execPath, [...process.execArgv, join(ROOT, 'scripts', 'url-map.ts')], { cwd: dir, encoding: 'utf8' });
    return { status: r.status, out: `${r.stdout}${r.stderr}` };
  } finally { rmSync(dir, { recursive: true, force: true }); }
}
test('fila aprobada con destino /blog/<slug>/ existente: pasa', () => {
  const r = check('/blog/entrada-nueva/');
  assert.equal(r.status, 0, r.out);
  assert.match(r.out, /"aprobadasActivas":1/);
});
test('fila aprobada con slug inexistente: sigue fallando', () => {
  const r = check('/blog/no-existe/');
  assert.equal(r.status, 1);
  assert.match(r.out, /destino «\/blog\/no-existe\/» no es una ruta pública existente/);
});
test('PRESERVE: una ruta de PAGES sigue siendo destino válido', () => {
  assert.equal(check('/portfolio/').status, 0);
});
