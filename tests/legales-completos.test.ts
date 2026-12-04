import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import drafts from '../seed/content-drafts.json' with { type: 'json' };
import { approvedFact } from '../src/lib/facts.ts';

const main = (col: string) => (drafts as unknown as { content: Record<string, { slug: string; data: Record<string, string> }[]> }).content[col].find(e => e.slug === 'main')!.data;
const legalText = (col: string) => Object.entries(main(col)).filter(([k]) => k.startsWith('bloque_')).map(([, v]) => v).join('\n');
const resolve = (text: string) => text.replace(/\{\{fact:([\w.]+)\}\}/g, (_, id) => approvedFact(id)?.value ?? `«${id} sin aprobar»`);

test('entity.mercantile_registry: hecho aprobado con los datos del BORME', () => {
  const f = approvedFact('entity.mercantile_registry');
  assert.ok(f, 'el hecho debe estar aprobado');
  assert.match(f.value, /Registro Mercantil de Sevilla/);
  for (const part of ['tomo 6279', 'folio 144', 'hoja SE-111584', 'inscripción 1ª']) assert.ok(f.value.includes(part), part);
  assert.equal(f.approved_by, 'Jesús De Dios Sánchez'); assert.equal(f.approved_at, '2026-12-04');
  assert.ok(f.evidence?.includes('https://www.boe.es/borme/dias/2016/11/23/pdfs/BORME-A-2016-223-41.pdf'));
  assert.ok(f.evidence?.includes('petición del propietario (L49)'));
});

test('aviso legal: datos registrales junto a razón social, NIF y domicilio, vía hecho', () => {
  const raw = legalText('legal_aviso');
  assert.ok(raw.includes('{{fact:entity.mercantile_registry}}'), 'usa el token, no el dato tecleado');
  assert.ok(!raw.includes('6279'));
  const text = resolve(raw);
  assert.match(text, /Nueva Información Local S\.L\., con NIF B90293168 y domicilio social en C\/ Malva Nº 2 F, 41089 Dos Hermanas, Sevilla\. Inscrita en el Registro Mercantil de Sevilla, tomo 6279, folio 144, hoja SE-111584, inscripción 1ª\./);
});

test('privacidad: DPO, plazo de conservación y transferencias fuera del EEE', () => {
  const text = resolve(legalText('legal_privacidad'));
  assert.ok(text.includes('No hemos designado un delegado de protección de datos porque no estamos obligados a ello.'));
  assert.ok(text.includes('el tiempo necesario para responder y, como máximo, 12 meses desde la última comunicación, salvo obligación legal de conservarlas más tiempo'));
  assert.ok(text.includes('Algunos proveedores (Cloudflare, Zoho) pueden tratar datos fuera del Espacio Económico Europeo; en ese caso lo hacen con las garantías del RGPD, como las cláusulas contractuales tipo de la Comisión Europea o el Marco de Privacidad de Datos UE-EE. UU.'));
  assert.ok(!text.includes('con las garantías adecuadas que prevé el RGPD'), 'la fórmula genérica anterior se sustituye');
  assert.ok(!text.includes('durante los plazos legales en los que puedan derivarse responsabilidades'));
});

test('formulario: primera capa con responsable, finalidad y derechos', () => {
  const src = readFileSync('src/components/m4/ContactForm.astro', 'utf8');
  assert.ok(src.includes('approvedFact("entity.legal_name")'), 'el responsable sale del hecho aprobado');
  assert.ok(src.includes("Responsable:</strong> {controller.value} <strong>Finalidad") && src.includes("Finalidad:</strong> atender tu consulta. Derechos"));
  assert.ok(src.includes('Derechos y más información en la <a href="/privacidad/">{copy.form_privacidad_enlace}</a>.') && /política de privacidad/.test(readFileSync('seed/content-drafts.json', 'utf8')));
});

test('PRESERVE: el aviso del formulario sigue nombrando al destinatario y enlazando a la política', () => {
  const src = readFileSync('src/components/m4/ContactForm.astro', 'utf8');
  assert.ok(src.includes('{copy.form_privacidad_a} <strong>{recipient?.value}</strong>'));
  assert.ok(src.includes('<a href="/privacidad/">{copy.form_privacidad_enlace}</a>'));
});
