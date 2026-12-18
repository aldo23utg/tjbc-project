import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import type { AdminUser } from '@/lib/admin/types';

export const ADMIN_SESSION_COOKIE = 'tjbc_admin_session';

const DEFAULT_ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@tjbc.co.id';
const DEFAULT_ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin123';
const DEFAULT_ADMIN_NAME = process.env.ADMIN_NAME || 'Administrator TJBC';

export function validateAdminCredentials(email: string, password: string): AdminUser | null {
  if (
    email.trim().toLowerCase() === DEFAULT_ADMIN_EMAIL.toLowerCase() &&
    password === DEFAULT_ADMIN_PASSWORD
  ) {
    return {
      email: DEFAULT_ADMIN_EMAIL,
      name: DEFAULT_ADMIN_NAME,
      role: 'Super Admin',
    };
  }
  return null;
}

export function encodeAdminSession(user: AdminUser): string {
  return Buffer.from(JSON.stringify(user), 'utf-8').toString('base64url');
}

export function decodeAdminSession(token: string): AdminUser | null {
  try {
    const parsed = JSON.parse(Buffer.from(token, 'base64url').toString('utf-8')) as Partial<AdminUser>;
    if (parsed && typeof parsed.email === 'string' && typeof parsed.name === 'string') {
      return {
        email: parsed.email,
        name: parsed.name,
        role: typeof parsed.role === 'string' ? parsed.role : 'Admin',
      };
    }
    return null;
  } catch {
    return null;
  }
}

export const DEFAULT_ADMIN_USER: AdminUser = {
  email: DEFAULT_ADMIN_EMAIL,
  name: DEFAULT_ADMIN_NAME,
  role: 'Super Admin',
};

export async function getAdminSession(): Promise<AdminUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;
  if (!token) return null;
  return decodeAdminSession(token);
}

export async function getAdminUserOrDefault(): Promise<AdminUser> {
  const session = await getAdminSession();
  return session ?? DEFAULT_ADMIN_USER;
}

export async function requireAdminSession(): Promise<AdminUser> {
  const session = await getAdminSession();
  if (!session) {
    redirect('/admin/login');
  }
  return session;
}
