// Puerta de contenido: el vídeo de portada de Portfolio es una ranura editable (como el de Inicio) y la puerta sigue rechazando
// cualquier montaje de vídeo que no sea el autorizado (prueba negativa). Se ejecuta scripts/guard-content.ts sobre una copia de src/.
import test from 'node:test';
import assert from 'node:assert/strict';
import { cpSync, mkdtempSync, readdirSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';

const repo = resolve('.');
const PORTFOLIO = 'src/components/m4/Portfolio.astro', HOME = 'src/components/m4/Home.astro';

/** Ejecuta la puerta en un árbol temporal: src/ copiado (con el cambio) y el resto enlazado al repositorio. */
function guard(edits: Record<string, (source: string) => string> = {}) {
  const dir = mkdtempSync(join(tmpdir(), 'guard-video-'));
  try {
    for (const entry of readdirSync(repo)) {
      if (entry === '.git' || entry === 'src') continue;
      symlinkSync(join(repo, entry), join(dir, entry));
    }
    cpSync(join(repo, 'src'), join(dir, 'src'), { recursive: true });
    for (const [file, edit] of Object.entries(edits)) {
      const source = readFileSync(join(dir, file), 'utf8'), next = edit(source);
      assert.notEqual(next, source, `la edición de prueba no cambió ${file}`);
      writeFileSync(join(dir, file), next);
    }
    const run = spawnSync(join(repo, 'node_modules/.bin/tsx'), [join(repo, 'scripts/guard-content.ts')], { cwd: dir, encoding: 'utf8', env: { ...process.env, APP_ENV: 'local', GUARD_BASE_REF: '' } });
    return { status: run.status, out: `${run.stdout}\n${run.stderr}` };
  } finally { rmSync(dir, { recursive: true, force: true }); }
}
const swap = (from: string, to: string) => (source: string) => { assert.ok(source.includes(from), `no se encuentra ${from}`); return source.replace(from, to); };
const HERO_SRC = 'data-home-video-src={hero.src}';

test('el montaje actual del vídeo de portada de Portfolio (ranura editable) pasa la puerta', () => {
  const run = guard();
  assert.equal(run.status, 0, run.out);
});
test('Portfolio rechaza un vídeo de portada con un src externo o no autorizado', () => {
  for (const bad of ['data-home-video-src="https://cdn.example.com/hero.mp4"', 'data-home-video-src="/assets/m4/coberturas/no-autorizado.mp4"', 'data-home-video-src={otra.src}']) {
    const run = guard({ [PORTFOLIO]: swap(HERO_SRC, bad) });
    assert.notEqual(run.status, 0, bad);
    assert.match(run.out, /Portfolio\.astro: montaje del hero de Portfolio fuera de la revisión local registrada/, bad);
  }
});
test('Portfolio rechaza un src de vídeo literal añadido a la ranura y una versión móvil que no sale de la ranura', () => {
  const literal = guard({ [PORTFOLIO]: swap(HERO_SRC, `${HERO_SRC} src="https://cdn.example.com/hero.mp4"`) });
  assert.notEqual(literal.status, 0);
  assert.match(literal.out, /Portfolio\.astro: vídeo de ranura editable fuera del montaje autorizado/);
  const mobile = guard({ [PORTFOLIO]: swap('data-portfolio-mobile-src={hero.mobileSrc ?? hero.src}', 'data-portfolio-mobile-src="https://cdn.example.com/movil.mp4"') });
  assert.notEqual(mobile.status, 0);
  assert.match(mobile.out, /Portfolio\.astro: vídeo de ranura editable fuera del montaje autorizado/);
});
test('Inicio sigue rechazando un src de vídeo de portada literal no autorizado', () => {
  const run = guard({ [HOME]: swap(HERO_SRC, 'data-home-video-src="https://cdn.example.com/hero.mp4"') });
  assert.notEqual(run.status, 0);
  assert.match(run.out, /Home\.astro/);
});
