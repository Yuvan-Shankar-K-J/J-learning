import { NextRequest, NextResponse } from 'next/server';
import { withAuth } from 'next-auth/middleware';
import { AUTH_SECRET } from '@/shared/lib/auth-secret';

function getPublicOrigin(req: NextRequest): string {
  if (process.env.NEXTAUTH_URL) return process.env.NEXTAUTH_URL;
  const proto = req.headers.get('x-forwarded-proto') || 'https';
  const host = req.headers.get('x-forwarded-host') || req.headers.get('host');
  return host ? `${proto}://${host}` : req.nextUrl.origin;
}

export default withAuth(
  function middleware(req) {
    const role = req.nextauth.token?.role as string | undefined;
    const { pathname } = req.nextUrl;
    const origin = getPublicOrigin(req);

    if (pathname === '/login' && req.nextauth.token) {
      return NextResponse.redirect(
        new URL(role === 'ORGANIZER' ? '/organizer' : '/', origin),
      );
    }

    if (pathname.startsWith('/organizer') && role !== 'ORGANIZER') {
      return NextResponse.redirect(new URL('/', origin));
    }

    if (pathname === '/' && role === 'ORGANIZER') {
      return NextResponse.redirect(new URL('/organizer', origin));
    }

    return NextResponse.next();
  },
  {
    secret: AUTH_SECRET,
    pages: {
      signIn: '/login',
    },
    callbacks: {
      authorized: ({ req, token }) =>
        req.nextUrl.pathname === '/login' || Boolean(token),
    },
  },
);

export const config = {
  matcher: ['/', '/login', '/organizer/:path*'],
};
