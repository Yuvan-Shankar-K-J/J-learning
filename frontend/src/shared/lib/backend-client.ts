const DEFAULT_BACKEND_URL =
  process.env.BACKEND_URL ||
  process.env.NEXT_PUBLIC_BACKEND_URL ||
  'http://127.0.0.1:4000';

export async function tryFetchBackend<T>(
  apiPath: string,
  searchParams?: URLSearchParams,
): Promise<T | null> {
  try {
    const qs = searchParams?.toString();
    const url = `${DEFAULT_BACKEND_URL}${apiPath}${qs ? `?${qs}` : ''}`;
    const res = await fetch(url, {
      cache: 'no-store',
      signal: AbortSignal.timeout(12000),
    });
    if (!res.ok) return null;
    const data = (await res.json()) as T;
    return data;
  } catch {
    return null;
  }
}

export async function fetchProgressFromBackend(userId: string) {
  try {
    const res = await fetch(`${DEFAULT_BACKEND_URL}/api/progress/${userId}`, {
      cache: 'no-store',
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export async function syncProgressToBackend(
  userId: string,
  payload: Record<string, unknown>,
) {
  try {
    const res = await fetch(`${DEFAULT_BACKEND_URL}/api/progress/${userId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export async function logStudyToBackend(
  userId: string,
  payload: {
    activityType: string;
    itemId?: string;
    xpEarned?: number;
    isCorrect?: boolean;
  },
) {
  try {
    const res = await fetch(
      `${DEFAULT_BACKEND_URL}/api/progress/${userId}/study-log`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      },
    );
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}
