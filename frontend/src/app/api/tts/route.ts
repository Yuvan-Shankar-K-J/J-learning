import { NextRequest, NextResponse } from 'next/server';

// In-memory cache for audio buffers to ensure instantaneous replay and zero rate-limiting
const audioCache = new Map<string, ArrayBuffer>();

function cleanTextForTTS(raw: string): string {
  if (!raw) return '';
  return raw
    .replace(/\([a-zA-Z0-9\s.,'’"~〜\/-]+\)/g, '')
    .replace(/\[[a-zA-Z0-9\s.,'’"~〜\/-]+\]/g, '')
    .replace(/^[a-zA-Z\s.,'’"~〜\/-]+[:：]/, '')
    .trim();
}

export async function GET(request: NextRequest) {
  try {
    const rawText = request.nextUrl.searchParams.get('text') || '';
    const clean = cleanTextForTTS(rawText) || rawText;

    if (!clean.trim()) {
      return new NextResponse('Text is required', { status: 400 });
    }

    const cacheKey = clean.trim().slice(0, 180);

    // 1. Serve from in-memory cache if available
    if (audioCache.has(cacheKey)) {
      const cached = audioCache.get(cacheKey)!;
      return new NextResponse(cached, {
        headers: {
          'Content-Type': 'audio/mpeg',
          'Cache-Control': 'public, max-age=604800, immutable',
        },
      });
    }

    // 2. Fetch native Japanese female voice stream from Google TTS
    const encoded = encodeURIComponent(cacheKey);
    const ttsUrl = `https://translate.google.com/translate_tts?ie=UTF-8&q=${encoded}&tl=ja&client=tw-ob`;

    const res = await fetch(ttsUrl, {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
        'Accept': '*/*',
        'Referer': 'https://translate.google.com/',
      },
    });

    if (!res.ok) {
      return new NextResponse(`TTS upstream error: ${res.statusText}`, { status: res.status });
    }

    const arrayBuffer = await res.arrayBuffer();

    if (arrayBuffer.byteLength === 0) {
      return new NextResponse('Empty TTS stream', { status: 502 });
    }

    // Cache the clip (keep up to 150 items in memory to stay well under 400 MB Render limit)
    if (audioCache.size >= 150) {
      const firstKey = audioCache.keys().next().value;
      if (firstKey) audioCache.delete(firstKey);
    }
    audioCache.set(cacheKey, arrayBuffer);

    return new NextResponse(arrayBuffer, {
      headers: {
        'Content-Type': 'audio/mpeg',
        'Cache-Control': 'public, max-age=604800, immutable',
      },
    });
  } catch (error) {
    if ((error as any)?.digest?.startsWith('NEXT_')) {
      throw error;
    }
    console.error('Error proxying Japanese TTS:', error);
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}
