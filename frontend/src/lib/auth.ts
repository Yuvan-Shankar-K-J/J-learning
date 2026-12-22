import type { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import { AUTH_SECRET } from '@/shared/lib/auth-secret';

const isProd = process.env.NODE_ENV === 'production';
const BACKEND_URL =
  process.env.BACKEND_URL ||
  process.env.NEXT_PUBLIC_BACKEND_URL ||
  'http://127.0.0.1:4000';

export type AppRole = 'ORGANIZER' | 'LEARNER';

export const authOptions: NextAuthOptions = {
  secret: AUTH_SECRET,
  session: {
    strategy: 'jwt',
    maxAge: 30 * 24 * 60 * 60,
  },
  jwt: {
    maxAge: 30 * 24 * 60 * 60,
  },
  cookies: {
    sessionToken: {
      name: isProd
        ? '__Secure-next-auth.session-token'
        : 'next-auth.session-token',
      options: {
        httpOnly: true,
        sameSite: 'lax',
        path: '/',
        secure: isProd,
      },
    },
  },
  pages: {
    signIn: '/login',
  },
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        username: { label: 'Username', type: 'text' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        const username = credentials?.username?.trim() ?? '';
        const password = credentials?.password ?? '';
        if (!username || !password) return null;

        try {
          const res = await fetch(`${BACKEND_URL}/api/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password }),
            cache: 'no-store',
          });

          if (res.ok) {
            const user = (await res.json()) as {
              id: string;
              username: string;
              name: string;
              email: string;
              role: AppRole;
            };
            return {
              id: user.id,
              name: user.name,
              email: user.email,
              role: user.role,
              username: user.username,
            };
          }
          return null;
        } catch {
          // Fallback only for Organizer if backend is offline
          const expectedUser =
            process.env.ORGANIZER_USERNAME || 'arthurstarshine';
          const expectedPass =
            process.env.ORGANIZER_PASSWORD || 'arthurstarshine';
          if (username === expectedUser && password === expectedPass) {
            return {
              id: expectedUser,
              name: expectedUser,
              email: `${expectedUser}@jlearning.local`,
              role: 'ORGANIZER' as AppRole,
              username: expectedUser,
            };
          }
          return null;
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        const u = user as {
          id: string;
          name?: string | null;
          role?: AppRole;
          username?: string;
        };
        token.id = u.id;
        token.name = u.name;
        token.role = u.role || 'LEARNER';
        token.username = u.username || u.name || u.id;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        const target = session.user as {
          id?: string;
          role?: AppRole;
          username?: string;
          name?: string | null;
        };
        target.id = (token.id as string) || 'learner';
        target.role = (token.role as AppRole) || 'LEARNER';
        target.username = (token.username as string) || target.name || '';
        target.name = (token.name as string) || target.username;
      }
      return session;
    },
  },
};
