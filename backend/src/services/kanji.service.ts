import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from './prisma.service';
import { GetKanjiQueryDto } from '../DTO/kanji.dto';
import { clampPagination, buildCategoryCounts } from '../shared/pagination';

@Injectable()
export class KanjiService {
  constructor(private readonly prisma: PrismaService) {}

  async searchKanji(query: GetKanjiQueryDto) {
    const baseWhere: Prisma.KanjiWhereInput = {};

    if (query.level && query.level !== 'ALL') {
      baseWhere.jlpt = query.level.toUpperCase();
    }

    if (query.grade) {
      const gradeNum = Number(query.grade);
      if (!Number.isNaN(gradeNum)) {
        baseWhere.grade = gradeNum;
      }
    }

    if (query.position && query.position !== 'ALL') {
      baseWhere.positions = { has: query.position };
    }

    if (query.search) {
      const q = query.search.trim();
      const qCap = q.charAt(0).toUpperCase() + q.slice(1).toLowerCase();
      baseWhere.OR = [
        { literal: { contains: q, mode: 'insensitive' } },
        { globalNumberStr: { contains: q, mode: 'insensitive' } },
        { categoryNumberStr: { contains: q, mode: 'insensitive' } },
        { meanings: { hasSome: [q, q.toLowerCase(), qCap] } },
        { categoryTitle: { contains: q, mode: 'insensitive' } },
      ];
    }

    const where: Prisma.KanjiWhereInput = { ...baseWhere };
    if (query.chapter && query.chapter !== 'ALL') {
      where.categoryId = query.chapter;
    }

    const { offset, limit } = clampPagination(query.offset, query.limit);

    const [items, total, grouped] = await Promise.all([
      this.prisma.kanji.findMany({
        where,
        select: {
          id: true,
          literal: true,
          jlpt: true,
          grade: true,
          strokeCount: true,
          meanings: true,
          readings: true,
          frequencyRank: true,
          categoryId: true,
          categoryNumber: true,
          categoryTitle: true,
          globalIndex: true,
          globalNumberStr: true,
          categoryIndex: true,
          categoryNumberStr: true,
          positions: true,
          imageUrl: true,
        },
        orderBy: [{ globalIndex: 'asc' }, { frequencyRank: 'asc' }],
        skip: offset,
        take: limit,
      }),
      this.prisma.kanji.count({ where }),
      this.prisma.kanji.groupBy({
        by: ['categoryId'],
        where: baseWhere,
        _count: { _all: true },
      }),
    ]);

    const { categoryCounts, baseTotal } = buildCategoryCounts(grouped, 'kanji_cat_12_abstract');

    const hasMore = offset + items.length < total;
    return { items, total, baseTotal, hasMore, categoryCounts };
  }

  async getKanjiByLiteral(literal: string) {
    return this.prisma.kanji.findUnique({ where: { literal } });
  }

  async getKanjiById(id: string) {
    return this.prisma.kanji.findUnique({ where: { id } });
  }

  async getPositions(positionKey?: string) {
    if (positionKey) {
      return this.prisma.kanjiPosition.findUnique({ where: { positionKey } });
    }
    return this.prisma.kanjiPosition.findMany();
  }
}
