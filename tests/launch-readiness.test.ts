// `npm run launch:readiness` no se conecta a remoto: recomienda (en toda salida, con o sin bloqueos) ejecutar antes de activar y de cada
// despliegue a producción la puerta de contenido (`npm run content:gate`, scripts/content-gate.ts), que sí lee la D1 y es la que
// comprueba que cada ruta tiene contenido publicado. Los bloqueos y los códigos de salida existentes no cambian.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';

const run = (...args: string[]) => spawnSync('npx', ['tsx', 'scripts/launch-readiness.ts', ...args], { encoding: 'utf8', env: { ...process.env, APP_ENV: 'local' } });

/** El veredicto sigue siendo el del guard: con bloqueos, código 1 y su lista en stderr; sin ellos, código 0 y «listo» en stdout. */
function verdictUnchanged(result: ReturnType<typeof run>, env: string) {
  if (result.status === 1) assert.match(result.stderr, new RegExp(`NO listo para «${env}» \\(\\d+ bloqueos\\):\\n - `));
  else { assert.equal(result.status, 0, result.stderr); assert.match(result.stdout, /listo para/i); }
}

test('preview: recomienda la puerta de contenido para su entorno y conserva el veredicto y el código de salida', () => {
  const result = run('--env', 'preview');
  const out = `${result.stdout}\n${result.stderr}`;
  assert.match(out, /npm run content:gate -- --env preview --confirm-d1 <database_id de DB/);
  assert.match(out, /antes de activar/i);
  assert.match(out, /no se conecta a remoto/i);
  verdictUnchanged(result, 'preview');
});

test('producción (y modo cerrado): menciona la puerta antes de activar y antes de cada despliegue', () => {
  for (const args of [[], ['--closed']]) {
    const result = run(...args);
    const out = `${result.stdout}\n${result.stderr}`;
    assert.match(out, /npm run content:gate -- --env production --confirm-d1 <database_id de DB/, args.join(' '));
    assert.match(out, /cada despliegue a producción/i);
    verdictUnchanged(result, 'production');
  }
});

test('argumentos inválidos: sigue saliendo con 2 sin mencionar la puerta', () => {
  const result = run('--env', 'staging');
  assert.equal(result.status, 2);
  assert.match(result.stderr, /--env debe ser preview o production/);
});

test('el guard no se conecta a remoto ni importa la puerta: solo la recomienda', () => {
  const source = readFileSync('scripts/launch-readiness.ts', 'utf8');
  assert.doesNotMatch(source, /getPlatformProxy|remoteBindings|import\(['"]\.\/content-gate|from ['"]\.\/content-gate/);
});
