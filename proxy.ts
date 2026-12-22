import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { ADMIN_SESSION_COOKIE, verifyAdminSessionToken } from '@/lib/admin-session';

export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const token = request.cookies.get(ADMIN_SESSION_COOKIE)?.value;
  const session = await verifyAdminSessionToken(token);

  if (pathname === '/admin/login') {
    if (session) {
      return NextResponse.redirect(new URL('/admin/konten', request.url));
    }
    return NextResponse.next();
  }

  if (!session) {
    const loginUrl = new URL('/admin/login', request.url);
    if (pathname !== '/admin' || search) {
      loginUrl.searchParams.set('next', `${pathname}${search}`);
    }
    const response = NextResponse.redirect(loginUrl);
    if (token) {
      // Hapus cookie yang kedaluwarsa atau tidak valid
      response.cookies.delete(ADMIN_SESSION_COOKIE);
    }
    return response;
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin', '/admin/:path*'],
};
