import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from './prisma.service';
import { GetGrammarQueryDto } from '../DTO/kana.dto';

@Injectable()
export class GrammarService {
  private fullCatalogCache: { items: any[]; taxonomy: any } | null = null;

  constructor(private readonly prisma: PrismaService) {}

  async getGrammarList(query: GetGrammarQueryDto) {
    const isUnfiltered = (!query.level || query.level === 'ALL') && !query.search;

    if (isUnfiltered && this.fullCatalogCache) {
      return {
        items: this.fullCatalogCache.items,
        total: this.fullCatalogCache.items.length,
        taxonomy: this.fullCatalogCache.taxonomy,
      };
    }

    const where: Prisma.GrammarWhereInput = {};

    if (query.level && query.level !== 'ALL') {
      where.jlpt = query.level.toUpperCase();
    }

    if (query.search) {
      const q = query.search.trim();
      where.OR = [
        { title: { contains: q, mode: 'insensitive' } },
        { structure: { contains: q, mode: 'insensitive' } },
        { meaning: { contains: q, mode: 'insensitive' } },
        { romajiStructure: { contains: q, mode: 'insensitive' } },
      ];
    }

    const [items, taxonomy] = await Promise.all([
      this.prisma.grammar.findMany({
        where,
        orderBy: [{ stage: 'asc' }, { sectionNumber: 'asc' }],
      }),
      this.prisma.taxonomyMetadata.findUnique({
        where: { key: 'grammar_taxonomy' },
      }),
    ]);

    if (isUnfiltered && items.length > 0) {
      this.fullCatalogCache = { items, taxonomy: taxonomy?.data ?? null };
    }

    return {
      items,
      total: items.length,
      taxonomy: taxonomy?.data ?? null,
    };
  }

  async getGrammarById(id: string) {
    return this.prisma.grammar.findUnique({ where: { id } });
  }
}
