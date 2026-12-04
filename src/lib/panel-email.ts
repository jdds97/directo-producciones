// Correo del panel de EmDash: inicio de sesión por enlace (magic link), invitaciones y recuperación. EmDash 1.1.0 los entrega por el hook
// exclusivo `email:deliver` (plugin dp-editorial-policy); aquí está la lógica, sin acceso a `cloudflare:workers` para poder probarla con dobles.
// Se envía por el binding `send_email` PANEL_EMAIL de Cloudflare Email Sending (API estructurada de Workers: `env.PANEL_EMAIL.send({...})`),
// SEPARADO del binding CONTACT_EMAIL del formulario, restringido en wrangler.jsonc al remitente de abajo y a los usuarios del panel.
// El enlace y el token son credenciales de acceso: nunca se registran ni viajan en un error; el destinatario solo va enmascarado.

export const PANEL_FROM = { email: 'panel@avisos.directoproducciones.com', name: 'Directo Producciones · Panel' } as const;
// Usuarios del panel que pueden recibir correo. Fuente única: wrangler.jsonc (env.production PANEL_EMAIL.allowed_destination_addresses),
// launch:readiness y guard-content la comparan con esta lista. Añadir un usuario nuevo exige añadirlo aquí y en wrangler.jsonc por pull request.
export const PANEL_RECIPIENTS = [
  'jesusdediossanchez@gmail.com',
  'info@directoproducciones.com',
  'smaya@directoproducciones.com',
  'fvergara@directoproducciones.com',
  'fdedios@directoproducciones.com',
] as const;
export const PANEL_SEND_TIMEOUT_MS = 8000;
const HOOK_TIMEOUT_MS = 10_000; // por encima del envío: el error limpio (E_TIMEOUT) sale antes que el corte genérico de EmDash

export interface PanelEmailBinding {
  send(message: { from: { email: string; name: string }; to: string; cc?: string[]; replyTo?: string; subject: string; text: string; html?: string }): Promise<{ messageId?: string }>;
}
export interface PanelEmailEnv { PANEL_EMAIL?: PanelEmailBinding }
export type PanelEmailConfig =
  | { transport: 'none' }
  | { transport: 'simulate' }
  | { transport: 'cloudflare'; binding: PanelEmailBinding; timeoutMs?: number };
export interface PanelEmailMessage { to: string; cc?: string[]; replyTo?: string; subject: string; text: string; html?: string }
export interface PanelEmailEvent { message: PanelEmailMessage; source: string }
export interface PanelEmailLog { info(...args: unknown[]): void; error(...args: unknown[]): void }
export type PanelMailKind = 'enlace-acceso' | 'invitacion' | 'alta' | 'otro';

/** Error que ve EmDash (lo relanza al llamador y lo registra): solo un código, sin destinatario, enlace, token ni causa encadenada. */
export class PanelEmailError extends Error {
  readonly code: string;
  constructor(code: string) {
    super(`No se pudo enviar el correo del panel (${code}).`);
    this.name = 'PanelEmailError';
    this.code = code;
  }
}

// Local y preview nunca envían (como el formulario): registran tipo y destinatario enmascarado. Producción exige el binding.
export function resolvePanelEmail(env: PanelEmailEnv, appEnv: string): PanelEmailConfig {
  if (appEnv !== 'production') return { transport: 'simulate' };
  return env.PANEL_EMAIL ? { transport: 'cloudflare', binding: env.PANEL_EMAIL } : { transport: 'none' };
}

/** `j***@gmail.com`; lo que no parece una dirección se oculta entero. */
export function maskRecipient(address: string): string {
  const at = address.lastIndexOf('@');
  return at > 0 && at < address.length - 1 && !/\s/.test(address) ? `${address[0]}***${address.slice(at)}` : '***';
}

/** Tipo de correo por la ruta del enlace (el asunto está traducido y no sirve). Solo se lee el camino; nunca se guarda el enlace. */
export function classifyMail(message: PanelEmailMessage): PanelMailKind {
  const text = message.text;
  if (text.includes('/api/auth/magic-link/verify')) return 'enlace-acceso';
  if (text.includes('/admin/invite/accept')) return 'invitacion';
  if (text.includes('/admin/signup')) return 'alta';
  return 'otro';
}

const allowed = new Set<string>(PANEL_RECIPIENTS);
// Solo la dirección sola y exacta (sin nombre, sin lista, sin sufijos); mayúsculas y minúsculas no distinguen.
const listed = (address: unknown) => typeof address === 'string' && allowed.has(address.trim().toLowerCase());

function failureCode(error: unknown): string {
  if (error instanceof TypeError) return 'E_PETICION'; // argumento mal formado: defecto nuestro
  const raw = (error as { code?: unknown } | null)?.code;
  return typeof raw === 'string' && /^E_[A-Z0-9_]+$/.test(raw) ? raw : 'E_DESCONOCIDO';
}

export async function deliverPanelEmail(event: PanelEmailEvent, cfg: PanelEmailConfig, log: PanelEmailLog = console): Promise<void> {
  const { message } = event;
  const kind = classifyMail(message);
  const para = maskRecipient(typeof message.to === 'string' ? message.to : '');
  const fail = (code: string): never => {
    log.error(`[panel-email] envío fallido ${code}`, { tipo: kind, para });
    throw new PanelEmailError(code);
  };
  if (cfg.transport === 'simulate') {
    log.info('[panel-email] simulado (este entorno no envía)', { tipo: kind, para });
    return;
  }
  if (cfg.transport === 'none') return fail('E_SIN_PROVEEDOR');
  // Lista cerrada de usuarios del panel: ni el destinatario ni las copias pueden salirse (el binding también lo impone en Cloudflare).
  if (!listed(message.to) || !(message.cc ?? []).every(listed)) return fail('E_DESTINATARIO_NO_PERMITIDO');
  let timer: ReturnType<typeof setTimeout> | undefined;
  const expired = new Promise<'tiempo'>((resolve) => { timer = setTimeout(() => resolve('tiempo'), cfg.timeoutMs ?? PANEL_SEND_TIMEOUT_MS); });
  try {
    const sent = cfg.binding.send({
      from: { ...PANEL_FROM },
      to: message.to.trim().toLowerCase(),
      ...(message.cc?.length ? { cc: message.cc.map((a) => a.trim().toLowerCase()) } : {}),
      ...(message.replyTo ? { replyTo: message.replyTo } : {}),
      subject: message.subject,
      text: message.text,
      ...(message.html ? { html: message.html } : {}),
    });
    const result = await Promise.race([sent, expired]);
    if (result === 'tiempo') { sent.catch(() => {}); return fail('E_TIMEOUT'); }
    log.info('[panel-email] enviado', { tipo: kind, para, id: typeof result?.messageId === 'string' ? result.messageId : 'sin-id' });
  } catch (error) {
    if (error instanceof PanelEmailError) throw error;
    return fail(failureCode(error));
  } finally {
    clearTimeout(timer);
  }
}

/** Configuración del hook `email:deliver`: exclusivo (un solo proveedor) y con tiempo propio. La capability la declara el plugin. */
export function panelEmailHook(resolve: () => PanelEmailConfig) {
  return {
    exclusive: true as const,
    timeout: HOOK_TIMEOUT_MS,
    errorPolicy: 'abort' as const,
    handler: async (event: PanelEmailEvent) => deliverPanelEmail(event, resolve()),
  };
}
