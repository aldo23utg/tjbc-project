import type { AdminUser } from '@/lib/admin/types';

export const ADMIN_SESSION_COOKIE = 'tjbc_admin_session';
export const ADMIN_SESSION_TTL_SECONDS = 60 * 60 * 8; // 8 hours

interface SignedSessionPayload extends AdminUser {
  exp: number;
}

const encoder = new TextEncoder();
const decoder = new TextDecoder();

function getSessionSecret(): string {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (secret && secret.length >= 16) {
    return secret;
  }

  if (process.env.NODE_ENV === 'production') {
    throw new Error(
      'ADMIN_SESSION_SECRET wajib disetel (minimal 16 karakter) di environment production.'
    );
  }

  // Fallback khusus lokal development agar tidak menghambat dev server
  return 'tjbc-dev-only-session-secret-change-me';
}

function bytesToBase64Url(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function base64UrlToBytes(input: string): Uint8Array<ArrayBuffer> {
  const padded = input
    .replace(/-/g, '+')
    .replace(/_/g, '/')
    .padEnd(Math.ceil(input.length / 4) * 4, '=');
  const binary = atob(padded);
  const buffer = new ArrayBuffer(binary.length);
  const bytes = new Uint8Array(buffer);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

async function getHmacKey(usage: 'sign' | 'verify'): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    'raw',
    encoder.encode(getSessionSecret()),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    [usage]
  );
}

export async function signAdminSession(user: AdminUser): Promise<string> {
  const payload: SignedSessionPayload = {
    email: user.email,
    name: user.name,
    role: user.role,
    exp: Date.now() + ADMIN_SESSION_TTL_SECONDS * 1000,
  };

  const payloadEncoded = bytesToBase64Url(encoder.encode(JSON.stringify(payload)));
  const key = await getHmacKey('sign');
  const signatureBuffer = await crypto.subtle.sign(
    'HMAC',
    key,
    encoder.encode(payloadEncoded)
  );
  const signatureEncoded = bytesToBase64Url(new Uint8Array(signatureBuffer));

  return `${payloadEncoded}.${signatureEncoded}`;
}

export async function verifyAdminSessionToken(
  token: string | undefined | null
): Promise<AdminUser | null> {
  if (!token) return null;

  const dotIndex = token.indexOf('.');
  if (dotIndex <= 0 || dotIndex !== token.lastIndexOf('.')) {
    return null;
  }

  const payloadEncoded = token.slice(0, dotIndex);
  const signatureEncoded = token.slice(dotIndex + 1);
  if (!payloadEncoded || !signatureEncoded) return null;

  try {
    const key = await getHmacKey('verify');
    const signatureBytes = base64UrlToBytes(signatureEncoded);
    const isValid = await crypto.subtle.verify(
      'HMAC',
      key,
      signatureBytes,
      encoder.encode(payloadEncoded)
    );
    if (!isValid) return null;

    const payloadJson = decoder.decode(base64UrlToBytes(payloadEncoded));
    const parsed = JSON.parse(payloadJson) as Partial<SignedSessionPayload>;

    if (
      typeof parsed.email !== 'string' ||
      typeof parsed.name !== 'string' ||
      typeof parsed.exp !== 'number' ||
      parsed.exp <= Date.now()
    ) {
      return null;
    }

    return {
      email: parsed.email,
      name: parsed.name,
      role: typeof parsed.role === 'string' ? parsed.role : 'Admin',
    };
  } catch {
    return null;
  }
}
