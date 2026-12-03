import { defineMiddleware } from 'astro:middleware';
import { APP_ENV } from './config/flags';
import { permanentRedirect, resolveRedirect, robotsHeader } from './lib/redirects';
// EmDash permite crear/actualizar status=published sin pasar por beforePublish.
// Obligar a guardar borrador y usar la acción publish que sí aplica revisión.
export const onRequest = defineMiddleware(async ({ url, request }, next) => {
  // Host (www→apex, D-07), barra final y mapa de URLs antiguas: un único mecanismo (resolveRedirect), solo en producción. Los 301 los emite ya
  // src/cms/local-gate.ts (corre antes); aquí quedan como red de seguridad y para el 410.
  const moved = ['GET', 'HEAD'].includes(request.method) ? resolveRedirect(url, APP_ENV) : null;
  if (moved?.status === 301) return permanentRedirect(moved.location);
  if (moved?.status === 410) {
    // Plantilla de error (pages/410.astro: estado 410, noindex, enlaces a Inicio, Blog y Contacto).
    const gone = await next('/410/');
    if (gone.status === 410) gone.headers.set('Cache-Control', 'public, max-age=3600');
    return gone;
  }
  if (!['GET', 'HEAD', 'DELETE'].includes(request.method) &&
      /^\/_emdash\/api\/content\//.test(url.pathname) && !/\/(publish|unpublish|trash|restore|lock)(\/|$)/.test(url.pathname)) {
    let body: Record<string, unknown>;
    try { body = await request.clone().json(); } catch { return next(); }
    if (body.status && body.status !== 'draft') {
      return new Response('Guardar borrador y solicitar publicación con revisión individual.', {
        status: 403, headers: { 'Content-Type': 'text/plain', 'Cache-Control': 'private, no-store' },
      });
    }
  }
  const response = await next();
  const robots = robotsHeader(APP_ENV, url.pathname);
  if (robots && !response.headers.has('X-Robots-Tag')) response.headers.set('X-Robots-Tag', robots);
  return response;
});
