import { Module, MiddlewareConsumer, NestModule } from '@nestjs/common';
import { KanjiController } from './controllers/kanji.controller';
import { VocabularyController } from './controllers/vocabulary.controller';
import { KanaController } from './controllers/kana.controller';
import { GrammarController } from './controllers/grammar.controller';
import { RadicalsController } from './controllers/radicals.controller';
import { ProgressController } from './controllers/progress.controller';
import { CurriculumController } from './controllers/curriculum.controller';
import { AuthController } from './controllers/auth.controller';
import { PrismaService } from './services/prisma.service';
import { KanjiService } from './services/kanji.service';
import { VocabularyService } from './services/vocabulary.service';
import { KanaService } from './services/kana.service';
import { GrammarService } from './services/grammar.service';
import { RadicalsService } from './services/radicals.service';
import { ProgressService } from './services/progress.service';
import { CurriculumService } from './services/curriculum.service';
import { AuthService } from './services/auth.service';
import { LoggerMiddleware } from './middleware/logger.middleware';

@Module({
  imports: [],
  controllers: [
    KanjiController,
    VocabularyController,
    KanaController,
    GrammarController,
    RadicalsController,
    ProgressController,
    CurriculumController,
    AuthController,
  ],
  providers: [
    PrismaService,
    KanjiService,
    VocabularyService,
    KanaService,
    GrammarService,
    RadicalsService,
    ProgressService,
    CurriculumService,
    AuthService,
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggerMiddleware).forRoutes('*');
  }
}
