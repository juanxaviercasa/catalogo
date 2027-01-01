interface KVNamespace {
  get(key: string): Promise<string | null>;
  put(key: string, value: string): Promise<void>;
}

interface Env {
  AUTH_KV?: KVNamespace;
}

interface OwnerRecord {
  email: string;
  saltHex: string;
  hashHex: string;
  sessionSecretHex: string;
  createdAt: string;
}

const COOKIE_NAME = 'jx_owner_session';
const SESSION_MAX_AGE = 60 * 60 * 24 * 30; // 30 días

function bytesToHex(bytes: Uint8Array): string {
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function hexToBytes(hex: string): Uint8Array {
  const bytes = new Uint8Array(hex.length / 2);
  for (let i = 0; i < hex.length; i += 2) {
    bytes[i / 2] = parseInt(hex.slice(i, i + 2), 16);
  }
  return bytes;
}

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

async function hashPassword(password: string, saltHex: string): Promise<string> {
  const enc = new TextEncoder();
  const keyMaterial = await crypto.subtle.importKey(
    'raw',
    enc.encode(password),
    'PBKDF2',
    false,
    ['deriveBits'],
  );
  const bits = await crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      salt: hexToBytes(saltHex),
      iterations: 100_000,
      hash: 'SHA-256',
    },
    keyMaterial,
    256,
  );
  return bytesToHex(new Uint8Array(bits));
}

async function signPayload(payload: string, secretHex: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    hexToBytes(secretHex),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  );
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode(payload));
  return bytesToHex(new Uint8Array(sig));
}

async function createSessionToken(email: string, secretHex: string): Promise<string> {
  const exp = Math.floor(Date.now() / 1000) + SESSION_MAX_AGE;
  const payload = btoa(`${email}|${exp}`);
  const sig = await signPayload(payload, secretHex);
  return `${payload}.${sig}`;
}

async function verifySessionToken(
  token: string | undefined,
  owner: OwnerRecord,
): Promise<boolean> {
  if (!token) return false;
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  const expectedSig = await signPayload(payload, owner.sessionSecretHex);
  if (!timingSafeEqual(sig, expectedSig)) return false;

  try {
    const decoded = atob(payload);
    const [email, expStr] = decoded.split('|');
    const exp = Number(expStr);
    if (!email || !Number.isFinite(exp)) return false;
    if (email.toLowerCase() !== owner.email.toLowerCase()) return false;
    return Math.floor(Date.now() / 1000) < exp;
  } catch {
    return false;
  }
}

function getCookie(cookieHeader: string | null, name: string): string | undefined {
  if (!cookieHeader) return undefined;
  for (const part of cookieHeader.split(';')) {
    const [k, ...rest] = part.trim().split('=');
    if (k === name) return rest.join('=');
  }
  return undefined;
}

function buildCookieHeader(value: string, maxAge: number, isHttps: boolean): string {
  const parts = [
    `${COOKIE_NAME}=${value}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    `Max-Age=${maxAge}`,
  ];
  if (isHttps) parts.push('Secure');
  return parts.join('; ');
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderAuthPage(mode: 'setup' | 'login' | 'misconfigured', error?: string): Response {
  const isSetup = mode === 'setup';
  const title = isSetup
    ? 'Crear Acceso Único de Propietario'
    : mode === 'login'
      ? 'Acceso Privado · Cabello Salirrosas'
      : 'Configuración Pendiente';

  const body =
    mode === 'misconfigured'
      ? `
        <div class="badge warn">Seguridad Activa · Modo Cerrado</div>
        <h1>Falta vincular el almacenamiento de acceso</h1>
        <p class="sub">Por seguridad, el panel privado permanece bloqueado hasta vincular el KV <code>AUTH_KV</code> en Cloudflare Pages.</p>
      `
      : `
        <div class="badge ${isSetup ? 'setup' : 'lock'}">
          ${isSetup ? 'Configuración de 1 Sola Vez · Usuario Único' : 'Panel Interno Protegido · Solo Propietario'}
        </div>
        <h1>${isSetup ? 'Registra tu cuenta única' : 'Iniciar sesión'}</h1>
        <p class="sub">
          ${
            isSetup
              ? 'Crea tu correo y contraseña exclusivos para <strong>cabellosalirrosas.com</strong>. En cuanto los guardes, el registro se bloqueará permanentemente y nadie más podrá crear una cuenta.'
              : 'Ingresa tu correo y contraseña exclusivos para acceder al Plan Maestro Enero 2027 y tus 79 playbooks.'
          }
        </p>
        ${error ? `<div class="error">${escapeHtml(error)}</div>` : ''}
        <form method="POST" action="${isSetup ? '/_auth/setup' : '/_auth/login'}" autocomplete="on">
          <label>
            <span>Correo electrónico</span>
            <input type="email" name="email" required placeholder="tu@correo.com" autocomplete="email" autofocus />
          </label>
          <label>
            <span>Contraseña ${isSetup ? '(mínimo 8 caracteres)' : ''}</span>
            <input type="password" name="password" required minlength="${isSetup ? 8 : 1}" placeholder="••••••••••••" autocomplete="${isSetup ? 'new-password' : 'current-password'}" />
          </label>
          ${
            isSetup
              ? `<label>
                  <span>Confirmar contraseña</span>
                  <input type="password" name="confirm" required minlength="8" placeholder="Repite tu contraseña" autocomplete="new-password" />
                </label>`
              : ''
          }
          <button type="submit">${isSetup ? 'Guardar cuenta única y entrar' : 'Entrar al panel privado'}</button>
        </form>
        <p class="foot">Protección server-side en el borde de Cloudflare · Sesión segura HttpOnly</p>
      `;

  const html = `<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="robots" content="noindex, nofollow" />
  <title>${title}</title>
  <style>
    * { box-sizing: border-box; }
    body {
      margin: 0;
      min-height: 100vh;
      display: grid;
      place-items: center;
      padding: 20px;
      font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      background: linear-gradient(135deg, #fffbeb 0%, #f4f4f5 50%, #ecfdf5 100%);
      color: #18181b;
    }
    .card {
      width: 100%;
      max-width: 420px;
      background: #ffffff;
      border: 1px solid #e4e4e7;
      border-radius: 20px;
      padding: 28px;
      box-shadow: 0 20px 50px -20px rgba(0,0,0,0.12);
    }
    .badge {
      display: inline-block;
      font-size: 11px;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      padding: 5px 10px;
      border-radius: 999px;
      margin-bottom: 12px;
    }
    .badge.setup { background: #fef3c7; color: #92400e; border: 1px solid #fcd34d; }
    .badge.lock { background: #18181b; color: #ffffff; }
    .badge.warn { background: #ffe4e6; color: #9f1239; border: 1px solid #fda4af; }
    h1 { margin: 0 0 8px; font-size: 22px; font-weight: 800; letter-spacing: -0.02em; }
    .sub { margin: 0 0 20px; font-size: 13px; line-height: 1.5; color: #52525b; }
    .error {
      margin-bottom: 16px;
      padding: 10px 12px;
      border-radius: 12px;
      background: #fff1f2;
      border: 1px solid #fecdd3;
      color: #be123c;
      font-size: 13px;
      font-weight: 600;
    }
    form { display: flex; flex-direction: column; gap: 14px; }
    label { display: flex; flex-direction: column; gap: 6px; font-size: 12px; font-weight: 700; color: #3f3f46; }
    input {
      width: 100%;
      padding: 11px 13px;
      font-size: 14px;
      border-radius: 12px;
      border: 1px solid #d4d4d8;
      background: #fafafa;
      color: #18181b;
      outline: none;
    }
    input:focus { border-color: #f59e0b; background: #fff; box-shadow: 0 0 0 3px rgba(245, 158, 11, 0.2); }
    button {
      margin-top: 4px;
      width: 100%;
      padding: 12px 16px;
      border: 0;
      border-radius: 12px;
      background: #18181b;
      color: #ffffff;
      font-size: 14px;
      font-weight: 800;
      cursor: pointer;
    }
    button:hover { background: #27272a; }
    .foot { margin: 18px 0 0; text-align: center; font-size: 11px; color: #71717a; }
    code { background: #f4f4f5; padding: 2px 6px; border-radius: 6px; font-size: 12px; }
  </style>
</head>
<body>
  <main class="card">${body}</main>
</body>
</html>`;

  return new Response(html, {
    status: mode === 'misconfigured' ? 503 : 200,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store, no-cache, must-revalidate',
      'X-Robots-Tag': 'noindex, nofollow',
    },
  });
}

export const onRequest = async (context: {
  request: Request;
  env: Env;
  next: () => Promise<Response>;
}): Promise<Response> => {
  const { request, env, next } = context;
  const url = new URL(request.url);
  const isHttps = url.protocol === 'https:';

  if (!env.AUTH_KV) {
    return renderAuthPage('misconfigured');
  }

  // Logout siempre disponible
  if (url.pathname === '/_auth/logout') {
    return new Response(null, {
      status: 302,
      headers: {
        Location: '/',
        'Set-Cookie': buildCookieHeader('', 0, isHttps),
        'Cache-Control': 'no-store',
      },
    });
  }

  const rawOwner = await env.AUTH_KV.get('owner');
  const owner: OwnerRecord | null = rawOwner ? JSON.parse(rawOwner) : null;

  // Registro único (solo permitido si todavía no existe propietario)
  if (url.pathname === '/_auth/setup' && request.method === 'POST') {
    if (owner) {
      return renderAuthPage('login', 'El registro único ya fue completado. Inicia sesión con tu cuenta.');
    }
    const form = await request.formData();
    const email = String(form.get('email') || '').trim().toLowerCase();
    const password = String(form.get('password') || '');
    const confirm = String(form.get('confirm') || '');

    if (!email || !email.includes('@')) {
      return renderAuthPage('setup', 'Ingresa un correo electrónico válido.');
    }
    if (password.length < 8) {
      return renderAuthPage('setup', 'La contraseña debe tener al menos 8 caracteres.');
    }
    if (password !== confirm) {
      return renderAuthPage('setup', 'Las contraseñas no coinciden.');
    }

    const salt = new Uint8Array(16);
    crypto.getRandomValues(salt);
    const saltHex = bytesToHex(salt);

    const sessionSecret = new Uint8Array(32);
    crypto.getRandomValues(sessionSecret);
    const sessionSecretHex = bytesToHex(sessionSecret);

    const hashHex = await hashPassword(password, saltHex);
    const newOwner: OwnerRecord = {
      email,
      saltHex,
      hashHex,
      sessionSecretHex,
      createdAt: new Date().toISOString(),
    };

    await env.AUTH_KV.put('owner', JSON.stringify(newOwner));
    const token = await createSessionToken(email, sessionSecretHex);

    return new Response(null, {
      status: 302,
      headers: {
        Location: '/',
        'Set-Cookie': buildCookieHeader(token, SESSION_MAX_AGE, isHttps),
        'Cache-Control': 'no-store',
      },
    });
  }

  // Login del único propietario
  if (url.pathname === '/_auth/login' && request.method === 'POST') {
    if (!owner) {
      return renderAuthPage('setup', 'Primero crea tu cuenta única de propietario.');
    }
    const form = await request.formData();
    const email = String(form.get('email') || '').trim().toLowerCase();
    const password = String(form.get('password') || '');

    const candidateHash = await hashPassword(password, owner.saltHex);
    const emailOk = timingSafeEqual(email, owner.email.toLowerCase());
    const passOk = timingSafeEqual(candidateHash, owner.hashHex);

    if (!emailOk || !passOk) {
      return renderAuthPage('login', 'Correo o contraseña incorrectos.');
    }

    const token = await createSessionToken(owner.email, owner.sessionSecretHex);
    return new Response(null, {
      status: 302,
      headers: {
        Location: '/',
        'Set-Cookie': buildCookieHeader(token, SESSION_MAX_AGE, isHttps),
        'Cache-Control': 'no-store',
      },
    });
  }

  // Si aún no hay dueño registrado, mostrar pantalla de registro único
  if (!owner) {
    if (url.pathname.startsWith('/assets/')) {
      return new Response('Unauthorized', { status: 401 });
    }
    return renderAuthPage('setup');
  }

  // Verificar cookie firmada en cada petición (bloquea también /assets/*.js)
  const token = getCookie(request.headers.get('Cookie'), COOKIE_NAME);
  const authed = await verifySessionToken(token, owner);

  if (!authed) {
    if (url.pathname.startsWith('/assets/')) {
      return new Response('Unauthorized', { status: 401 });
    }
    return renderAuthPage('login');
  }

  const response = await next();
  const headers = new Headers(response.headers);
  headers.set('X-Robots-Tag', 'noindex, nofollow');
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
};
