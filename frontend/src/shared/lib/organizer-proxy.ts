import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

const BACKEND_URL =
  process.env.BACKEND_URL ||
  process.env.NEXT_PUBLIC_BACKEND_URL ||
  'http://127.0.0.1:4000';

export async function proxyOrganizerBackend(
  path: string,
  options: { method?: string; body?: unknown } = {},
) {
  const session = await getServerSession(authOptions);
  const role = (session?.user as { role?: string } | undefined)?.role;
  if (!session || role !== 'ORGANIZER') {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  try {
    const headers: Record<string, string> = { 'x-user-role': 'ORGANIZER' };
    if (options.body !== undefined) {
      headers['Content-Type'] = 'application/json';
    }
    const res = await fetch(`${BACKEND_URL}${path}`, {
      method: options.method ?? 'GET',
      headers,
      cache: 'no-store',
      body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
    });
    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
  } catch (err) {
    console.error('Organizer proxy error:', err);
    return NextResponse.json(
      { error: 'Backend service unavailable' },
      { status: 503 },
    );
  }
}
