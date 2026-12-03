// Garantías de la copia programada (.github/workflows/backup.yml) y de la parte de scripts/cms-backup.mjs que usa. Todo local y sin red:
// el YAML se lee y se ejecutan sus pasos de shell con `age` y `npx` simulados (un `npx` falso que registra las órdenes y guarda lo «subido»).
// El repositorio y los registros de CI son PÚBLICOS: la copia no puede salir en un artefacto ni en el log.
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { chmodSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { parse } from 'yaml';

type Step = { id?: string; name?: string; run?: string; uses?: string; env?: Record<string, string> };
const source = readFileSync('.github/workflows/backup.yml', 'utf8');
const workflow = parse(source) as { on: Record<string, unknown>; jobs: Record<string, { if?: string; environment?: unknown; env?: Record<string, string>; steps: Step[] }>; permissions?: Record<string, string> };
const job = workflow.jobs.backup;
const steps = job.steps;
const step = (id: string) => { const s = steps.find(x => x.id === id); assert.ok(s?.run, `falta el paso «${id}»`); return s!; };
const runs = steps.flatMap(s => (s.run ? [s.run] : []));

// Clave pública age sintética (la de los ejemplos públicos de age): construida aquí para no dejar nada que parezca una clave privada.
const PUBLIC_KEY = 'age1' + 'ql3z7hjy54pw3hyww5ayyfg7zqgvc7w3j2elw8zmrj2kg5sfn9aqmcac8p';
const PRIVATE_KEY = ['AGE', 'SECRET', 'KEY', '1QQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQ'].join('-');
const AGE_HEADER = 'age-encryption.org/v1';

// Herramientas simuladas en un directorio temporal (siempre fuera del repositorio).
const scratch = mkdtempSync(join(tmpdir(), 'backup-wf-'));
test.after(() => rmSync(scratch, { recursive: true, force: true }));
const bin = join(scratch, 'bin');
mkdirSync(bin);
const script = (name: string, body: string) => { writeFileSync(join(bin, name), body); chmodSync(join(bin, name), 0o755); };
script('age', `#!/usr/bin/env node
const fs = require('fs'); const a = process.argv.slice(2);
if (process.env.FAKE_AGE_FAIL) { console.error('age: fallo simulado'); process.exit(1); }
const out = a[a.indexOf('-o') + 1], input = a[a.length - 1];
if (a[a.indexOf('-r') + 1] !== process.env.EXPECT_RECIPIENT) { console.error('destinatario inesperado'); process.exit(1); }
fs.writeFileSync(out, '${AGE_HEADER}\\n' + Buffer.from(fs.readFileSync(input)).toString('base64'));
`);
script('npx', `#!/usr/bin/env node
const fs = require('fs'); const a = process.argv.slice(2);
fs.appendFileSync(process.env.NPX_LOG, a.join(' ') + '\\n');
const [tool, area, kind, verb, path] = a;
const flag = (n) => a[a.indexOf(n) + 1];
const store = process.env.NPX_STORE;
if (tool === 'wrangler' && area === 'r2' && kind === 'object') {
  const file = path && path.replace(/[^\\w.-]/g, '_');
  if (verb === 'put') fs.copyFileSync(flag('--file'), store + '/' + file);
  if (verb === 'get') fs.copyFileSync(store + '/' + file, flag('--file'));
  if (verb === 'delete') { try { fs.unlinkSync(store + '/' + file); } catch {} }
}
`);

const baseEnv = (extra: Record<string, string> = {}) => ({
  PATH: `${bin}:${process.env.PATH}`, HOME: scratch, ...(job.env ?? {}), RUNNER_TEMP: scratch,
  NPX_LOG: join(scratch, 'npx.log'), NPX_STORE: join(scratch, 'store'), ...extra,
});
const exec = (id: string, extra: Record<string, string> = {}) =>
  spawnSync('bash', ['--noprofile', '--norc', '-eo', 'pipefail', '-c', step(id).run!], { env: baseEnv(extra), encoding: 'utf8', cwd: scratch });
const reset = () => { rmSync(join(scratch, 'store'), { recursive: true, force: true }); mkdirSync(join(scratch, 'store')); rmSync(join(scratch, 'npx.log'), { force: true }); writeFileSync(join(scratch, 'npx.log'), ''); };
const logged = () => readFileSync(join(scratch, 'npx.log'), 'utf8').split('\n').filter(Boolean);
const files = (job.env?.BACKUP_FILES ?? '').split(/\s+/).filter(Boolean);

test('se ejecuta a diario y a mano, en el entorno production y solo con el lanzamiento activado (o manual)', () => {
  const on = workflow.on as { schedule?: { cron: string }[]; workflow_dispatch?: unknown };
  assert.equal(on.schedule?.length, 1, 'un único cron');
  assert.match(on.schedule![0].cron, /^\d{1,2} \d{1,2} \* \* \*$/, 'diario (minuto hora * * *)');
  assert.ok('workflow_dispatch' in on, 'también manual');
  assert.equal(job.environment, 'production');
  assert.match(job.if ?? '', /vars\.LAUNCH_ACTIVATED == 'true'/);
  assert.match(job.if ?? '', /github\.event_name == 'workflow_dispatch'/);
  assert.deepEqual(workflow.permissions, { contents: 'read' }, 'el token del workflow solo lee el repositorio');
  assert.equal(job.env?.BACKUP_BUCKET, 'directo-producciones-backups');
});

test('no hay artefactos ni cachés de la copia: la copia solo sale hacia el bucket privado, cifrada', () => {
  assert.doesNotMatch(source, /upload-[a-z-]*artifact|download-artifact|actions\/cache/i);
  assert.ok(!steps.some(s => /artifact/i.test(s.uses ?? '')), 'ningún paso usa artefactos');
  for (const s of steps) if (s.uses) assert.match(s.uses, /^actions\/(checkout|setup-node)@[0-9a-f]{40}/, 'acciones fijadas por hash y solo las de GitHub');
});

test('el cifrado es obligatorio: sin BACKUP_RECIPIENT válido falla con un mensaje claro y no se llama a nada remoto', () => {
  const order = ['recipient', 'export', 'encrypt', 'upload', 'retention'].map(id => steps.findIndex(s => s.id === id));
  assert.ok(order.every(i => i >= 0) && order.every((i, k) => k === 0 || i > order[k - 1]), 'orden: comprobar clave → exportar → cifrar → subir → retención');
  assert.ok(steps.findIndex(s => s.id === 'recipient') < steps.findIndex(s => /cms-backup/.test(s.run ?? '')), 'la clave se comprueba antes de exportar nada');
  for (const [label, value] of [['vacía', ''], ['clave privada en lugar de la pública', PRIVATE_KEY], ['texto cualquiera', 'no-es-una-clave']] as const) {
    reset();
    const r = exec('recipient', { BACKUP_RECIPIENT: value });
    assert.notEqual(r.status, 0, `${label}: debe fallar`);
    assert.match(r.stderr + r.stdout, /BACKUP_RECIPIENT/, `${label}: mensaje claro`);
    if (value) assert.ok(!(r.stderr + r.stdout).includes(value), `${label}: no imprime el valor`);
    assert.deepEqual(logged(), [], `${label}: sin llamadas remotas`);
  }
  assert.equal(exec('recipient', { BACKUP_RECIPIENT: PUBLIC_KEY }).status, 0, 'una clave pública age pasa');
});

test('cifrar: cada archivo sale como .age con cabecera age, el texto plano se borra y, si age falla, no queda nada para subir', () => {
  const plain = join(scratch, 'backup-plain'), enc = join(scratch, 'backup-enc');
  const seed = () => { rmSync(plain, { recursive: true, force: true }); rmSync(enc, { recursive: true, force: true }); mkdirSync(plain); for (const f of files) writeFileSync(join(plain, f), `contenido de ${f}`); };
  assert.ok(files.length >= 3 && files.includes('DB.sql') && files.includes('CONTACT_DB.sql') && files.includes('MEDIA-INVENTARIO.json'), 'DB, CONTACT_DB e inventario de medios');
  seed(); reset();
  const ok = exec('encrypt', { BACKUP_RECIPIENT: PUBLIC_KEY, EXPECT_RECIPIENT: PUBLIC_KEY });
  assert.equal(ok.status, 0, ok.stderr);
  assert.deepEqual(readdirSync(enc).sort(), files.map(f => `${f}.age`).sort());
  for (const f of files) assert.ok(readFileSync(join(enc, `${f}.age`), 'utf8').startsWith(AGE_HEADER));
  assert.ok(!existsSync(plain), 'el texto plano se borra');
  assert.ok(!(ok.stdout + ok.stderr).includes('contenido de'), 'nada del contenido en la salida');
  seed(); reset();
  const bad = exec('encrypt', { BACKUP_RECIPIENT: PUBLIC_KEY, EXPECT_RECIPIENT: PUBLIC_KEY, FAKE_AGE_FAIL: '1' });
  assert.notEqual(bad.status, 0, 'si age falla, el paso falla');
  assert.ok(!existsSync(plain), 'tampoco queda el texto plano');
  assert.ok(!existsSync(enc), 'ni copias cifradas a medias');
});

test('subir: solo archivos .age, al bucket privado bajo d1/AAAA-MM-DD/, comprobados al releerlos', () => {
  const enc = join(scratch, 'backup-enc');
  rmSync(enc, { recursive: true, force: true }); mkdirSync(enc);
  for (const f of files) writeFileSync(join(enc, `${f}.age`), `${AGE_HEADER}\ncifrado de ${f}`);
  writeFileSync(join(enc, 'texto-plano.sql'), 'NO debe subirse'); // un archivo sin cifrar que se cuele: no se sube
  reset();
  const r = exec('upload');
  assert.equal(r.status, 0, r.stderr);
  const day = new Date().toISOString().slice(0, 10);
  const puts = logged().filter(l => / r2 object put /.test(` ${l} `));
  assert.deepEqual(puts.map(l => l.split(' ')[4]).sort(), files.map(f => `directo-producciones-backups/d1/${day}/${f}.age`).sort());
  for (const l of puts) {
    assert.match(l, /--file \S+\.age(\s|$)/);
    assert.match(l, /--remote/);
    assert.match(l, /--jurisdiction eu/);
    assert.match(l, /--env production/);
  }
  assert.ok(!logged().some(l => /texto-plano|NO debe subirse/.test(l)), 'lo no cifrado no se sube');
  assert.equal(logged().filter(l => / r2 object get /.test(` ${l} `)).length, files.length, 'relee cada objeto subido');
  assert.ok(!(r.stdout + r.stderr).includes('cifrado de'), 'nada del contenido en la salida');
  // Si falta el cifrado de alguno, no sube nada.
  mkdirSync(enc, { recursive: true });
  for (const f of files.slice(1)) writeFileSync(join(enc, `${f}.age`), `${AGE_HEADER}\ncifrado de ${f}`);
  reset();
  assert.notEqual(exec('upload').status, 0);
  assert.deepEqual(logged().filter(l => / r2 object put /.test(` ${l} `)), [], 'sin copia completa no se sube ninguna');
});

test('retención: borra solo las copias de más de 30 días (nunca las recientes)', () => {
  reset();
  const r = exec('retention');
  assert.equal(r.status, 0, r.stderr);
  const deletes = logged().filter(l => / r2 object delete /.test(` ${l} `));
  assert.ok(deletes.length >= files.length, 'borra al menos el día 31');
  const limit = Date.now() - 31 * 86400_000;
  const dates = new Set<string>();
  for (const l of deletes) {
    const m = /^wrangler r2 object delete directo-producciones-backups\/d1\/(\d{4}-\d{2}-\d{2})\/(\S+)\.age /.exec(l);
    assert.ok(m, `ruta inesperada: ${l}`);
    assert.ok(files.includes(m![2]));
    assert.ok(Date.parse(`${m![1]}T23:59:59Z`) <= limit + 86400_000, `${m![1]} no tiene más de 30 días`);
    dates.add(m![1]);
  }
  const day31 = new Date(Date.now() - 31 * 86400_000).toISOString().slice(0, 10);
  assert.ok(dates.has(day31), 'incluye el día 31');
  const recent = new Date(Date.now() - 30 * 86400_000).toISOString().slice(0, 10);
  assert.ok(!dates.has(recent), 'el día 30 se conserva');
});

test('ni cat ni echo del volcado: ningún paso imprime contenido, claves ni activa trazas', () => {
  for (const run of runs) {
    for (const line of run.split('\n')) {
      assert.doesNotMatch(line, /\b(cat|tee|xargs|less|more|od|xxd)\b/, `comando que vuelca contenido: ${line.trim()}`);
      assert.doesNotMatch(line, /\bset -[a-z]*x|bash -x|ACTIONS_STEP_DEBUG|--json|d1 execute|\bd1 export\b/, `traza o consulta directa: ${line.trim()}`);
      if (/^\s*(echo|printf)\b/.test(line)) assert.doesNotMatch(line, /\.sql|\.json|plain|\$\{?(BACKUP_RECIPIENT|f|name|file)\b|\$\(/, `echo de algo que no es un mensaje fijo: ${line.trim()}`);
    }
  }
  const exportRun = step('export').run!;
  assert.match(exportRun, /cms-backup\.mjs export --env production --only d1,inventory --out "\$RUNNER_TEMP\//, 'las D1 y el inventario salen por cms-backup (wrangler d1 export)');
  assert.doesNotMatch(exportRun, />|\|/, 'la salida del export no se redirige ni se encadena');
  // Los secretos solo llegan a los pasos que los usan.
  assert.equal(job.env?.CLOUDFLARE_API_TOKEN, undefined);
  for (const id of ['export', 'upload', 'retention']) assert.match(JSON.stringify(step(id).env), /secrets\.CLOUDFLARE_API_TOKEN/);
});

// --- scripts/cms-backup.mjs export --only (parcial, sin red) ---
const jsonOut = (rows: unknown) => JSON.stringify([{ results: rows }]);
const exportEnv = () => ({ PATH: `${bin}:${process.env.PATH}`, NPX_LOG: join(scratch, 'npx.log'), NPX_STORE: join(scratch, 'store') });
const writeBackupNpx = () => script('npx', `#!/usr/bin/env node
const fs = require('fs'); const a = process.argv.slice(2);
fs.appendFileSync(process.env.NPX_LOG, a.join(' ') + '\\n');
const sql = a[a.indexOf('--command') + 1] ?? '';
if (a[1] === 'd1' && a[2] === 'execute' && /sqlite_master/.test(sql)) process.stdout.write(${JSON.stringify(jsonOut([
  { type: 'table', name: 'items', tbl_name: 'items', sql: 'CREATE TABLE items (id INTEGER PRIMARY KEY, v TEXT)' },
  { type: 'table', name: 'auth_tokens', tbl_name: 'auth_tokens', sql: 'CREATE TABLE auth_tokens (hash TEXT)' },
]))});
else if (a[1] === 'd1' && a[2] === 'execute') process.stdout.write(${JSON.stringify(jsonOut([
  { storage_key: '01AAA.jpg', mime_type: 'image/jpeg', size: 123, content_hash: 'sha1:abc' },
  { storage_key: '01BBB.png', mime_type: 'image/png', size: 45, content_hash: null },
]))});
else if (a[1] === 'd1' && a[2] === 'export') fs.writeFileSync(a[a.indexOf('--output') + 1], "INSERT INTO items VALUES (1, 'dato');\\n");
else { console.error('llamada inesperada: ' + a.join(' ')); process.exit(9); }
`);

test('cms-backup export --only d1,inventory: solo D1 e inventario de medios (sin descargar objetos ni KV) y nada fuera de lo pedido', () => {
  writeBackupNpx(); reset();
  const out = join(scratch, 'export-parcial');
  const r = spawnSync('node', ['scripts/cms-backup.mjs', 'export', '--env', 'production', '--only', 'd1,inventory', '--out', out], { env: exportEnv(), encoding: 'utf8' });
  assert.equal(r.status, 0, r.stderr);
  assert.deepEqual(readdirSync(out).sort(), ['CONTACT_DB.sql', 'DB.sql', 'MEDIA-INVENTARIO.json', 'RESTAURAR.txt', 'manifest.json']);
  const inventory = JSON.parse(readFileSync(join(out, 'MEDIA-INVENTARIO.json'), 'utf8'));
  assert.equal(inventory.bucket, 'directo-producciones-media');
  assert.deepEqual(inventory.objects, [{ key: '01AAA.jpg', bytes: 123, hash: 'sha1:abc' }, { key: '01BBB.png', bytes: 45, hash: null }]);
  const db = readFileSync(join(out, 'DB.sql'), 'utf8');
  assert.match(db, /CREATE TABLE items/);
  assert.match(db, /INSERT INTO items VALUES \(1, 'dato'\)/);
  const calls = logged();
  assert.ok(calls.some(l => /^wrangler d1 export directo-producciones-cms /.test(l)) && calls.some(l => /^wrangler d1 export directo-producciones-solicitudes /.test(l)), 'wrangler d1 export de las dos bases');
  assert.ok(calls.every(l => /--remote/.test(l) && /--env production/.test(l)), 'siempre contra producción y en remoto');
  assert.ok(!calls.some(l => / r2 object | kv /.test(` ${l} `)), 'ni objetos de R2 ni KV');
  assert.ok(!(r.stdout + r.stderr).includes('dato'), 'el contenido no sale por la consola');
  const manifest = JSON.parse(readFileSync(join(out, 'manifest.json'), 'utf8'));
  assert.deepEqual(manifest.d1, ['directo-producciones-cms', 'directo-producciones-solicitudes']);
  assert.equal(manifest.mediaR2, null);
  assert.equal(manifest.mediaKvKeys, null);
  assert.equal(manifest.mediaInventory.objects, 2);
});

test('cms-backup export --only con una parte desconocida: uso incorrecto, código 2 y nada escrito ni llamado', () => {
  writeBackupNpx(); reset();
  const out = join(scratch, 'export-mal');
  const r = spawnSync('node', ['scripts/cms-backup.mjs', 'export', '--env', 'production', '--only', 'd1,todo', '--out', out], { env: exportEnv(), encoding: 'utf8' });
  assert.equal(r.status, 2);
  assert.match(r.stderr, /--only/);
  assert.ok(!existsSync(out));
  assert.deepEqual(logged(), []);
});

test('cms-backup export sin --only conserva su comportamiento: D1, objetos de R2 y KV, sin inventario', () => {
  writeBackupNpx(); reset();
  const out = join(scratch, 'export-completo');
  script('npx', readFileSync(join(bin, 'npx'), 'utf8').replace("else { console.error", `else if (a[1] === 'r2' && a[2] === 'object' && a[3] === 'get') fs.writeFileSync(a[a.indexOf('--file') + 1], 'x');
else if (a[1] === 'kv' && a[2] === 'key' && a[3] === 'list') process.stdout.write('[]');
else { console.error`));
  const r = spawnSync('node', ['scripts/cms-backup.mjs', 'export', '--env', 'production', '--out', out], { env: exportEnv(), encoding: 'utf8' });
  // Los objetos simulados no coinciden con el tamaño de la D1 (1 byte ≠ 123): el script lo señala y sale con 1, como siempre.
  assert.equal(r.status, 1, r.stderr);
  assert.deepEqual(readdirSync(out).sort(), ['CONTACT_DB.sql', 'DB.sql', 'MEDIA', 'MEDIA.json', 'MEDIA_KV-001.json', 'RESTAURAR.txt', 'manifest.json']);
  assert.ok(logged().some(l => / r2 object get /.test(` ${l} `)));
  assert.ok(logged().some(l => / kv key list /.test(` ${l} `)));
  assert.ok(!existsSync(join(out, 'MEDIA-INVENTARIO.json')));
  assert.match(readFileSync(join(out, 'RESTAURAR.txt'), 'utf8'), /MEDIA \(R2 directo-producciones-media, jurisdicción eu\)/);
});
