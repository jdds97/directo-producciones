// Toda referencia a una pieza de la biblioteca del sitio (`*_ref`, `video_key`, pósteres por defecto) que lleva la semilla o el
// contrato debe existir en src/lib/media-registry.ts. Una clave que falta hace que la página responda 500 fuera de local
// (src/lib/media.ts: resolveImage/resolveVideo lanzan error), como el 500 de «Quiénes somos» del 01-12.
// El recorrido es por NOMBRE de campo (sufijo `_ref`, `video_key`), independiente de los metadatos del contrato, para que sirva de
// segunda comprobación frente a la de scripts/content-gate.ts.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { collections, lists } from '../src/cms/contract.ts';
import { mediaRegistry, videoRegistry, type MediaEntry } from '../src/lib/media-registry.ts';
import { m4PortfolioProjects } from '../src/lib/m4-portfolio-projects.ts';

type Registries = { images: Record<string, MediaEntry>; videos: Record<string, { src: string }>; pieces: Set<string> };
const real: Registries = { images: mediaRegistry, videos: videoRegistry, pieces: new Set(m4PortfolioProjects.map(project => project.key)) };
const drafts = JSON.parse(readFileSync('seed/content-drafts.json', 'utf8')) as { content: Record<string, { slug: string; data: Record<string, unknown> }[]> };

/** Referencias de la semilla: «colección/entrada.campo» → clave citada. */
function seedRefs(): { where: string; field: string; key: string }[] {
  return Object.entries(drafts.content).flatMap(([collection, entries]) => entries.flatMap(entry =>
    Object.entries(entry.data).filter(([field, value]) => (/_ref$/.test(field) || field === 'video_key') && typeof value === 'string' && value)
      .map(([field, key]) => ({ where: `${collection}/${entry.slug}.${field}`, field, key: key as string }))));
}
/** Referencias por defecto del contrato: ranuras de foto y de vídeo, y los valores `default` de los campos selector. */
function contractRefs(): { where: string; field: string; key: string }[] {
  const out: { where: string; field: string; key: string }[] = [];
  for (const col of collections) {
    for (const slot of col.images ?? []) out.push({ where: `contract ${col.slug}.${slot.slug}`, field: `${slot.slug}_ref`, key: slot.ref });
    for (const slot of col.videos ?? []) out.push({ where: `contract ${col.slug}.${slot.slug}`, field: `${slot.slug}_ref`, key: slot.ref });
    for (const f of col.fields) if (/_ref$/.test(f.slug) && f.default) out.push({ where: `contract ${col.slug}.${f.slug}`, field: f.slug, key: f.default });
  }
  for (const list of lists) for (const f of list.fields) for (const key of f.options ?? []) if (/_ref$/.test(f.slug)) out.push({ where: `contract ${list.slug}.${f.slug} (opción)`, field: f.slug, key });
  return out;
}
/** Citas que no existen en el registro dado. Los vídeos del sitio y las fotos son registros distintos; `video_key` nombra una pieza del portfolio. */
function missing(refs: { where: string; field: string; key: string }[], registries: Registries): string[] {
  return refs.filter(({ field, key }) => {
    if (field === 'video_key') return !registries.pieces.has(key);
    if (/video(_movil)?_ref$/.test(field)) return !Object.hasOwn(registries.videos, key);
    return !Object.hasOwn(registries.images, key);
  }).map(({ where, key }) => `${where} → «${key}»`);
}
/** Cada pieza del portfolio sin póster propio usa `coberturas/<nombre del póster>` de la biblioteca (site-content.getProjects). */
const pieceRefs = () => m4PortfolioProjects.map(project => ({ where: `pieza ${project.key} (póster)`, field: 'poster_ref', key: `coberturas/${project.poster.split('/').pop()!.replace(/\.webp$/, '')}` }));

test('la semilla y el contrato citan solo claves que existen en el registro de medios', () => {
  const refs = [...seedRefs(), ...contractRefs(), ...pieceRefs()];
  assert.ok(refs.length > 100, `se esperaban más de 100 referencias, hay ${refs.length}`);
  assert.deepEqual(missing(refs, real), []);
});

test('cubre fotos, vídeos y piezas del portfolio de la semilla', () => {
  const fields = new Set(seedRefs().map(ref => ref.field));
  for (const field of ['hero_foto_ref', 'hero_poster_ref', 'logo_ref', 'photo_ref', 'hero_video_ref', 'banda_video_movil_ref', 'video_key']) assert.ok(fields.has(field), `la semilla no cita ${field}`);
});

test('falla si se quita del registro (copia en memoria) una clave que usa la semilla o el contrato', () => {
  const refs = [...seedRefs(), ...contractRefs(), ...pieceRefs()];
  const photo = seedRefs().find(ref => ref.field === 'hero_foto_ref')!.key;
  const withoutPhoto = { ...real, images: Object.fromEntries(Object.entries(mediaRegistry).filter(([key]) => key !== photo)) };
  const lost = missing(refs, withoutPhoto);
  assert.ok(lost.length > 0 && lost.every(line => line.endsWith(`«${photo}»`)), `debía fallar solo por ${photo}: ${lost.join('; ')}`);
  assert.ok(lost.some(line => line.startsWith('page_quienes/main.hero_foto_ref')) || lost.some(line => line.startsWith('page_')), 'debe señalar la entrada que la cita');

  const video = contractRefs().find(ref => ref.field === 'hero_video_ref')!.key;
  const withoutVideo = { ...real, videos: Object.fromEntries(Object.entries(videoRegistry).filter(([key]) => key !== video)) };
  assert.ok(missing(refs, withoutVideo).length > 0, 'quitar un vídeo del registro debe detectarse');

  const piece = seedRefs().find(ref => ref.field === 'video_key')!.key;
  const withoutPiece = { ...real, pieces: new Set([...real.pieces].filter(key => key !== piece)) };
  assert.ok(missing(refs, withoutPiece).some(line => line.includes(`«${piece}»`)), 'quitar una pieza del portfolio debe detectarse');
  // El registro real no se ha tocado.
  assert.deepEqual(missing(refs, real), []);
});

test('Gonzalo Sánchez usa su retrato real: clave sin «provisional» y los archivos del srcset existen en public/', () => {
  const gonzalo = drafts.content.team.find(entry => entry.slug === 'gonzalo-sanchez')!;
  assert.equal(gonzalo.data.photo_ref, 'equipo/perfiles/gonzalo-sanchez');
  assert.equal(gonzalo.data.photo_alt, 'Gonzalo Sánchez');
  assert.deepEqual(Object.keys(mediaRegistry).filter(key => key.includes('provisional')), []);
  const entry = mediaRegistry['equipo/perfiles/gonzalo-sanchez'];
  const files = [entry.src, ...entry.srcset!.split(',').map(part => part.trim().split(' ')[0])];
  assert.ok(files.every(file => file.includes('gonzalo-sanchez-2026-')), files.join(', '));
  for (const file of files) assert.ok(existsSync(`public${file}`), `falta public${file}`);
});
