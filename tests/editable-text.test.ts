// Texto visible que estaba escrito en los componentes y ahora es un campo del contrato (editable en el panel).
// El valor inicial es el texto que ya tenía la web, así que la página no cambia; los datos legales (cifras, teléfono, correos, redes)
// siguen saliendo de los hechos aprobados y no son campos.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { collections, lists, fixedKeys } from '../src/cms/contract.ts';
import { SERVICES } from '../src/lib/contact-mail.ts';
import drafts from '../seed/content-drafts.json' with { type: 'json' };
import draft from '../src/content/m4-draft.json' with { type: 'json' };

const M4 = 'src/components/m4/';
/** Por colección: componentes donde estaba el texto y campos nuevos (los de las ranuras de vídeo se prueban aparte). */
const moved: Record<string, { files: string[]; slugs: string[] }> = {
  page_home: { files: [`${M4}Home.astro`], slugs: ['hero_scroll', 'hero_video_rotulo', 'visor_rec', 'visor_mf', 'visor_preview', 'visor_canal_i', 'visor_canal_d', 'pres_frase_a', 'pres_frase_prod', 'pres_frase_com', 'pres_frase_mkt', 'serv_enlace_prod', 'serv_enlace_com', 'cont_llamar'] },
  page_produccion_rotulos: { files: [`${M4}StreamingLine.astro`], slugs: ['hero_boton', 'ruta_1', 'ruta_2', 'ruta_3', 'ruta_4', 'sec1_etiqueta', 'sec1_titulo_a', 'sec1_titulo_b', 'sec2_etiqueta', 'directos_pie', 'visor_rec', 'sec3_etiqueta', 'sec3_titulo_a', 'sec3_titulo_b', 'paso_1', 'paso_2', 'paso_3', 'edicion_imagen', 'edicion_sonido', 'sec4_etiqueta', 'sec4_titulo_a', 'sec4_titulo_b', 'apl_enlace', 'sec5_etiqueta', 'sec5_titulo_a', 'sec5_titulo_b'] },
  page_comunicacion: { files: [`${M4}CommunicationLine.astro`], slugs: ['hero_boton', 'sec1_etiqueta', 'sec1_titulo_a', 'sec1_titulo_b', 'sec2_etiqueta', 'sec3_etiqueta', 'sec3_titulo_a', 'sec3_titulo_b'] },
  page_contacto: { files: [`${M4}ContactForm.astro`, `${M4}ContactoPage.astro`], slugs: ['form_boton', 'form_servicio_op_1', 'form_servicio_op_2', 'form_servicio_op_3', 'form_privacidad_a', 'form_privacidad_b', 'form_privacidad_turnstile', 'form_privacidad_c', 'form_privacidad_d', 'form_privacidad_enlace', 'form_turnstile_noscript', 'vias_whatsapp_rotulo', 'equipo_titulo', 'visor_rec'] },
  page_blog: { files: ['src/components/blog/BlogLanding.astro'], slugs: ['lead_etiqueta', 'leer_entrada', 'filtro_todas', 'archivo_titulo', 'filtro_vacio_titulo', 'filtro_vacio_texto', 'filtro_vacio_enlace', 'vacio_etiqueta', 'vacio_titulo', 'vacio_texto'] },
  site_blocks: { files: [`${M4}ClientBand.astro`], slugs: ['banda_etiqueta', 'banda_titulo', 'banda_texto'] },
  site_chrome: { files: [`${M4}Footer.astro`, `${M4}Menu.astro`, `${M4}SkipLink.astro`], slugs: ['pie_volver_arriba', 'pie_marca', 'pie_aviso', 'pie_privacidad', 'pie_cookies', 'pie_faq', 'pie_condiciones', 'cab_saltar'] },
};
const markup = (file: string) => readFileSync(file, 'utf8').replace(/^---[\s\S]*?\n---/, '').replace(/<(style|script)\b[\s\S]*?<\/\1>/g, '');
const escape = (text: string) => text.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
type Def = (typeof collections)[number];
/** Texto inicial: el valor propio del campo o, en los que conservan clave heredada (tNNN), el del borrador. */
const initial = (col: Def, f: Def['fields'][number]) => f.default ?? (draft.blocks as Record<string, Record<string, string>>)[f.block ?? col.block]?.[f.key] ?? '';
const seedRow = (slug: string) => ((drafts.content as Record<string, { data: Record<string, unknown> }[]>)[slug] ?? [])[0]?.data ?? {};

test('cada texto movido es un campo del contrato con el texto de siempre como valor inicial y en la semilla', () => {
  for (const [slug, { slugs }] of Object.entries(moved)) {
    const col = collections.find(c => c.slug === slug);
    assert.ok(col, `falta la colección ${slug}`);
    for (const field of slugs) {
      const f = col.fields.find(x => x.slug === field);
      assert.ok(f, `${slug}.${field}: falta en el contrato`);
      const value = initial(col, f);
      assert.ok(value.trim(), `${slug}.${field}: sin valor inicial`);
      assert.equal(seedRow(slug)[field], value, `${slug}.${field}: la semilla no lleva el valor inicial`);
    }
  }
});
test('los componentes leen esos campos y ya no llevan el texto escrito', () => {
  for (const [slug, { files, slugs }] of Object.entries(moved)) {
    const col = collections.find(c => c.slug === slug)!;
    const sources = files.map(file => [file, markup(file)] as const);
    for (const field of slugs) {
      const def = col.fields.find(x => x.slug === field)!, text = initial(col, def);
      assert.ok(files.some(file => new RegExp(`\\b(?:${field}${def.key ? `|${def.key}` : ''})\\b`).test(readFileSync(file, 'utf8'))), `${slug}.${field}: ningún componente lo lee`);
      for (const [file, body] of sources) assert.doesNotMatch(body, new RegExp(`[>}]\\s*${escape(text)}\\s*(?=[<{,.;])`), `${file}: «${text}» sigue escrito en el componente`);
    }
  }
});
test('Base.astro no lleva el enlace «Saltar al contenido» escrito: lo pinta SkipLink con su campo', () => {
  assert.doesNotMatch(readFileSync('src/layouts/Base.astro', 'utf8'), /Saltar al contenido/);
  assert.match(readFileSync(`${M4}SkipLink.astro`, 'utf8'), /cab_saltar/);
});
test('Portfolio: el vídeo de portada es una ranura (escritorio + móvil opcional) con los vídeos actuales por defecto', () => {
  const col = collections.find(c => c.slug === 'page_portfolio')!;
  assert.deepEqual(col.videos!.map(v => [v.slug, v.ref]), [['hero_video', 'coberturas/portfolio-reel-2026'], ['hero_video_movil', 'coberturas/portfolio-reel-2026-mobile']]);
  const source = readFileSync(`${M4}Portfolio.astro`, 'utf8');
  assert.doesNotMatch(source, /portfolio-reel-2026[^"']*\.mp4/);
  assert.match(source, /pageVideo\("page_portfolio", "hero_video", "hero_video_movil"\)/);
});
test('pie y menú: los enlaces del pie dejan de ser texto fijo y siguen sin ser editables los aria y la navegación', () => {
  const footer = fixedKeys.filter(f => f.block === 'Footer').flatMap(f => f.keys);
  for (const key of ['t004', 't005', 't006', 't012', 't013', 't014', 't015', 't016', 't017', 't018']) assert.ok(!footer.includes(key), `Footer.${key} debe ser editable`);
  for (const key of ['t001', 't002', 't003', 't007', 't008', 't009', 't010', 't011']) assert.ok(footer.includes(key), `Footer.${key} sigue fijo (aria, alt y navegación)`);
});
test('las opciones del servicio: se edita la etiqueta; el valor que llega al servidor sigue siendo el de SERVICES', () => {
  assert.deepEqual([...SERVICES], ['Producción audiovisual', 'Comunicación y marketing', 'Otro proyecto']);
  const col = collections.find(c => c.slug === 'page_contacto')!;
  assert.deepEqual([1, 2, 3].map(n => col.fields.find(f => f.slug === `form_servicio_op_${n}`)!.default), [...SERVICES]);
  assert.match(readFileSync(`${M4}ContactForm.astro`, 'utf8'), /<option value=\{service\}>\{serviceLabels\[index\] \?\? service\}<\/option>/);
});
test('el aviso de consentimiento sigue citando el destinatario del hecho aprobado, no un texto', () => {
  const source = readFileSync(`${M4}ContactForm.astro`, 'utf8');
  assert.match(source, /<strong[^>]*>\{recipient\?\.value\}<\/strong>/);
  const col = collections.find(c => c.slug === 'page_contacto')!;
  for (const f of col.fields.filter(x => x.slug.startsWith('form_privacidad_'))) assert.doesNotMatch(f.default ?? '', /@/, `${f.slug}: el correo sale del hecho, no del texto`);
});
test('D1 admite 100 columnas por tabla: 15 de sistema, el título y un campo por texto', () => {
  const SYSTEM = 15;
  for (const col of collections) assert.ok(SYSTEM + 1 + col.fields.length <= 100, `${col.slug}: ${SYSTEM + 1 + col.fields.length} columnas (máximo 100); mueve campos a otra ficha`);
  for (const list of lists) assert.ok(SYSTEM + 1 + list.fields.length <= 100, `${list.slug}: demasiadas columnas`);
});
