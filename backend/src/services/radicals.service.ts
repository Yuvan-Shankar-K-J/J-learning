import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from './prisma.service';
import { ValidatedGetRadicalsQuery } from '../Validation/radical.schema';

@Injectable()
export class RadicalsService {
  constructor(private readonly prisma: PrismaService) {}

  async searchRadicals(query: ValidatedGetRadicalsQuery) {
    const where: Prisma.RadicalWhereInput = {};

    if (query.position && query.position !== 'all') {
      where.position = query.position;
    }

    if (query.strokes && query.strokes !== 'all') {
      const st = Number(query.strokes);
      if (!Number.isNaN(st)) {
        where.strokes = st;
      }
    }

    if (query.isHighYield !== undefined) {
      where.isHighYield = query.isHighYield;
    }

    if (query.search) {
      const q = query.search.trim();
      where.OR = [
        { radical: { contains: q, mode: 'insensitive' } },
        { nameKana: { contains: q, mode: 'insensitive' } },
        { nameRomaji: { contains: q, mode: 'insensitive' } },
        { meaning: { contains: q, mode: 'insensitive' } },
      ];
    }

    const offset = query.offset || 0;
    const limit = query.limit || 50;

    const [items, total] = await Promise.all([
      this.prisma.radical.findMany({
        where,
        orderBy: { number: 'asc' },
        skip: offset,
        take: limit,
      }),
      this.prisma.radical.count({ where }),
    ]);

    return { items, total };
  }

  async getRadicalDossier(idOrNumber: string) {
    const num = Number(idOrNumber);
    const radical = !Number.isNaN(num)
      ? await this.prisma.radical.findUnique({ where: { number: num } })
      : await this.prisma.radical.findFirst({
          where: { radical: idOrNumber },
        });
    return radical?.dossier ?? radical ?? null;
  }

  async getAllReactions(theme?: string) {
    const where: Prisma.KanjiReactionWhereInput =
      theme && theme !== 'all' ? { theme } : {};
    return this.prisma.kanjiReaction.findMany({ where });
  }

  async synthesize(compA: string, compB: string) {
    const reactions = await this.prisma.kanjiReaction.findMany();
    return (
      reactions.find((r) => {
        const comps = Array.isArray(r.components) ? r.components : [];
        const chars = comps.map((c: unknown) => {
          if (c && typeof c === 'object' && !Array.isArray(c)) {
            const obj = c as Record<string, unknown>;
            if (typeof obj.radical === 'string') return obj.radical;
            if (typeof obj.char === 'string') return obj.char;
          }
          return '';
        });
        return chars.includes(compA) && chars.includes(compB);
      }) ?? null
    );
  }
}
