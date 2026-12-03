// Producción: una ruta de PÁGINA sin barra final (/servicios) responde 301 a su versión canónica con barra (/servicios/), con la query
// intacta y, si además viene de www, en un solo salto. No se aplica a archivos (con extensión) ni a /_emdash, /_astro, /assets, /api.
import test from 'node:test';
import assert from 'node:assert/strict';
import { buildApproved, resolveRedirect, type UrlMapRow } from '../src/lib/redirects';

const APEX = 'https://directoproducciones.com';
const WWW = 'https://www.directoproducciones.com';
const prod = (url: string, rows?: ReturnType<typeof buildApproved>) => resolveRedirect(new URL(url), 'production', rows);

test('ruta de página sin barra → 301 a la versión con barra, conservando la query', () => {
  for (const [from, to] of [
    ['/servicios', '/servicios/'], ['/servicios?utm_source=a&b=1', '/servicios/?utm_source=a&b=1'],
    ['/quienes-somos', '/quienes-somos/'], ['/blog', '/blog/'], ['/blog/mi-entrada', '/blog/mi-entrada/'],
    ['/blog/etiqueta/streaming?cursor=abc', '/blog/etiqueta/streaming/?cursor=abc'],
  ]) assert.deepEqual(prod(`${APEX}${from}`), { status: 301, location: `${APEX}${to}` }, from);
});
test('desde www: un solo salto al apex con barra', () => {
  assert.deepEqual(prod(`${WWW}/servicios?x=1`), { status: 301, location: `${APEX}/servicios/?x=1` });
});
test('no se aplica a archivos, a rutas ya con barra ni a /_emdash, /_astro, /assets, /api', () => {
  for (const path of ['/', '/servicios/', '/blog/', '/robots.txt', '/sitemap.xml', '/rss.xml', '/llms.txt', '/favicon.ico', '/og/home.jpg', '/page-transition.js',
    '/_emdash', '/_emdash/admin', '/_emdash/api/media/file/abc', '/_astro/index.abc.css', '/assets/m4/logo-original.jpg', '/assets', '/api', '/api/contacto', '/cdn-cgi/trace']) {
    assert.equal(prod(`${APEX}${path}`), null, path);
  }
});
test('solo en producción: local y preview no redirigen', () => {
  for (const env of ['local', 'preview'] as const) assert.equal(resolveRedirect(new URL('https://x.test/servicios'), env), null, env);
});
test('PRESERVE: una fila aprobada sigue yendo directa a su destino (un salto) y un 410 sigue siendo 410, con o sin barra', () => {
  const rows = buildApproved([
    { path: '/inicio/', accion: 'redirigir', destino: '/', codigo: 301, aprobado_por: 'x', aprobado_el: '2026-12-01' },
    { path: '/carrito/', accion: 'retirar', codigo: 410, aprobado_por: 'x', aprobado_el: '2026-12-01' },
  ] as Partial<UrlMapRow>[]);
  for (const path of ['/inicio', '/inicio/']) assert.deepEqual(prod(`${APEX}${path}`, rows), { status: 301, location: `${APEX}/` }, path);
  for (const path of ['/carrito', '/carrito/']) assert.deepEqual(prod(`${APEX}${path}`, rows), { status: 410 }, path);
});
