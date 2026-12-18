import { NextResponse } from 'next/server';
import {
  ADMIN_SESSION_COOKIE,
  encodeAdminSession,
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

    const response = NextResponse.json({ user: adminUser });
    response.cookies.set(ADMIN_SESSION_COOKIE, encodeAdminSession(adminUser), {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: 60 * 60 * 8,
    });

    return response;
  } catch {
    return NextResponse.json(
      { error: 'Format permintaan tidak valid.' },
      { status: 400 }
    );
  }
}
