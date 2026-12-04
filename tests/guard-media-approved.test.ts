// Producción con el lanzamiento activado: la casilla `mediaApproved` de config/launch.json (checklist) es la aprobación del propietario para
// publicar los medios del manifiesto config/m4-assets.json. Sin ella (false, por defecto) el guard rechaza todo asset público; con ella
// acepta solo lo que está en el manifiesto con su hash. Se ejecuta scripts/guard-content.ts con APP_ENV=production sobre un árbol temporal
// (todo enlazado al repositorio salvo config/, que se copia y se modifica); no se toca el config real.
import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import { cpSync, mkdtempSync, readdirSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';

const repo = resolve('.');
const scratch = mkdtempSync(join(tmpdir(), 'guard-media-'));
after(() => rmSync(scratch, { recursive: true, force: true }));
let n = 0;

/** Guard de producción con `mediaApproved` y, opcionalmente, un manifiesto alterado. */
function guard(mediaApproved: boolean, manifest?: (m: Record<string, string>) => Record<string, string>) {
  const dir = join(scratch, `t${++n}`);
  cpSync(join(repo, 'config'), join(dir, 'config'), { recursive: true });
  for (const entry of readdirSync(repo)) if (!['.git', 'config', 'dist', '.wrangler'].includes(entry)) symlinkSync(join(repo, entry), join(dir, entry));
  const launch = JSON.parse(readFileSync(join(repo, 'config/launch.json'), 'utf8'));
  // Producción activada con el resto de la checklist pendiente: así el test no depende del estado real del corte.
  launch.activated = true;
  for (const k of Object.keys(launch.checklist)) launch.checklist[k] = false;
  launch.checklist.mediaApproved = mediaApproved;
  launch.closedDeploy = false; // el test simula producción activada; con closedDeploy=true el guard (D-62) no rechaza medios
  writeFileSync(join(dir, 'config/launch.json'), JSON.stringify(launch));
  if (manifest) writeFileSync(join(dir, 'config/m4-assets.json'), JSON.stringify(manifest(JSON.parse(readFileSync(join(repo, 'config/m4-assets.json'), 'utf8')))));
  const run = spawnSync(join(repo, 'node_modules/.bin/tsx'), [join(repo, 'scripts/guard-content.ts')], { cwd: dir, encoding: 'utf8', env: { ...process.env, APP_ENV: 'production', GUARD_BASE_REF: '' } });
  const lines = `${run.stdout}\n${run.stderr}`.split('\n');
  const mediaErrors = lines.filter(l => /asset público no autorizado|D-36|no está en el manifiesto autorizado|vídeo fuera del montaje|archivo distinto de la entrega/.test(l));
  return { status: run.status, lines, mediaErrors };
}

test('config/launch.json declara la casilla mediaApproved (la activa el propietario en el corte)', () => {
  const launch = JSON.parse(readFileSync('config/launch.json', 'utf8'));
  assert.equal(typeof launch.checklist.mediaApproved, 'boolean');
});
test('mediaApproved=false: producción activada sigue rechazando todos los medios y lista la casilla pendiente', () => {
  const run = guard(false);
  assert.equal(run.status, 1);
  assert.ok(run.mediaErrors.length > 400, `${run.mediaErrors.length} errores de medios`);
  assert.ok(run.lines.includes('config/launch.json: «mediaApproved» sin confirmar.'));
});
test('mediaApproved=true: el manifiesto cuenta como aprobado; ya no hay errores de medios y la casilla no figura como pendiente', () => {
  const run = guard(true);
  assert.deepEqual(run.mediaErrors, []);
  assert.ok(!run.lines.some(l => l.includes('«mediaApproved»')));
  assert.ok(run.lines.some(l => /«legalApproved» sin confirmar/.test(l)), 'el resto de bloqueos del corte siguen');
});
test('mediaApproved=true: un asset fuera del manifiesto o con un hash alterado sigue rechazándose', () => {
  const key = Object.keys(JSON.parse(readFileSync('config/m4-assets.json', 'utf8')))[0];
  const missing = guard(true, m => { const { [key]: _, ...rest } = m; return rest; });
  assert.ok(missing.mediaErrors.some(l => l.includes(`public${key}: asset público no autorizado en M2.`)), missing.mediaErrors.slice(0, 3).join('\n'));
  const forged = guard(true, m => ({ ...m, [key]: '0'.repeat(64) }));
  assert.ok(forged.mediaErrors.some(l => l.includes(`public${key}: archivo distinto de la entrega autorizada`)), forged.mediaErrors.slice(0, 3).join('\n'));
});
