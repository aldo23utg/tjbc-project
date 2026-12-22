import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import type { AdminUser } from '@/lib/admin/types';
import {
  ADMIN_SESSION_COOKIE,
  ADMIN_SESSION_TTL_SECONDS,
  signAdminSession,
  verifyAdminSessionToken,
} from '@/lib/admin-session';

export {
  ADMIN_SESSION_COOKIE,
  ADMIN_SESSION_TTL_SECONDS,
  signAdminSession,
  verifyAdminSessionToken,
};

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

export const DEFAULT_ADMIN_USER: AdminUser = {
  email: DEFAULT_ADMIN_EMAIL,
  name: DEFAULT_ADMIN_NAME,
  role: 'Super Admin',
};

export async function getAdminSession(): Promise<AdminUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;
  return verifyAdminSessionToken(token);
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
