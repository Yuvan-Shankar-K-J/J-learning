import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from './prisma.service';
import { CurriculumQueryDto } from '../DTO/curriculum.dto';

@Injectable()
export class CurriculumService {
  constructor(private readonly prisma: PrismaService) {}

  private searchTerm(query: CurriculumQueryDto) {
    return (query.search || query.q || '').trim();
  }

  private categoryFilter(query: CurriculumQueryDto) {
    const val = query.chapter || query.category;
    return val && val !== 'ALL' ? val : undefined;
  }

  async getParticles(query: CurriculumQueryDto) {
    const where: Prisma.ParticleWhereInput = {};
    if (query.level && query.level !== 'ALL') {
      where.jlpt = query.level.toUpperCase();
    }
    const cat = this.categoryFilter(query);
    if (cat) where.categoryId = cat;

    const q = this.searchTerm(query);
    if (q) {
      where.OR = [
        { particle: { contains: q, mode: 'insensitive' } },
        { romaji: { contains: q, mode: 'insensitive' } },
        { primaryFunction: { contains: q, mode: 'insensitive' } },
      ];
    }

    const [items, total] = await Promise.all([
      this.prisma.particle.findMany({
        where,
        orderBy: { globalIndex: 'asc' },
        skip: query.offset,
        take: query.limit,
      }),
      this.prisma.particle.count({ where }),
    ]);
    return { items, total };
  }

  getParticleById(id: string) {
    return this.prisma.particle.findUnique({ where: { id } });
  }

  async getConjugations(query: CurriculumQueryDto) {
    const where: Prisma.ConjugationWhereInput = {};
    if (query.level && query.level !== 'ALL') {
      where.jlpt = query.level.toUpperCase();
    }
    const q = this.searchTerm(query);
    if (q) {
      where.OR = [
        { ruleName: { contains: q, mode: 'insensitive' } },
        { japaneseName: { contains: q, mode: 'insensitive' } },
        { romaji: { contains: q, mode: 'insensitive' } },
        { primaryFunction: { contains: q, mode: 'insensitive' } },
      ];
    }

    const [items, total] = await Promise.all([
      this.prisma.conjugation.findMany({
        where,
        orderBy: { globalIndex: 'asc' },
        skip: query.offset,
        take: query.limit,
      }),
      this.prisma.conjugation.count({ where }),
    ]);
    return { items, total };
  }

  getConjugationById(id: string) {
    return this.prisma.conjugation.findUnique({ where: { id } });
  }

  async getVerbs(query: CurriculumQueryDto) {
    const where: Prisma.VerbWhereInput = {};
    if (query.level && query.level !== 'ALL') {
      where.jlpt = query.level.toUpperCase();
    }
    if (query.group && query.group !== 'ALL' && query.group !== 'all') {
      where.group = { contains: query.group, mode: 'insensitive' };
    }
    const cat = this.categoryFilter(query);
    if (cat) where.categoryId = cat;

    const q = this.searchTerm(query);
    if (q) {
      where.OR = [
        { kanji: { contains: q, mode: 'insensitive' } },
        { reading: { contains: q, mode: 'insensitive' } },
        { romaji: { contains: q, mode: 'insensitive' } },
        { meaning: { contains: q, mode: 'insensitive' } },
      ];
    }

    const [items, total] = await Promise.all([
      this.prisma.verb.findMany({
        where,
        orderBy: { globalIndex: 'asc' },
        skip: query.offset,
        take: query.limit,
      }),
      this.prisma.verb.count({ where }),
    ]);
    return { items, total };
  }

  getVerbById(id: string) {
    return this.prisma.verb.findUnique({ where: { id } });
  }

  async getConversations(query: CurriculumQueryDto) {
    const where: Prisma.ConversationWhereInput = {};
    if (query.level && query.level !== 'ALL') {
      where.jlpt = query.level.toUpperCase();
    }
    const cat = this.categoryFilter(query);
    if (cat) where.categoryId = cat;

    const q = this.searchTerm(query);
    if (q) {
      where.OR = [
        { title: { contains: q, mode: 'insensitive' } },
        { japaneseTitle: { contains: q, mode: 'insensitive' } },
        { englishTitle: { contains: q, mode: 'insensitive' } },
      ];
    }

    const [items, total] = await Promise.all([
      this.prisma.conversation.findMany({
        where,
        orderBy: { globalIndex: 'asc' },
        skip: query.offset,
        take: query.limit,
      }),
      this.prisma.conversation.count({ where }),
    ]);
    return { items, total };
  }

  getConversationById(id: string) {
    return this.prisma.conversation.findUnique({ where: { id } });
  }

  async getReadingPassages(query: CurriculumQueryDto) {
    const where: Prisma.ReadingPassageWhereInput = {};
    if (query.level && query.level !== 'ALL') {
      where.jlpt = query.level.toUpperCase();
    }
    const cat = this.categoryFilter(query);
    if (cat) where.categoryId = cat;

    const q = this.searchTerm(query);
    if (q) {
      where.OR = [
        { title: { contains: q, mode: 'insensitive' } },
        { japaneseTitle: { contains: q, mode: 'insensitive' } },
        { englishTitle: { contains: q, mode: 'insensitive' } },
      ];
    }

    const [items, total] = await Promise.all([
      this.prisma.readingPassage.findMany({
        where,
        orderBy: { globalIndex: 'asc' },
        skip: query.offset,
        take: query.limit,
      }),
      this.prisma.readingPassage.count({ where }),
    ]);
    return { items, total };
  }

  getReadingPassageById(id: string) {
    return this.prisma.readingPassage.findUnique({ where: { id } });
  }

  async getBooks(query: CurriculumQueryDto) {
    const where: Prisma.BookWhereInput = {};
    if (query.level && query.level !== 'ALL') {
      where.level = { contains: query.level, mode: 'insensitive' };
    }
    const cat = this.categoryFilter(query);
    if (cat) where.category = cat;

    const q = this.searchTerm(query);
    if (q) {
      where.OR = [
        { title: { contains: q, mode: 'insensitive' } },
        { japaneseTitle: { contains: q, mode: 'insensitive' } },
        { description: { contains: q, mode: 'insensitive' } },
      ];
    }

    const [items, total] = await Promise.all([
      this.prisma.book.findMany({
        where,
        skip: query.offset,
        take: query.limit,
      }),
      this.prisma.book.count({ where }),
    ]);
    return { items, total };
  }

  getBookById(id: string) {
    return this.prisma.book.findUnique({ where: { id } });
  }
}
