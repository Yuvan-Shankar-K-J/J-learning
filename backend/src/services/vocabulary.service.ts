import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from './prisma.service';
import { GetVocabQueryDto } from '../DTO/vocabulary.dto';
import { clampPagination, buildCategoryCounts } from '../shared/pagination';

@Injectable()
export class VocabularyService {
  constructor(private readonly prisma: PrismaService) {}

  async searchVocab(query: GetVocabQueryDto) {
    const baseWhere: Prisma.VocabularyWhereInput = {};

    if (query.level && query.level !== 'ALL') {
      baseWhere.jlpt = query.level.toUpperCase();
    }

    if (query.partOfSpeech) {
      baseWhere.partOfSpeech = {
        contains: query.partOfSpeech,
        mode: 'insensitive',
      };
    }

    if (query.search) {
      const q = query.search.trim();
      const qCap = q.charAt(0).toUpperCase() + q.slice(1).toLowerCase();
      baseWhere.OR = [
        { word: { contains: q, mode: 'insensitive' } },
        { reading: { contains: q, mode: 'insensitive' } },
        { romaji: { contains: q, mode: 'insensitive' } },
        { globalNumberStr: { contains: q, mode: 'insensitive' } },
        { categoryNumberStr: { contains: q, mode: 'insensitive' } },
        { meanings: { hasSome: [q, q.toLowerCase(), qCap] } },
      ];
    }

    const where: Prisma.VocabularyWhereInput = { ...baseWhere };
    if (query.chapter && query.chapter !== 'ALL') {
      where.categoryId = query.chapter;
    }

    const { offset, limit } = clampPagination(query.offset, query.limit);

    const [items, total, grouped] = await Promise.all([
      this.prisma.vocabulary.findMany({
        where,
        orderBy: [{ globalIndex: 'asc' }, { commonRank: 'asc' }],
        skip: offset,
        take: limit,
      }),
      this.prisma.vocabulary.count({ where }),
      this.prisma.vocabulary.groupBy({
        by: ['categoryId'],
        where: baseWhere,
        _count: { _all: true },
      }),
    ]);

    const { categoryCounts, baseTotal } = buildCategoryCounts(grouped, 'vocab_cat_14_grammar_abstract');

    const hasMore = offset + items.length < total;
    return { items, total, baseTotal, hasMore, categoryCounts };
  }

  async getVocabById(id: string) {
    return this.prisma.vocabulary.findUnique({ where: { id } });
  }
}
