import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from './prisma.service';

@Injectable()
export class KanaService {
  constructor(private readonly prisma: PrismaService) {}

  async getAllKana(type?: 'hiragana' | 'katakana' | 'all', category?: string) {
    const where: Prisma.KanaWhereInput = {};
    if (type && type !== 'all') {
      where.type = type;
    }
    if (category) {
      where.category = category;
    }
    return this.prisma.kana.findMany({ where });
  }

  async getKanaById(id: string) {
    return this.prisma.kana.findUnique({ where: { id } });
  }

  async getRandomQuiz(
    count = 10,
    type: 'hiragana' | 'katakana' | 'all' = 'all',
  ) {
    const pool = await this.getAllKana(type);
    const shuffled = [...pool].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count).map((char) => {
      const otherOptions = pool
        .filter((c) => c.id !== char.id)
        .sort(() => 0.5 - Math.random())
        .slice(0, 3)
        .map((c) => c.romaji);
      const options = [...otherOptions, char.romaji].sort(
        () => 0.5 - Math.random(),
      );

      return {
        id: char.id,
        kana: char.kana,
        correctRomaji: char.romaji,
        options,
        mnemonic: char.mnemonic,
        type: char.type,
      };
    });
  }
}
