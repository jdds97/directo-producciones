// Producción: www→apex es 301 en TODA ruta GET/HEAD, también bajo /blog/* (antes la respondía con 307 el redirect de «ruta del CMS» de
// src/cms/local-gate.ts, que corre antes que src/middleware.ts). Se ejercita el middleware real con la compuerta en producción lanzada:
// un cargador de módulos de prueba sustituye solo lo que solo existe dentro de Astro/Vite (astro:middleware, cloudflare:workers,
// import.meta.env.EMDASH_SITE_URL) y el estado de lanzamiento (config/launch.json), que aquí figura como activado.
import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import { register } from 'node:module';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const APEX = 'https://directoproducciones.com';
const stub = (code: string) => `data:text/javascript,${encodeURIComponent(code)}`;
// Estado de lanzamiento «activado» en un archivo temporal (el cargador de tsx no admite JSON en data:).
const scratch = mkdtempSync(join(tmpdir(), 'www-blog-'));
after(() => rmSync(scratch, { recursive: true, force: true }));
writeFileSync(join(scratch, 'launch.json'), JSON.stringify({ activated: true, closedDeploy: false, checklist: { a: true }, previewChecklist: { storageReady: true } }));
const launched = pathToFileURL(join(scratch, 'launch.json')).href;
register(stub(`
  const mods = {
    'astro:middleware': ${JSON.stringify(stub('export const defineMiddleware = (fn) => fn;'))},
    'cloudflare:workers': ${JSON.stringify(stub("export const env = { APP_ENV: 'production' };"))},
  };
  export async function resolve(specifier, context, next) {
    if (mods[specifier]) return { url: mods[specifier], shortCircuit: true };
    if (/config\\/local-origin(?:\\.ts)?(?:\\?.*)?$/.test(specifier)) return { url: ${JSON.stringify(stub(`export const LOCAL_CMS_ORIGIN = ${JSON.stringify(APEX)};`))}, shortCircuit: true };
    if (/config\\/launch\\.json(?:\\?.*)?$/.test(specifier)) return { url: ${JSON.stringify(launched)}, shortCircuit: true };
    return next(specifier, context);
  }
  `));
process.env.APP_ENV = 'production';
const { onRequest } = (await import('../src/cms/local-gate.ts')) as unknown as { onRequest: (ctx: unknown, next: () => Promise<Response>) => Promise<Response> };

async function get(url: string, method = 'GET') {
  const request = new Request(url, { method });
  let reached = false;
  const response = await onRequest({
    url: new URL(url), request, isPrerendered: false, locals: {},
    redirect: (location: string, status = 302) => new Response(null, { status, headers: { Location: location } }),
  }, async () => { reached = true; return new Response('ok'); });
  return { status: response.status, location: response.headers.get('Location'), reached };
}

test('GET https://www…/blog/x/ → 301 al apex con la misma ruta', async () => {
  const res = await get('https://www.directoproducciones.com/blog/x/');
  assert.deepEqual({ status: res.status, location: res.location }, { status: 301, location: `${APEX}/blog/x/` });
  assert.equal(res.reached, false);
});
test('conserva la query y vale también para HEAD, la portada del blog y el archivo de etiquetas', async () => {
  for (const [method, path] of [['GET', '/blog/x/?utm_source=a&b=1'], ['HEAD', '/blog/'], ['GET', '/blog/etiqueta/streaming/?cursor=abc']] as const) {
    const res = await get(`https://www.directoproducciones.com${path}`, method);
    assert.deepEqual({ status: res.status, location: res.location }, { status: 301, location: `${APEX}${path}` }, `${method} ${path}`);
  }
});
test('PRESERVE: el apex sigue su camino (no redirige) y una escritura desde www sigue sin ser 301', async () => {
  const apex = await get(`${APEX}/blog/x/`);
  assert.deepEqual({ status: apex.status, location: apex.location, reached: apex.reached }, { status: 200, location: null, reached: true });
  const post = await get('https://www.directoproducciones.com/blog/x/', 'POST');
  assert.notEqual(post.status, 301, 'solo GET/HEAD pueden recibir 301 (un POST redirigido con 301 cambiaría de método)');
});
test('sin barra final: GET /servicios → 301 a /servicios/ con la query; los archivos y /_astro, /assets, /api siguen su camino', async () => {
  const res = await get(`${APEX}/servicios?utm_source=a`);
  assert.deepEqual({ status: res.status, location: res.location, reached: res.reached }, { status: 301, location: `${APEX}/servicios/?utm_source=a`, reached: false });
  const www = await get('https://www.directoproducciones.com/blog/x');
  assert.deepEqual({ status: www.status, location: www.location }, { status: 301, location: `${APEX}/blog/x/` }, 'www y barra en un solo salto');
  for (const path of ['/robots.txt', '/sitemap.xml', '/rss.xml', '/_astro/a.css', '/assets/m4/logo-original.jpg', '/api/contacto']) {
    const other = await get(`${APEX}${path}`);
    assert.notEqual(other.status, 301, path);
  }
});
