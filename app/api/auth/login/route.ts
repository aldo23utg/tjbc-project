import { NextResponse } from 'next/server';
import {
  ADMIN_SESSION_COOKIE,
  ADMIN_SESSION_TTL_SECONDS,
  signAdminSession,
  validateAdminCredentials,
} from '@/lib/auth';

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { email?: string; password?: string };
    const email = body.email ?? '';
    const password = body.password ?? '';

    const adminUser = validateAdminCredentials(email, password);
    if (!adminUser) {
      return NextResponse.json(
        { error: 'Email atau kata sandi admin tidak valid.' },
        { status: 401 }
      );
    }

    const signedToken = await signAdminSession(adminUser);
    const response = NextResponse.json({ user: adminUser });
    response.cookies.set(ADMIN_SESSION_COOKIE, signedToken, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: ADMIN_SESSION_TTL_SECONDS,
    });

    return response;
  } catch {
    return NextResponse.json(
      { error: 'Format permintaan tidak valid.' },
      { status: 400 }
    );
  }
}
