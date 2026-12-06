// Casilla `panelAccessGate` de config/launch.json: el propietario retira Cloudflare Access de delante del panel de EmDash (/_emdash/*).
// Solo con el sitio lanzado y panelAccessGate=false el Worker de producción deja pasar el panel sin JWT; en cualquier otro caso el comportamiento
// es el de siempre. El asistente (setup) y el alta (signup) siguen cerrados sin Access.
import { after, test } from 'node:test';
import assert from 'node:assert/strict';
import { cpSync, mkdtempSync, readdirSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
import { decideRequest, productionAccessBlockers, type GateInput, type LaunchState } from '../src/config/env-policy.ts';

const TEAM = 'equipo-prueba.cloudflareaccess.com';
const AUD = 'c'.repeat(64);
const PREVIEW = 'https://directo-producciones-preview.directo-producciones.workers.dev';
const unusedJwks = async () => { throw new Error('sin JWT no debe consultarse Access'); };

const launched = (panelAccessGate?: boolean): LaunchState => ({ activated: true, closedDeploy: true, checklist: { a: true, b: true }, ...(panelAccessGate === undefined ? {} : { panelAccessGate }) });
const prod = (path: string, launch: LaunchState, over: Partial<GateInput> = {}) => decideRequest({
  env: 'production', runtimeEnv: 'production', url: new URL(`https://directoproducciones.com${path}`), expectedOrigin: 'https://directoproducciones.com', prerendered: false,
  vars: { ACCESS_TEAM_DOMAIN: TEAM, ACCESS_AUD: AUD }, launch, fetchJwks: unusedJwks, ...over,
});
const code = async (path: string, launch: LaunchState, over: Partial<GateInput> = {}) => { const d = await prod(path, launch, over); return d.ok ? 200 : d.status; };

const PANEL_PATHS = ['/_emdash', '/_emdash/admin/', '/_emdash/admin/login', '/_emdash/api/auth/magic-link/send', '/_emdash/api/content/page_home'];

test('panelAccessGate=false con el sitio lanzado: el panel pasa sin JWT (también sin config de Access)', async () => {
  for (const path of PANEL_PATHS) {
    assert.equal(await code(path, launched(false)), 200, path);
    assert.equal(await code(path, launched(false), { vars: {} }), 200, `${path} sin ACCESS_TEAM_DOMAIN/ACCESS_AUD`);
    assert.equal(await code(path, launched(false), { vars: { ACCESS_TEAM_DOMAIN: TEAM, ACCESS_AUD: AUD }, accessToken: 'basura' }), 200, `${path} con cabecera de Access inválida: no es requisito`);
  }
  assert.equal(await code('/_emdash/api/media/file/foto.jpg', launched(false)), 200, 'medios públicos como antes');
});

test('panelAccessGate=true o ausente con el sitio lanzado: sigue exigiendo el JWT (403 sin él, 503 sin config)', async () => {
  for (const launch of [launched(true), launched(), { ...launched(), panelAccessGate: undefined }, { ...launched(), panelAccessGate: 'false' as unknown as boolean }, { ...launched(), panelAccessGate: 0 as unknown as boolean }, { ...launched(), panelAccessGate: null as unknown as boolean }]) {
    for (const path of PANEL_PATHS) {
      assert.equal(await code(path, launch), 403, `${JSON.stringify(launch.panelAccessGate)} ${path}`);
      assert.equal(await code(path, launch, { vars: {} }), 503, `sin config de Access ${path}`);
    }
  }
});

test('antes del lanzamiento Access es obligatorio aunque panelAccessGate sea false', async () => {
  const states: LaunchState[] = [
    { activated: false, checklist: { a: true }, panelAccessGate: false },
    { activated: false, closedDeploy: true, checklist: { a: true }, panelAccessGate: false },
    { activated: true, checklist: { a: true, b: false }, panelAccessGate: false },
    { activated: true, closedDeploy: true, checklist: { a: false }, panelAccessGate: false },
  ];
  for (const launch of states) for (const path of PANEL_PATHS) {
    assert.equal(await code(path, launch), 403, `${JSON.stringify(launch)} ${path}`);
    assert.equal(await code(path, launch, { vars: {} }), 503, `sin config ${path}`);
  }
  assert.equal(await code('/', states[0]), 503, 'el público sigue cerrado antes del corte');
});

test('preview sigue exigiendo el JWT de Access con cualquier valor de panelAccessGate', async () => {
  for (const launch of [launched(false), launched(true), launched()]) {
    const d = await decideRequest({ env: 'preview', runtimeEnv: 'preview', url: new URL(`${PREVIEW}/_emdash/admin/`), expectedOrigin: PREVIEW, prerendered: false, vars: { ACCESS_TEAM_DOMAIN: TEAM, ACCESS_AUD: AUD }, launch, fetchJwks: unusedJwks });
    assert.deepEqual(d.ok ? 200 : d.status, 403);
    const home = await decideRequest({ env: 'preview', runtimeEnv: 'preview', url: new URL(`${PREVIEW}/`), expectedOrigin: PREVIEW, prerendered: false, vars: { ACCESS_TEAM_DOMAIN: TEAM, ACCESS_AUD: AUD }, launch, fetchJwks: unusedJwks });
    assert.deepEqual(home.ok ? 200 : home.status, 403);
  }
});

test('panelAccessGate=false: el asistente (setup) sigue cerrado sin Access, con o sin JWT', async () => {
  const closedPaths = ['/_emdash/admin/setup', '/_emdash/admin/setup/', '/_emdash/admin/setup/admin', '/_emdash/api/setup', '/_emdash/api/setup/', '/_emdash/api/setup/admin', '/_emdash/api/setup/admin-verify', '/_emdash/api/setup/status',
    '/_EMDASH/ADMIN/SETUP', '/_emdash/API/Setup/admin', '//_emdash//admin//setup', '/%5Femdash/admin/setup', '/_emdash%2Fadmin/setup', '/_emdash/admin%2Fsetup'];
  for (const path of closedPaths) {
    const d = await prod(path, launched(false));
    if (d.ok) assert.fail(`abierto: ${path}`);
    assert.ok([400, 403].includes(d.status), `${path} → ${d.status}`);
    assert.equal(await code(path, launched(false), { accessToken: 'cualquiera' }), d.status, `${path} con cabecera: igual`);
  }
  assert.equal(await code('/_emdash/admin/login', launched(false)), 200, 'el inicio de sesión no es el asistente');
  assert.equal(await code('/_emdash/admin/settings', launched(false)), 200);
});

test('con la puerta de Access activa (true o ausente) el asistente sigue el flujo anterior: pasa solo con JWT', async () => {
  // Sin JWT: 403 (no se llega a EmDash); el JWT válido lo cubren los tests de env-policy.test.ts (antes y después del corte).
  for (const launch of [launched(true), launched()]) for (const path of ['/_emdash/admin/setup', '/_emdash/api/setup', '/_emdash/api/setup/admin']) assert.equal(await code(path, launch), 403, path);
});

test('el registro (signup) y el resto de funciones fuera de alcance siguen bloqueados en el panel', async () => {
  const { panelFeatureBlocked } = await import('../src/cms/scope.ts');
  for (const path of ['/_emdash/admin/signup', '/_emdash/api/auth/signup/request', '/_emdash/api/auth/signup/complete', '/_emdash/api/comments/x', '/_emdash/api/plugins', '/_emdash/api/mcp', '/_emdash/api/import/x', '/_emdash/api/export', '/_emdash/api/transfer', '/_emdash/api/ai', '/_emdash/api/oauth/token', '/_emdash/api/auth/oauth/github', '/_emdash/api/cron', '/_emdash/api/auth/dev-bypass', '/_emdash/api/setup/dev-reset', '/_emdash/api/marketplace', '/_emdash/api/registry']) {
    assert.equal(panelFeatureBlocked(path), true, path);
  }
  for (const path of ['/_emdash/admin/', '/_emdash/admin/login', '/_emdash/api/auth/magic-link/send', '/_emdash/api/auth/invite/accept', '/_emdash/api/content/page_home', '/_emdash/api/plugins/dp-editorial-policy/admin', '/blog/signup-de-prueba/']) {
    assert.equal(panelFeatureBlocked(path), false, path);
  }
});

test('productionAccessBlockers: con la puerta retirada no exige ACCESS_TEAM_DOMAIN/ACCESS_AUD pero los acepta; si no, sigue exigiéndolos', () => {
  const none = undefined;
  assert.ok(productionAccessBlockers(none, none).length > 0, 'comportamiento anterior sin estado de lanzamiento');
  assert.ok(productionAccessBlockers(none, none, launched(true)).length > 0, 'puerta activa');
  assert.ok(productionAccessBlockers(none, none, launched()).length > 0, 'casilla ausente');
  assert.ok(productionAccessBlockers(none, none, { activated: false, checklist: { a: true }, panelAccessGate: false }).length > 0, 'antes del lanzamiento');
  assert.deepEqual(productionAccessBlockers(none, none, launched(false)), [], 'retirada y lanzado: no exige');
  assert.deepEqual(productionAccessBlockers({ ACCESS_TEAM_DOMAIN: '', ACCESS_AUD: '' }, none, launched(false)), [], 'vacíos aceptados');
  assert.deepEqual(productionAccessBlockers({ ACCESS_TEAM_DOMAIN: TEAM, ACCESS_AUD: AUD }, { ACCESS_AUD: 'e'.repeat(64) }, launched(false)), [], 'presentes y válidos aceptados');
});

test('config/launch.json: la casilla existe, es booleana, está documentada y deja el panel sin Access con el resto del hito completo', async () => {
  const raw = JSON.parse(readFileSync('config/launch.json', 'utf8')) as LaunchState & { _notaPanelAccess?: string };
  assert.equal(typeof raw.panelAccessGate, 'boolean');
  assert.match(String(raw._notaPanelAccess), /panelAccessGate/);
  assert.match(String(raw._notaPanelAccess), /EmDash/);
  if (raw.panelAccessGate === false) assert.equal(await code('/_emdash/admin/', raw), raw.activated ? 200 : 403);
});

// ── Guard y launch:readiness sobre un árbol temporal (config/ y wrangler.jsonc copiados y modificados; el resto enlazado) ───────────────────
const repo = resolve('.');
const scratch = mkdtempSync(join(tmpdir(), 'panel-gate-'));
after(() => rmSync(scratch, { recursive: true, force: true }));
let n = 0;
function tree(launch: (l: Record<string, any>) => void, wrangler?: (w: string) => string) {
  const dir = join(scratch, `t${++n}`);
  cpSync(join(repo, 'config'), join(dir, 'config'), { recursive: true });
  for (const entry of readdirSync(repo)) if (!['.git', 'config', 'dist', '.wrangler', 'wrangler.jsonc'].includes(entry)) symlinkSync(join(repo, entry), join(dir, entry));
  const l = JSON.parse(readFileSync(join(repo, 'config/launch.json'), 'utf8'));
  launch(l);
  writeFileSync(join(dir, 'config/launch.json'), JSON.stringify(l));
  const w = readFileSync(join(repo, 'wrangler.jsonc'), 'utf8');
  writeFileSync(join(dir, 'wrangler.jsonc'), wrangler ? wrangler(w) : w);
  return dir;
}
const tsx = (dir: string, script: string, args: string[] = [], env = 'production') => {
  const run = spawnSync(join(repo, 'node_modules/.bin/tsx'), [join(repo, script), ...args], { cwd: dir, encoding: 'utf8', env: { ...process.env, APP_ENV: env, GUARD_BASE_REF: '' } });
  return { status: run.status, out: `${run.stdout}\n${run.stderr}` };
};
/** wrangler.jsonc sin ACCESS_TEAM_DOMAIN/ACCESS_AUD en env.production (los de la preview se conservan). */
const withoutProdAccess = (w: string) => {
  const i = w.indexOf('"production"');
  assert.ok(i > 0);
  return w.slice(0, i) + w.slice(i).replace(/"ACCESS_TEAM_DOMAIN": "[^"]*"/, '"ACCESS_TEAM_DOMAIN": ""').replace(/"ACCESS_AUD": "[^"]*"/, '"ACCESS_AUD": ""');
};
const ACCESS_BLOCKER = /ACCESS_TEAM_DOMAIN\/ACCESS_AUD de la app de Access del panel/;

test('launch:readiness producción: panelAccessGate=false no exige ACCESS_*; true, ausente o sin lanzar sí; las ACCESS_* presentes se aceptan', () => {
  const off = tsx(tree((l) => { l.panelAccessGate = false; }, withoutProdAccess), 'scripts/launch-readiness.ts');
  assert.doesNotMatch(off.out, ACCESS_BLOCKER, off.out);
  assert.equal(off.status, 0, off.out);
  assert.match(off.out, /Lanzamiento listo para «production»/);
  const present = tsx(tree((l) => { l.panelAccessGate = false; }), 'scripts/launch-readiness.ts');
  assert.equal(present.status, 0, present.out);
  for (const [name, mutate] of [['true', (l: any) => { l.panelAccessGate = true; }], ['ausente', (l: any) => { delete l.panelAccessGate; }], ['sin lanzar', (l: any) => { l.panelAccessGate = false; l.activated = false; }]] as const) {
    const run = tsx(tree(mutate, withoutProdAccess), 'scripts/launch-readiness.ts');
    assert.equal(run.status, 1, name);
    assert.match(run.out, ACCESS_BLOCKER, name);
  }
});

test('guard-content: panelAccessGate presente pero no booleano se rechaza; true y false se aceptan', () => {
  for (const bad of ['false', 'no', 0, null]) {
    const run = tsx(tree((l) => { l.panelAccessGate = bad; }), 'scripts/guard-content.ts');
    assert.equal(run.status, 1, String(bad));
    assert.match(run.out, /config\/launch\.json: panelAccessGate debe ser true o false\./, String(bad));
  }
  for (const ok of [true, false]) {
    const run = tsx(tree((l) => { l.panelAccessGate = ok; }), 'scripts/guard-content.ts');
    assert.doesNotMatch(run.out, /panelAccessGate/, String(ok));
  }
});
