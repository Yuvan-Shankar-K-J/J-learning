import { NextRequest, NextResponse } from 'next/server';
import { readDatabaseJson } from '@/shared/lib/database-path';
import { tryFetchBackend } from '@/shared/lib/backend-client';

let cachedParticles: any[] | null = null;
let cachedCategories: any[] | null = null;

function getParticlesData() {
  if (!cachedParticles) {
    cachedParticles = readDatabaseJson<any[]>('particles.json', []);
    cachedCategories = readDatabaseJson<any[]>('particle-categories.json', []);
  }
  return {
    particles: cachedParticles,
    categories: cachedCategories || [],
  };
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  const level = searchParams.get('level');
  const search = searchParams.get('search')?.trim().toLowerCase();

  const { particles, categories } = getParticlesData();

  if (!id) {
    const backendData = await tryFetchBackend<{ items: any[]; total: number }>(
      '/api/particles',
      searchParams,
    );
    if (backendData && Array.isArray(backendData.items)) {
      return NextResponse.json({
        items: backendData.items,
        total: backendData.total,
        categories,
        source: 'postgresql-prisma',
      });
    }
  }

  if (id) {
    const item = particles.find(p => p.id === id);
    if (!item) {
      return NextResponse.json({ error: 'Particle not found' }, { status: 404 });
    }
    return NextResponse.json({ item });
  }

  let filtered = particles;

  if (level && level !== 'ALL') {
    filtered = filtered.filter(p => (p.jlpt || p.level) === level);
  }

  if (search) {
    filtered = filtered.filter(p =>
      (p.particle && p.particle.includes(search)) ||
      (p.romaji && p.romaji.toLowerCase().includes(search)) ||
      (p.name && p.name.toLowerCase().includes(search)) ||
      (p.meaning && p.meaning.toLowerCase().includes(search))
    );
  }

  return NextResponse.json({
    items: filtered,
    total: filtered.length,
    categories,
    source: 'database/particles.json'
  });
}
