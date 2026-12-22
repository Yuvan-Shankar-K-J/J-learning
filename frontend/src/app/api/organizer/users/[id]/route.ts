import { NextRequest } from 'next/server';
import { proxyOrganizerBackend } from '@/shared/lib/organizer-proxy';

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  const body = await req.json();
  return proxyOrganizerBackend(`/api/organizer/users/${encodeURIComponent(id)}/status`, {
    method: 'PATCH',
    body,
  });
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  return proxyOrganizerBackend(`/api/organizer/users/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });
}
