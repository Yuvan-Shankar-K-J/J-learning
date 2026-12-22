import { NextRequest } from 'next/server';
import { proxyOrganizerBackend } from '@/shared/lib/organizer-proxy';

export async function GET() {
  return proxyOrganizerBackend('/api/organizer/users');
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  return proxyOrganizerBackend('/api/organizer/users', { method: 'POST', body });
}
