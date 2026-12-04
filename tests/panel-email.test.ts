// Correo del panel de EmDash (inicio de sesión por enlace, invitaciones, recuperación): hook `email:deliver` del plugin dp-editorial-policy,
// que envía por el binding `send_email` PANEL_EMAIL (separado de CONTACT_EMAIL del formulario). Todo sintético: ningún binding real.
// El enlace y el token son secretos de acceso: ni los registros ni los errores pueden contenerlos, y el destinatario solo va enmascarado.
import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import { cpSync, mkdtempSync, readdirSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
import { experimental_readRawConfig } from 'wrangler';
import { createHookPipeline, definePlugin } from 'emdash';
import {
  PANEL_FROM, PANEL_RECIPIENTS, PanelEmailError, classifyMail, deliverPanelEmail, maskRecipient, panelEmailHook, resolvePanelEmail,
  type PanelEmailBinding, type PanelEmailConfig, type PanelEmailEvent,
} from '../src/lib/panel-email.ts';

const TOKEN = 'tok_SECRETO_9f8e7d6c5b4a';
const LINK = `https://directoproducciones.com/_emdash/api/auth/magic-link/verify?token=${TOKEN}`;
const event = (to = 'info@directoproducciones.com', over: Partial<PanelEmailEvent['message']> = {}): PanelEmailEvent => ({
  source: 'system',
  message: { to, subject: 'Sign in to Directo', text: `Click this link to sign in:\n${LINK}\nThis link expires in 15 minutes.`, html: `<a href="${LINK}">Sign in</a>`, ...over },
});
type Sent = Parameters<PanelEmailBinding['send']>[0];
function fake(behaviour: 'ok' | 'lento' | Error = 'ok') {
  const calls: Sent[] = [];
  const binding: PanelEmailBinding = {
    async send(message) {
      calls.push(message);
      if (behaviour === 'ok') return { messageId: '<panel-1@avisos.directoproducciones.com>' };
      if (behaviour === 'lento') return new Promise(() => {});
      throw behaviour;
    },
  };
  return { binding, calls };
}
function logger() {
  const lines: string[] = [];
  const push = (...args: unknown[]) => lines.push(args.map((a) => (typeof a === 'string' ? a : JSON.stringify(a))).join(' '));
  return { lines, log: { info: push, error: push } };
}
const real = (binding: PanelEmailBinding, timeoutMs?: number): PanelEmailConfig => ({ transport: 'cloudflare', binding, ...(timeoutMs ? { timeoutMs } : {}) });
const rejects = async (promise: Promise<unknown>, code: string) => {
  const error = await promise.then(() => assert.fail('debía rechazar'), (e) => e);
  assert.ok(error instanceof PanelEmailError, String(error));
  assert.equal(error.code, code);
  return error as PanelEmailError;
};

test('el hook envía con el binding PANEL_EMAIL y el remitente «Directo Producciones · Panel»', async () => {
  const { binding, calls } = fake();
  const { lines, log } = logger();
  await deliverPanelEmail(event(), real(binding), log);
  assert.equal(calls.length, 1);
  assert.deepEqual(PANEL_FROM, { email: 'panel@avisos.directoproducciones.com', name: 'Directo Producciones · Panel' });
  assert.deepEqual(calls[0].from, PANEL_FROM);
  assert.equal(calls[0].to, 'info@directoproducciones.com');
  assert.equal(calls[0].subject, 'Sign in to Directo');
  assert.match(calls[0].text, /sign in/);
  assert.match(String(calls[0].html), /<a href=/);
  assert.equal(lines.length, 1);
  assert.match(lines[0], /enlace-acceso/);
  assert.match(lines[0], /i\*\*\*@directoproducciones\.com/);
});

test('los cinco usuarios del panel reciben correo (sin distinguir mayúsculas)', async () => {
  assert.deepEqual([...PANEL_RECIPIENTS], ['jesusdediossanchez@gmail.com', 'info@directoproducciones.com', 'smaya@directoproducciones.com', 'fvergara@directoproducciones.com', 'fdedios@directoproducciones.com']);
  for (const to of [...PANEL_RECIPIENTS, 'INFO@DirectoProducciones.com']) {
    const { binding, calls } = fake();
    await deliverPanelEmail(event(to), real(binding), logger().log);
    assert.equal(calls.length, 1, to);
    assert.equal(calls[0].to, to.toLowerCase());
  }
});

test('un destinatario fuera de la lista se rechaza sin llamar al binding, y el error no revela dirección ni enlace', async () => {
  for (const to of ['intruso@example.test', 'info@directoproducciones.com.evil.test', 'Info <info@directoproducciones.com>', 'info@directoproducciones.com, intruso@example.test', '']) {
    const { binding, calls } = fake();
    const { lines, log } = logger();
    const error = await rejects(deliverPanelEmail(event(to), real(binding), log), 'E_DESTINATARIO_NO_PERMITIDO');
    assert.equal(calls.length, 0, to);
    for (const text of [error.message, ...lines]) {
      assert.ok(!text.includes(TOKEN) && !text.includes('magic-link') && !text.includes('intruso@example.test'), text);
    }
  }
  // cc también está limitado a la lista (un correo del panel no puede copiarse a nadie más)
  const { binding, calls } = fake();
  await rejects(deliverPanelEmail(event('info@directoproducciones.com', { cc: ['intruso@example.test'] }), real(binding), logger().log), 'E_DESTINATARIO_NO_PERMITIDO');
  assert.equal(calls.length, 0);
});

test('preview y local no envían: el binding ni se toca y solo se registra tipo y destinatario enmascarado', async () => {
  const { binding, calls } = fake();
  assert.equal(resolvePanelEmail({ PANEL_EMAIL: binding }, 'preview').transport, 'simulate');
  assert.equal(resolvePanelEmail({ PANEL_EMAIL: binding }, 'local').transport, 'simulate');
  assert.equal(resolvePanelEmail({}, 'local').transport, 'simulate');
  for (const appEnv of ['preview', 'local'] as const) {
    const { lines, log } = logger();
    await deliverPanelEmail(event(), resolvePanelEmail({ PANEL_EMAIL: binding }, appEnv), log);
    assert.equal(calls.length, 0);
    assert.equal(lines.length, 1);
    assert.match(lines[0], /simulad/);
    assert.match(lines[0], /enlace-acceso/);
    assert.ok(!lines[0].includes(TOKEN) && !lines[0].includes('http') && !lines[0].includes('info@directoproducciones.com'), lines[0]);
  }
});

test('producción usa el binding; sin binding no hay proveedor y el hook falla con un error genérico', async () => {
  const { binding } = fake();
  assert.equal(resolvePanelEmail({ PANEL_EMAIL: binding }, 'production').transport, 'cloudflare');
  const none = resolvePanelEmail({}, 'production');
  assert.equal(none.transport, 'none');
  const error = await rejects(deliverPanelEmail(event(), none, logger().log), 'E_SIN_PROVEEDOR');
  assert.ok(!error.message.includes(TOKEN));
});

test('si el envío falla, el hook lanza un Error con código y sin enlace, token ni destinatario (ni en el error ni en los registros)', async () => {
  const cases: [Error | 'lento', string][] = [
    [Object.assign(new Error(`rechazado ${LINK} para info@directoproducciones.com`), { code: 'E_DELIVERY_FAILED' }), 'E_DELIVERY_FAILED'],
    [Object.assign(new Error(`cuerpo ${LINK}`), { code: 'E_RATE_LIMIT_EXCEEDED' }), 'E_RATE_LIMIT_EXCEEDED'],
    [new Error(`fallo sin código con ${LINK}`), 'E_DESCONOCIDO'],
    [Object.assign(new Error(`código raro ${LINK}`), { code: `${LINK}` }), 'E_DESCONOCIDO'],
    [new TypeError(`mal formado ${LINK}`), 'E_PETICION'],
    ['lento', 'E_TIMEOUT'],
  ];
  for (const [behaviour, code] of cases) {
    const { binding } = fake(behaviour);
    const { lines, log } = logger();
    const error = await rejects(deliverPanelEmail(event(), real(binding, 20), log), code);
    assert.ok(error instanceof Error);
    assert.equal(error.cause, undefined, 'sin causa encadenada (podría llevar el cuerpo)');
    assert.match(error.message, new RegExp(code));
    assert.ok(lines.length >= 1 && lines.some((l) => l.includes(code)), code);
    for (const text of [error.message, error.stack ?? '', ...lines]) {
      assert.ok(!text.includes(TOKEN) && !text.includes('magic-link') && !text.includes('http'), `${code}: ${text}`);
      assert.ok(!text.includes('info@directoproducciones.com'), `${code}: ${text}`);
    }
    assert.ok(lines.some((l) => /enlace-acceso/.test(l) && /i\*\*\*@directoproducciones\.com/.test(l)), lines.join('\n'));
  }
});

test('el enlace no aparece en los registros de un envío correcto', async () => {
  const { binding } = fake();
  const { lines, log } = logger();
  await deliverPanelEmail(event(), real(binding), log);
  assert.ok(lines.length > 0);
  for (const l of lines) assert.ok(!l.includes(TOKEN) && !l.includes('http') && !l.includes('token') && !l.includes('Sign in'), l);
});

test('tipo de correo según el enlace (no según el idioma del asunto) y destinatario enmascarado', () => {
  const kind = (path: string) => classifyMail({ to: 'info@directoproducciones.com', subject: 'x', text: `https://directoproducciones.com${path}?token=abc` });
  assert.equal(kind('/_emdash/api/auth/magic-link/verify'), 'enlace-acceso');
  assert.equal(kind('/_emdash/admin/invite/accept'), 'invitacion');
  assert.equal(kind('/_emdash/admin/signup'), 'alta');
  assert.equal(kind('/otra-cosa'), 'otro');
  assert.equal(maskRecipient('jesusdediossanchez@gmail.com'), 'j***@gmail.com');
  assert.equal(maskRecipient('no-es-una-direccion'), '***');
});

test('el hook es exclusivo y lleva un tiempo límite propio', () => {
  const hook = panelEmailHook(() => ({ transport: 'simulate' }));
  assert.equal(hook.exclusive, true);
  assert.ok(hook.timeout >= 8000);
  assert.equal(typeof hook.handler, 'function');
});

// Con el HookPipeline real de EmDash 1.1.0 (el mismo que usa el runtime): el plugin se registra como proveedor del hook exclusivo
// `email:deliver` solo con la capability `hooks.email-transport:register`, y el error del hook llega al llamador como lo espera EmDash.
test('EmDash registra el hook email:deliver como proveedor exclusivo (con la capability de transporte) y propaga el error del hook', async () => {
  const plugin = (capabilities: string[], resolve: () => PanelEmailConfig) => definePlugin({
    id: 'dp-editorial-policy', version: '0.4.0', capabilities: capabilities as never,
    hooks: { 'email:deliver': panelEmailHook(resolve) },
  });
  const pipeline = (p: ReturnType<typeof plugin>) => createHookPipeline([p] as never, { db: {} } as never) as unknown as {
    getExclusiveHookProviders(name: string): { pluginId: string }[]; setExclusiveSelection(name: string, id: string): void;
    invokeExclusiveHook(name: string, event: PanelEmailEvent): Promise<{ error?: Error } | null>;
  };
  const { binding, calls } = fake();
  const withCapability = pipeline(plugin(['hooks.email-transport:register'], () => real(binding)));
  assert.deepEqual(withCapability.getExclusiveHookProviders('email:deliver'), [{ pluginId: 'dp-editorial-policy' }]);
  withCapability.setExclusiveSelection('email:deliver', 'dp-editorial-policy');
  const sent = await withCapability.invokeExclusiveHook('email:deliver', event());
  assert.equal(sent?.error, undefined);
  assert.equal(calls.length, 1);
  const refused = await withCapability.invokeExclusiveHook('email:deliver', event('intruso@example.test'));
  assert.ok(refused?.error instanceof PanelEmailError);
  assert.equal(calls.length, 1);
  assert.deepEqual(pipeline(plugin(['hooks.email-events:register'], () => real(binding))).getExclusiveHookProviders('email:deliver'), [], 'sin la capability EmDash descarta el hook');
});

test('dp-editorial-policy declara la capability de transporte y registra email:deliver con la lógica de panel-email (y beforeSend sigue cancelando correos de plugins)', () => {
  const source = readFileSync('src/cms/editorial-plugin.ts', 'utf8');
  assert.match(source, /capabilities: \[[^\]]*'hooks\.email-transport:register'/);
  assert.match(source, /'email:deliver': panelEmailHook\(\(\) => resolvePanelEmail\(env as unknown as PanelEmailEnv, APP_ENV\)\)/);
  assert.match(source, /'email:beforeSend': \{ errorPolicy: 'abort', handler: async \(\) => false \}/);
});

// ── wrangler.jsonc ─────────────────────────────────────────────────────────────────────────────────────────────
const raw = () => experimental_readRawConfig({ config: 'wrangler.jsonc' }).rawConfig as { send_email?: any[]; env?: Record<string, { send_email?: any[] }> };

test('wrangler.jsonc: PANEL_EMAIL solo en producción, con el remitente y los cinco destinatarios exactos; CONTACT_EMAIL intacto', () => {
  const production = raw().env!.production.send_email!;
  assert.deepEqual(production.map((b) => b.name).sort(), ['CONTACT_EMAIL', 'PANEL_EMAIL']);
  const panel = production.find((b) => b.name === 'PANEL_EMAIL');
  assert.deepEqual(panel.allowed_sender_addresses, ['panel@avisos.directoproducciones.com']);
  assert.deepEqual([...panel.allowed_destination_addresses].sort(), [...PANEL_RECIPIENTS].sort());
  assert.equal(panel.remote, undefined);
  assert.equal(panel.destination_address, undefined);
  const contact = production.find((b) => b.name === 'CONTACT_EMAIL');
  assert.deepEqual(contact, { name: 'CONTACT_EMAIL', allowed_sender_addresses: ['formulario@avisos.directoproducciones.com'], allowed_destination_addresses: ['info@directoproducciones.com'] });
  assert.deepEqual(raw().send_email!.map((b) => b.name), ['CONTACT_EMAIL'], 'el nivel superior (local) conserva solo el del formulario');
  assert.equal(raw().env!.preview.send_email, undefined, 'preview no declara bindings de correo');
});

// ── launch:readiness y guard-content con el binding ────────────────────────────────────────────────────────────
const repo = resolve('.');
const scratch = mkdtempSync(join(tmpdir(), 'panel-email-'));
after(() => rmSync(scratch, { recursive: true, force: true }));
let n = 0;
function tree(mutate: (cfg: any) => void) {
  const dir = join(scratch, `t${++n}`);
  cpSync(join(repo, 'config'), join(dir, 'config'), { recursive: true });
  for (const entry of readdirSync(repo)) if (!['.git', 'config', 'dist', '.wrangler', 'wrangler.jsonc'].includes(entry)) symlinkSync(join(repo, entry), join(dir, entry));
  const cfg = JSON.parse(JSON.stringify(experimental_readRawConfig({ config: 'wrangler.jsonc' }).rawConfig));
  mutate(cfg);
  writeFileSync(join(dir, 'wrangler.jsonc'), JSON.stringify(cfg));
  return dir;
}
const readiness = (mutate: (cfg: any) => void) => {
  const run = spawnSync(join(repo, 'node_modules/.bin/tsx'), [join(repo, 'scripts/launch-readiness.ts')], { cwd: tree(mutate), encoding: 'utf8', env: { ...process.env, APP_ENV: 'local' } });
  return { status: run.status, out: `${run.stdout}\n${run.stderr}`, panel: `${run.stdout}\n${run.stderr}`.split('\n').filter((l) => l.includes('PANEL_EMAIL')) };
};
const guard = (mutate: (cfg: any) => void) => {
  const run = spawnSync(join(repo, 'node_modules/.bin/tsx'), [join(repo, 'scripts/guard-content.ts')], { cwd: tree(mutate), encoding: 'utf8', env: { ...process.env, APP_ENV: 'local', GUARD_BASE_REF: '' } });
  return { status: run.status, lines: `${run.stdout}\n${run.stderr}`.split('\n').filter((l) => l.includes('send_email')) };
};
const panelOf = (cfg: any) => cfg.env.production.send_email.find((b: any) => b.name === 'PANEL_EMAIL');

test('launch:readiness acepta PANEL_EMAIL correcto en producción y no lo trata como binding ajeno', () => {
  const ok = readiness(() => {});
  assert.deepEqual(ok.panel, []);
  assert.doesNotMatch(ok.out, /el único binding send_email/);
});
test('launch:readiness bloquea PANEL_EMAIL con remote, otro remitente, destinatarios de más o de menos, o ausente en producción', () => {
  const cases: [string, (cfg: any) => void, RegExp][] = [
    ['remote', (c) => { panelOf(c).remote = true; }, /PANEL_EMAIL.*remote/],
    ['remitente', (c) => { panelOf(c).allowed_sender_addresses = ['otro@avisos.directoproducciones.com']; }, /PANEL_EMAIL.*remitente/],
    ['destinatario de más', (c) => { panelOf(c).allowed_destination_addresses.push('intruso@example.test'); }, /PANEL_EMAIL.*destinatarios/],
    ['destinatario de menos', (c) => { panelOf(c).allowed_destination_addresses.pop(); }, /PANEL_EMAIL.*destinatarios/],
    ['un solo destination_address', (c) => { delete panelOf(c).allowed_destination_addresses; panelOf(c).destination_address = 'info@directoproducciones.com'; }, /PANEL_EMAIL.*destinatarios/],
    ['ausente', (c) => { c.env.production.send_email = c.env.production.send_email.filter((b: any) => b.name !== 'PANEL_EMAIL'); }, /falta el binding send_email PANEL_EMAIL/],
    ['binding ajeno', (c) => { c.env.production.send_email.push({ name: 'OTRO_EMAIL' }); }, /solo pueden ser CONTACT_EMAIL y PANEL_EMAIL/],
  ];
  for (const [name, mutate, expected] of cases) {
    const run = readiness(mutate);
    assert.equal(run.status, 1, name);
    assert.match(run.out, expected, name);
  }
});
test('launch:readiness mantiene el check de CONTACT_EMAIL: otro destinatario sigue bloqueando', () => {
  const run = readiness((c) => { c.env.production.send_email.find((b: any) => b.name === 'CONTACT_EMAIL').allowed_destination_addresses = ['otro@directoproducciones.com']; });
  assert.equal(run.status, 1);
  assert.match(run.out, /CONTACT_EMAIL debe enviar solo al destinatario aprobado/);
});
test('guard-content acepta PANEL_EMAIL correcto y rechaza remote, remitente, destinatarios o nombres ajenos', () => {
  assert.deepEqual(guard(() => {}).lines, []);
  const cases: [string, (cfg: any) => void][] = [
    ['remitente', (c) => { panelOf(c).allowed_sender_addresses = ['otro@avisos.directoproducciones.com']; }],
    ['destinatario de más', (c) => { panelOf(c).allowed_destination_addresses.push('intruso@example.test'); }],
    ['destinatario de menos', (c) => { panelOf(c).allowed_destination_addresses.pop(); }],
    ['binding ajeno', (c) => { c.env.production.send_email.push({ name: 'OTRO_EMAIL', allowed_sender_addresses: ['x@avisos.directoproducciones.com'], allowed_destination_addresses: ['info@directoproducciones.com'] }); }],
    ['preview con PANEL_EMAIL sin restringir', (c) => { c.env.preview.send_email = [{ name: 'PANEL_EMAIL' }]; }],
  ];
  for (const [name, mutate] of cases) {
    const run = guard(mutate);
    assert.equal(run.status, 1, name);
    assert.ok(run.lines.length > 0, name);
  }
  const contact = guard((c) => { c.env.production.send_email.find((b: any) => b.name === 'CONTACT_EMAIL').allowed_destination_addresses = ['otro@directoproducciones.com']; });
  assert.equal(contact.status, 1);
  assert.ok(contact.lines.some((l) => /CONTACT_EMAIL/.test(l)));
});
