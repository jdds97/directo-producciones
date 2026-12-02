// Puerta de contenido (scripts/content-gate.ts): lee la D1 del CMS y falla si lo publicado rompería la web fuera de local.
//  · Pruebas rápidas: la lógica pura (`gateErrors`) con instantáneas sintéticas construidas desde la semilla.
//  · Ensayo con una D1 local nueva (.wrangler/content-gate-test-<pid>): se siembra todo publicado, se ejecuta la puerta como CLI y se
//    comprueba que pasa, que falla al despublicar una página / romper una referencia / desactivar la captura de uso, y que no escribe.
//    Tarda ~2 min (workerd, migraciones y varias pasadas del script): fuera de `npm run test:cms` salvo con CONTENT_GATE_E2E=1.
import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { Kysely, sql } from 'kysely';
import { D1Dialect } from 'kysely-d1';
import { getPlatformProxy, unstable_readConfig } from 'wrangler';
import { applySeed } from 'emdash/seed';
import { runMigrations } from 'emdash/db';
import { ContentRepository, handleMediaUsageActivationAdvance } from 'emdash';
import { gateErrors, type GateSnapshot } from '../scripts/content-gate.ts';

type Entry = { id: string; slug: string; data: Record<string, unknown> };
const drafts = JSON.parse(readFileSync('seed/content-drafts.json', 'utf8')) as { content: Record<string, Entry[]> };
const base = JSON.parse(readFileSync('seed/seed.json', 'utf8'));

/** Instantánea «todo publicado, captura activa»: lo que lee la puerta en una D1 sembrada y publicada. */
function healthy(): GateSnapshot {
  const rows: GateSnapshot['rows'] = {};
  for (const [collection, entries] of Object.entries(drafts.content)) if (collection !== 'posts') rows[collection] = entries.map(entry => ({ ...entry.data, id: entry.id, slug: entry.slug }));
  return { rows, mediaUsage: ['active'] };
}
const edit = (snapshot: GateSnapshot, collection: string, change: (row: Record<string, unknown>) => void, index = 0) => { change(snapshot.rows[collection]![index]); return snapshot; };

test('la semilla publicada con la captura de uso activa pasa la puerta', () => {
  assert.deepEqual(gateErrors(healthy()), []);
});

test('(a) una página sin entrada publicada falla y nombra la colección y sus rutas', () => {
  const snapshot = healthy();
  snapshot.rows.page_quienes = [];
  const errors = gateErrors(snapshot);
  assert.equal(errors.length, 1);
  assert.match(errors[0], /page_quienes/);
  assert.match(errors[0], /\/quienes-somos\//);
  assert.match(errors[0], /sin entrada publicada/);
});

test('(a) la tabla de la colección ausente (D1 sin sembrar) también falla; bloques compartidos y listas obligatorias incluidos', () => {
  const snapshot = healthy();
  snapshot.rows.site_blocks = null;
  snapshot.rows.team = [];
  const errors = gateErrors(snapshot);
  assert.ok(errors.some(e => /site_blocks/.test(e) && /sin entrada publicada/.test(e)), errors.join('\n'));
  assert.ok(errors.some(e => /team/.test(e) && /sin entrada publicada/.test(e)), errors.join('\n'));
});

test('(a) una lista que puede estar vacía (projects) no falla sin fichas publicadas', () => {
  const snapshot = healthy();
  snapshot.rows.projects = [];
  assert.deepEqual(gateErrors(snapshot), []);
});

test('(b) a lo publicado le falta un campo obligatorio del contrato', () => {
  const snapshot = edit(healthy(), 'page_home', row => { row.hero_linea_1 = '  '; });
  const errors = gateErrors(snapshot);
  assert.equal(errors.length, 1);
  assert.match(errors[0], /page_home/);
  assert.match(errors[0], /Titular, línea 1/);
  const missingField = edit(healthy(), 'clients', row => { delete row.name; });
  assert.ok(gateErrors(missingField).some(e => /clients/.test(e) && /Nombre/.test(e)));
});

test('(c) lo publicado cita una clave de medio que no está en el registro', () => {
  const photo = edit(healthy(), 'page_quienes', row => { row.hero_foto_ref = 'equipo/foto-borrada'; });
  const errors = gateErrors(photo);
  assert.equal(errors.length, 1);
  assert.match(errors[0], /page_quienes/);
  assert.match(errors[0], /hero_foto_ref/);
  assert.match(errors[0], /equipo\/foto-borrada/);
  const video = edit(healthy(), 'page_home', row => { row.hero_video_ref = 'coberturas/no-existe'; });
  assert.ok(gateErrors(video).some(e => /hero_video_ref/.test(e) && /coberturas\/no-existe/.test(e)));
  const list = edit(healthy(), 'clients', row => { row.logo_ref = 'logos/no-existe'; }, 2);
  assert.ok(gateErrors(list).some(e => /clients/.test(e) && /logos\/no-existe/.test(e)));
  const piece = edit(healthy(), 'projects', row => { row.video_key = 'pieza-que-no-existe'; });
  assert.ok(gateErrors(piece).some(e => /projects/.test(e) && /pieza-que-no-existe/.test(e)));
});

test('(d) lo publicado cita un {{fact:…}} sin aprobación; uno aprobado pasa', () => {
  const bad = edit(healthy(), 'page_home', row => { row.hero_eyebrow = 'Escríbenos a {{fact:contact.no_existe}}'; });
  const errors = gateErrors(bad);
  assert.equal(errors.length, 1);
  assert.match(errors[0], /page_home/);
  assert.match(errors[0], /hero_eyebrow/);
  assert.match(errors[0], /contact\.no_existe/);
  const good = edit(healthy(), 'page_home', row => { row.hero_eyebrow = 'Somos {{fact:entity.legal_name}}'; });
  assert.deepEqual(gateErrors(good), []);
});

test('(e) la captura de uso de medios no activa (ausente, en curso o expandida) falla', () => {
  for (const mediaUsage of [[], ['activating'], ['expanded']]) {
    const snapshot = { ...healthy(), mediaUsage };
    const errors = gateErrors(snapshot);
    assert.equal(errors.length, 1, `estado ${JSON.stringify(mediaUsage)}`);
    assert.match(errors[0], /captura de uso de medios/);
  }
});

test('lista todos los fallos a la vez, no solo el primero', () => {
  const snapshot = healthy();
  snapshot.rows.page_quienes = [];
  edit(snapshot, 'page_home', row => { row.hero_eyebrow = '{{fact:contact.no_existe}}'; });
  snapshot.mediaUsage = [];
  assert.equal(gateErrors(snapshot).length, 3);
});

// ── Ensayo con una D1 local nueva ──────────────────────────────────────────────────────────────────────────
const PERSIST = `.wrangler/content-gate-test-${process.pid}`;
const d1 = (unstable_readConfig({ config: 'wrangler.jsonc' }, { hideWarnings: true }).d1_databases ?? []).find((d: { binding: string }) => d.binding === 'DB') as { database_id: string; database_name: string };
// D1 no admite el `pragma_table_info` cruzado del introspector de Kysely (como en cms-seed-sync.test.ts).
class MigrationD1Dialect extends D1Dialect {
  createIntrospector(db: Kysely<any>) {
    const getTables = async () => (await sql<{ name: string }>`select name from sqlite_master where type = 'table' and name not like 'sqlite_%' and name not like '_cf_%'`.execute(db)).rows
      .map(({ name }) => ({ name, isView: false, isForeign: false, columns: [] }));
    return { getSchemas: async () => [], getTables, getMetadata: async () => ({ tables: await getTables() }) };
  }
}
async function open() {
  mkdirSync(PERSIST, { recursive: true });
  writeFileSync(`${PERSIST}/wrangler.json`, JSON.stringify({ name: 'content-gate-test', compatibility_date: '2025-01-01', d1_databases: [{ binding: 'DB', database_name: d1.database_name, database_id: d1.database_id }] }));
  const proxy = await getPlatformProxy<{ DB: ConstructorParameters<typeof D1Dialect>[0]['database'] }>({ configPath: `${PERSIST}/wrangler.json`, persist: { path: `${PERSIST}/v3` } });
  const db = new Kysely<any>({ dialect: new MigrationD1Dialect({ database: proxy.env.DB }) });
  return { db, close: async () => { await db.destroy(); await proxy.dispose(); } };
}
const gate = (...extra: string[]) => spawnSync('npx', ['tsx', 'scripts/content-gate.ts', '--env', 'local', '--confirm-d1', d1.database_id, '--persist-to', PERSIST, ...extra], { encoding: 'utf8' });
// Huella de todo lo que podría escribir la puerta: contenido, revisiones, opciones y estado de la captura de uso.
async function fingerprint(): Promise<string> {
  const { db, close } = await open();
  try {
    const hash = createHash('sha256');
    for (const table of [...Object.keys(drafts.content).map(c => `ec_${c}`), 'revisions', 'options', '_emdash_media_usage_activation']) {
      hash.update(JSON.stringify((await sql.raw(`select * from ${table}`).execute(db).catch(() => ({ rows: [] }))).rows));
    }
    return hash.digest('hex');
  } finally { await close(); }
}

test('D1 local nueva: pasa con la semilla publicada; falla al despublicar una página, romper una referencia o desactivar la captura; nunca escribe', { timeout: 900_000, skip: !process.env.CONTENT_GATE_E2E && 'ensayo lento: CONTENT_GATE_E2E=1 APP_ENV=local npx tsx --test tests/content-gate.test.ts' }, async t => {
  t.after(() => rmSync(PERSIST, { recursive: true, force: true }));
  const { db, close } = await open();
  let quienes = '';
  try {
    await runMigrations(db);
    // Como cms-seed-remote: captura de uso activa antes de crear colecciones y entradas.
    for (let calls = 0; ; calls++) {
      const step = await handleMediaUsageActivationAdvance(db, { writersDrained: true });
      if (step.success && step.data.outcome === 'active') break;
      assert.ok(step.success && calls < 200, 'la captura de uso no llegó a «active»');
    }
    const content = Object.fromEntries(Object.entries(drafts.content).map(([collection, entries]) => [collection, entries.map(entry => ({ ...entry, status: 'published' as const }))]));
    await applySeed(db, { ...base, content: undefined }, { includeContent: false, onConflict: 'skip' });
    await applySeed(db, { ...base, content: undefined, taxonomies: undefined, settings: undefined, collections: base.collections.filter((c: { slug: string }) => c.slug !== 'posts') }, { includeContent: false, onConflict: 'update' });
    await applySeed(db, { version: '1', taxonomies: base.taxonomies, content }, { includeContent: true, onConflict: 'skip' });
    quienes = (await new ContentRepository(db).findBySlug('page_quienes', 'main'))!.id;
  } finally { await close(); }

  const before = await fingerprint();
  const ok = gate();
  t.diagnostic(`${ok.stdout}${ok.stderr}`.trim());
  assert.equal(ok.status, 0, `${ok.stdout}\n${ok.stderr}`);
  assert.match(ok.stdout, /Puerta de contenido: OK/);
  assert.equal(await fingerprint(), before, 'la puerta no debe escribir en la D1');

  // Despublicar una página (como retirarla en el panel).
  let handle = await open();
  try { await new ContentRepository(handle.db).unpublish('page_quienes', quienes); } finally { await handle.close(); }
  const unpublished = gate();
  t.diagnostic(`${unpublished.stdout}${unpublished.stderr}`.trim());
  assert.equal(unpublished.status, 1);
  assert.match(unpublished.stderr, /page_quienes/);
  assert.match(unpublished.stderr, /sin entrada publicada/);
  handle = await open();
  try { await new ContentRepository(handle.db).publish('page_quienes', quienes); } finally { await handle.close(); }
  assert.equal(gate().status, 0, 'republicada: vuelve a pasar');

  // Romper una referencia de medios publicada.
  handle = await open();
  try { await sql`update ec_page_quienes set hero_foto_ref = 'equipo/foto-borrada' where id = ${quienes}`.execute(handle.db); } finally { await handle.close(); }
  const broken = gate();
  t.diagnostic(`${broken.stdout}${broken.stderr}`.trim());
  assert.equal(broken.status, 1);
  assert.match(broken.stderr, /page_quienes\/main\.hero_foto_ref/);
  assert.match(broken.stderr, /equipo\/foto-borrada/);
  handle = await open();
  try { await sql`update ec_page_quienes set hero_foto_ref = 'equipo/equipo-10-sin-botella' where id = ${quienes}`.execute(handle.db); } finally { await handle.close(); }
  assert.equal(gate().status, 0, 'referencia restaurada: vuelve a pasar');

  // Captura de uso de medios no activa.
  handle = await open();
  try { await sql`update _emdash_media_usage_activation set state = 'activating'`.execute(handle.db); } finally { await handle.close(); }
  const idle = gate();
  t.diagnostic(`${idle.stdout}${idle.stderr}`.trim());
  assert.equal(idle.status, 1);
  assert.match(idle.stderr, /captura de uso de medios/);

  // Destino sin confirmar o entorno inválido: sale con 2 y no abre la D1.
  assert.equal(spawnSync('npx', ['tsx', 'scripts/content-gate.ts', '--env', 'local', '--confirm-d1', 'x', '--persist-to', PERSIST], { encoding: 'utf8' }).status, 2);
  assert.equal(spawnSync('npx', ['tsx', 'scripts/content-gate.ts', '--env', 'staging'], { encoding: 'utf8' }).status, 2);
});
