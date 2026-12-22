import { Injectable } from '@nestjs/common';
import { PrismaService } from './prisma.service';
import {
  UpdateProgressDto,
  SyncSrsDto,
  ToggleBookmarkDto,
  StudyLogDto,
} from '../DTO/progress.dto';

@Injectable()
export class ProgressService {
  constructor(private readonly prisma: PrismaService) {}

  private async ensureUser(userId: string) {
    return this.prisma.user.upsert({
      where: { id: userId },
      update: {},
      create: {
        id: userId,
        username: userId,
        email: `${userId}@jlearning.local`,
        name: 'Learner',
        role: 'LEARNER',
        progress: { create: {} },
      },
      include: { progress: true },
    });
  }

  async getFullProgress(userId: string) {
    await this.ensureUser(userId);
    const [progress, srsItems, bookmarks, recentLogs] = await Promise.all([
      this.prisma.userProgress.findUnique({ where: { userId } }),
      this.prisma.srsItem.findMany({
        where: { userId },
        orderBy: { nextReviewAt: 'asc' },
      }),
      this.prisma.bookmark.findMany({
        where: { userId },
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.studyLog.findMany({
        where: { userId },
        orderBy: { createdAt: 'desc' },
        take: 50,
      }),
    ]);

    return {
      userId,
      progress,
      srsItems,
      bookmarks,
      recentLogs,
    };
  }

  async updateProgress(userId: string, dto: UpdateProgressDto) {
    await this.ensureUser(userId);
    const data: Record<string, unknown> = { ...dto };
    return this.prisma.userProgress.upsert({
      where: { userId },
      update: data,
      create: { userId, ...data },
    });
  }

  async syncSrsItems(userId: string, dto: SyncSrsDto) {
    await this.ensureUser(userId);
    const results = await this.prisma.$transaction(
      dto.items.map((item) =>
        this.prisma.srsItem.upsert({
          where: { userId_itemId: { userId, itemId: item.itemId } },
          update: {
            itemType: item.itemType,
            target: item.target,
            meaning: item.meaning,
            romaji: item.romaji,
            srsLevel: item.srsLevel,
            easeFactor: item.easeFactor,
            interval: item.interval,
            repetitions: item.repetitions,
            lapses: item.lapses,
            nextReviewAt: item.nextReviewAt
              ? new Date(item.nextReviewAt)
              : new Date(),
            lastReviewedAt: item.lastReviewedAt
              ? new Date(item.lastReviewedAt)
              : new Date(),
          },
          create: {
            userId,
            itemId: item.itemId,
            itemType: item.itemType,
            target: item.target,
            meaning: item.meaning,
            romaji: item.romaji,
            srsLevel: item.srsLevel,
            easeFactor: item.easeFactor,
            interval: item.interval,
            repetitions: item.repetitions,
            lapses: item.lapses,
            nextReviewAt: item.nextReviewAt
              ? new Date(item.nextReviewAt)
              : new Date(),
            lastReviewedAt: item.lastReviewedAt
              ? new Date(item.lastReviewedAt)
              : null,
          },
        }),
      ),
    );
    return { synced: results.length, items: results };
  }

  async toggleBookmark(userId: string, dto: ToggleBookmarkDto) {
    await this.ensureUser(userId);
    const existing = await this.prisma.bookmark.findUnique({
      where: {
        userId_itemId_itemType: {
          userId,
          itemId: dto.itemId,
          itemType: dto.itemType,
        },
      },
    });

    if (existing) {
      await this.prisma.bookmark.delete({ where: { id: existing.id } });
      return { bookmarked: false, itemId: dto.itemId, itemType: dto.itemType };
    }

    await this.prisma.bookmark.create({
      data: { userId, itemId: dto.itemId, itemType: dto.itemType },
    });
    return { bookmarked: true, itemId: dto.itemId, itemType: dto.itemType };
  }

  async logStudyActivity(userId: string, dto: StudyLogDto) {
    await this.ensureUser(userId);
    const today = new Date().toISOString().slice(0, 10);

    const [log, progress] = await this.prisma.$transaction(async (tx) => {
      const createdLog = await tx.studyLog.create({
        data: {
          userId,
          activityType: dto.activityType,
          itemId: dto.itemId,
          xpEarned: dto.xpEarned,
          isCorrect: dto.isCorrect,
        },
      });

      const current = await tx.userProgress.findUnique({ where: { userId } });
      let nextStreak = current?.streakCount ?? 0;
      if (current?.lastStudyDate !== today) {
        const yesterday = new Date(Date.now() - 86400000)
          .toISOString()
          .slice(0, 10);
        nextStreak = current?.lastStudyDate === yesterday ? nextStreak + 1 : 1;
      }

      const updatedProgress = await tx.userProgress.upsert({
        where: { userId },
        update: {
          totalXP: { increment: dto.xpEarned },
          completedReviews: { increment: 1 },
          lastStudyDate: today,
          streakCount: nextStreak,
        },
        create: {
          userId,
          totalXP: dto.xpEarned,
          completedReviews: 1,
          lastStudyDate: today,
          streakCount: 1,
        },
      });

      return [createdLog, updatedProgress];
    });

    return { log, progress };
  }
}
