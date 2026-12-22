import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  async onModuleInit() {
    if (process.env.DATABASE_URL) {
      await this.$connect();
    } else {
      console.warn(
        'DATABASE_URL not set; PrismaClient running without active DB connection.',
      );
    }
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}
