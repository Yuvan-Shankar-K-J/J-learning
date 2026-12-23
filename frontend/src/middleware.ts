import { NextResponse } from 'next/server';
import { withAuth } from 'next-auth/middleware';
import { AUTH_SECRET } from '@/shared/lib/auth-secret';

export default withAuth(
  function middleware(req) {
    const role = req.nextauth.token?.role as string | undefined;
    const { pathname } = req.nextUrl;

    if (pathname === '/login' && req.nextauth.token) {
      return NextResponse.redirect(
        new URL(role === 'ORGANIZER' ? '/organizer' : '/', req.url),
      );
    }

    if (pathname.startsWith('/organizer') && role !== 'ORGANIZER') {
      return NextResponse.redirect(new URL('/', req.url));
    }

    if (pathname === '/' && role === 'ORGANIZER') {
      return NextResponse.redirect(new URL('/organizer', req.url));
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
