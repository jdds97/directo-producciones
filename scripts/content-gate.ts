// Puerta de contenido previa a producción: LEE la D1 del CMS (solo SELECT; nunca escribe) y sale con 1 y la lista de problemas si lo
// publicado rompería la web fuera de local. Es la lectura remota que `npm run launch:readiness` no hace (no se conecta a nada).
//   npm run content:gate -- --env production --confirm-d1 <database_id de DB en env.production de wrangler.jsonc>
//   npm run content:gate -- --env preview --confirm-d1 <id>
//   npm run content:gate -- --env local --confirm-d1 <id local> --persist-to .wrangler/<copia>   (ensayo en una persistencia local)
// Comprueba (cada regla reproduce un error que la web lanza hoy fuera de local):
//   (a) colecciones de página, legales, bloques compartidos y listas obligatorias sin entrada publicada  → site-content.published
//   (b) campos obligatorios del contrato vacíos en lo publicado                                          → site-content.pageCopy
//   (c) claves de medios (foto/vídeo del sitio, pieza del portfolio) que no están en el registro         → media.resolveImage/resolveVideo
//   (d) {{fact:…}} citados que no tienen aprobación válida                                                → site-content.resolveTokens
//   (e) captura de uso de medios no activa (sin ella la guarda de borrado de medios cuenta 0 usos)        → cms-seed-remote
// Códigos de salida: 0 pasa · 1 hay problemas en lo publicado · 2 uso incorrecto o D1 no legible. Solo lee IDs de wrangler.jsonc (no son
// secretos); la autenticación remota es la de wrangler (CLOUDFLARE_API_TOKEN o login), que este script nunca lee ni imprime.
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { collections, lists, type CollectionDef, type ListDef } from '../src/cms/contract.ts';
import { emptyRequiredFields } from '../src/lib/editorial-policy.ts';
import { approvedFact } from '../src/lib/facts.ts';
import { mediaRegistry, videoRegistry } from '../src/lib/media-registry.ts';
import { m4PortfolioProjects } from '../src/lib/m4-portfolio-projects.ts';

type Row = Record<string, unknown>;
/** Lo que lee la puerta: por colección, las filas publicadas (null = la tabla ec_<colección> no existe) y los estados de la captura de uso. */
export interface GateSnapshot { rows: Record<string, Row[] | null>; mediaUsage: string[] }

/** Listas que la web admite vacías (site-content: `published('projects', 50, true)`); el resto lanza error sin fichas publicadas. */
const OPTIONAL_LISTS = new Set(['projects']);
const TOKEN = /\{\{fact:([a-z0-9_.]+)\}\}/g;
const pieces = new Map<string, string>(m4PortfolioProjects.map(project => [project.key, `coberturas/${project.poster.split('/').pop()!.replace(/\.webp$/, '')}`]));
const filled = (value: unknown) => typeof value === 'string' && value.trim().length > 0;
const where = (slug: string, row: Row) => `${slug}/${String(row.slug ?? row.id ?? '?')}`;

/** Problemas de lo publicado; lista vacía = la puerta pasa. Función pura: la comparten el CLI y las pruebas. */
export function gateErrors(snapshot: GateSnapshot): string[] {
  const errors: string[] = [];
  const surfaces: { slug: string; routes: string[]; optional: boolean; collection?: CollectionDef; list?: ListDef }[] = [
    ...collections.map(collection => ({ slug: collection.slug, routes: collection.routes, optional: false, collection })),
    ...lists.map(list => ({ slug: list.slug, routes: list.routes, optional: OPTIONAL_LISTS.has(list.slug), list })),
  ];
  for (const { slug, routes, optional, collection, list } of surfaces) {
    const rows = snapshot.rows[slug];
    // (a) sin entrada publicada
    if (!rows?.length) {
      if (!optional) errors.push(`(a) ${slug} (rutas ${routes.join(', ')}): sin entrada publicada${rows === null ? ` (la tabla ec_${slug} no existe: D1 sin sembrar)` : ''}; la web responde 500.`);
      continue;
    }
    for (const row of rows) {
      const at = where(slug, row);
      // (b) campos obligatorios del contrato
      const empty = collection ? emptyRequiredFields(slug, row)
        : list!.fields.filter(f => f.required && (f.type === 'string' || f.type === 'text' ? !filled(row[f.slug]) : row[f.slug] === undefined || row[f.slug] === null || row[f.slug] === '')).map(f => f.label);
      if (empty.length) errors.push(`(b) ${at}: campos obligatorios vacíos en lo publicado: ${empty.join('; ')}.`);
      // (c) claves de medios que no existen en el registro
      const refs: { field: string; key: string; registry: string }[] = [];
      for (const f of collection?.fields ?? list!.fields) {
        const value = row[f.slug];
        if (!filled(value)) continue;
        if (f.media === 'ref' && !Object.hasOwn(mediaRegistry, value as string)) refs.push({ field: f.slug, key: value as string, registry: 'media-registry (fotos)' });
        if (f.media === 'vref' && !Object.hasOwn(videoRegistry, value as string)) refs.push({ field: f.slug, key: value as string, registry: 'media-registry (vídeos)' });
      }
      if (slug === 'projects' && filled(row.video_key)) {
        const poster = pieces.get(row.video_key as string);
        if (!poster) refs.push({ field: 'video_key', key: row.video_key as string, registry: 'piezas del portfolio (m4-portfolio-projects)' });
        else if (!filled(row.poster_ref) && !row.poster && !Object.hasOwn(mediaRegistry, poster)) refs.push({ field: 'poster_ref', key: poster, registry: 'media-registry (fotos), póster por defecto de la pieza' });
      }
      for (const { field, key, registry } of refs) errors.push(`(c) ${at}.${field}: cita «${key}», que no está en ${registry}; la web responde 500.`);
      // (d) hechos citados sin aprobación válida
      for (const [field, value] of Object.entries(row)) {
        if (typeof value !== 'string') continue;
        for (const id of new Set([...value.matchAll(TOKEN)].map(match => match[1]))) if (!approvedFact(id)) errors.push(`(d) ${at}.${field}: cita el hecho «${id}», que no tiene aprobación válida; la web responde 500.`);
      }
    }
  }
  // (e) captura de uso de medios
  if (!snapshot.mediaUsage.length || snapshot.mediaUsage.some(state => state !== 'active')) {
    errors.push(`(e) captura de uso de medios no activa (estado: ${snapshot.mediaUsage.join(', ') || 'sin registro'}): la guarda de borrado cuenta 0 usos y deja borrar imágenes publicadas. `
      + 'Repite scripts/cms-seed-remote.ts o, como administrador, POST /_emdash/api/admin/media-usage/activation con {"writersDrained": true} hasta «active».');
  }
  return errors;
}

// ── CLI ─────────────────────────────────────────────────────────────────────────────────────────────────────
const arg = (name: string) => { const i = process.argv.indexOf(name); return i > 1 ? process.argv[i + 1] : undefined; };
const fail = (message: string): never => { console.error(message); process.exit(2); };
const IDENT = /^[a-z0-9_]+$/;

async function main() {
  const env = arg('--env') ?? '';
  const local = env === 'local';
  const persist = arg('--persist-to');
  if (!['local', 'preview', 'production'].includes(env)) fail('Uso: --env preview|production|local --confirm-d1 <database_id de DB en wrangler.jsonc> [--persist-to .wrangler/<copia> (solo local)]');
  if (local ? !persist || !/^\.wrangler\/[\w.-]+$/.test(persist) : persist) fail('--persist-to .wrangler/<copia> es obligatorio con --env local y no se admite en remoto.');
  const { getPlatformProxy, unstable_readConfig } = await import('wrangler');
  // Destino: el DB del entorno en wrangler.jsonc, confirmado a mano (no se imprime el id para que la confirmación no sea copiar y pegar).
  const cfg = unstable_readConfig({ config: 'wrangler.jsonc', env: local ? undefined : env }, { hideWarnings: true });
  const d1 = (cfg.d1_databases ?? []).find((d: { binding: string }) => d.binding === 'DB') as { database_id?: string; database_name?: string } | undefined;
  if (!d1?.database_id || !d1.database_name) fail(`wrangler.jsonc (${env}): falta el binding DB.`);
  if (arg('--confirm-d1') !== d1!.database_id) fail(`Destino sin confirmar: --confirm-d1 debe ser el database_id de DB («${d1!.database_name}», env ${env}) en wrangler.jsonc.`);

  // Config mínima generada (solo el DB, `remote` en preview/producción) en .wrangler/tmp, ignorado: wrangler.jsonc no lleva bindings remotos.
  const configPath = '.wrangler/tmp/content-gate.json';
  mkdirSync('.wrangler/tmp', { recursive: true });
  writeFileSync(configPath, JSON.stringify({ name: 'content-gate', compatibility_date: cfg.compatibility_date, compatibility_flags: ['nodejs_compat'],
    d1_databases: [{ binding: 'DB', database_name: d1!.database_name, database_id: d1!.database_id, remote: !local }] }));
  const proxy = await getPlatformProxy<{ DB: { prepare(sql: string): { all(): Promise<{ results?: Row[] }> } } }>({ configPath, persist: local ? { path: `${persist}/v3` } : false, remoteBindings: !local });
  // Única vía de acceso a la D1: solo admite una sentencia SELECT.
  const read = async (query: string): Promise<Row[] | null> => {
    if (!/^\s*select\s[^;]*$/i.test(query)) throw new Error(`content-gate solo ejecuta SELECT: ${query}`);
    try { return (await proxy.env.DB.prepare(query).all()).results ?? []; }
    catch (error) { if (/no such table/i.test(String(error instanceof Error ? `${error.message} ${error.cause ?? ''}` : error))) return null; throw error; }
  };
  try {
    if ((await read('select count(*) as n from _emdash_collections')) === null) fail('D1 sin las migraciones de EmDash: aplica antes node scripts/emdash-migrate-ci.mjs <env>.');
    const rows: GateSnapshot['rows'] = {};
    for (const slug of [...collections.map(c => c.slug), ...lists.map(l => l.slug)]) {
      if (!IDENT.test(slug)) throw new Error(`Identificador de colección no válido: ${slug}`);
      rows[slug] = await read(`select * from ec_${slug} where status = 'published' and deleted_at is null`);
    }
    const mediaUsage = ((await read('select state from _emdash_media_usage_activation')) ?? []).map(row => String(row.state));
    const errors = gateErrors({ rows, mediaUsage });
    const published = Object.values(rows).reduce((n, list) => n + (list?.length ?? 0), 0);
    if (errors.length) {
      console.error(`Puerta de contenido: FALLA para «${env}» (${errors.length} problemas en lo publicado de ${d1!.database_name}):`);
      for (const error of errors) console.error(` - ${error}`);
      process.exitCode = 1;
    } else console.log(`Puerta de contenido: OK para «${env}» (D1 ${d1!.database_name}${local ? `, local ${persist}` : ', remoto'}): ${published} entradas publicadas leídas de ${Object.keys(rows).length} colecciones; captura de uso de medios activa.`);
  } finally { await proxy.dispose(); }
}
if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) await main();
