import { Controller, Get, Patch, Post, Param, Body } from '@nestjs/common';
import { ProgressService } from '../services/progress.service';
import { ZodValidationPipe } from '../Validation/zod-validation.pipe';
import {
  UpdateProgressSchema,
  SyncSrsSchema,
  ToggleBookmarkSchema,
  StudyLogSchema,
} from '../Validation/progress.schema';
import type {
  UpdateProgressDto,
  SyncSrsDto,
  ToggleBookmarkDto,
  StudyLogDto,
} from '../DTO/progress.dto';

@Controller('api/progress')
export class ProgressController {
  constructor(private readonly progressService: ProgressService) {}

  @Get(':userId')
  getProgress(@Param('userId') userId: string) {
    return this.progressService.getFullProgress(userId);
  }

  @Patch(':userId')
  updateProgress(
    @Param('userId') userId: string,
    @Body(new ZodValidationPipe(UpdateProgressSchema)) body: UpdateProgressDto,
  ) {
    return this.progressService.updateProgress(userId, body);
  }

  @Post(':userId/srs')
  syncSrs(
    @Param('userId') userId: string,
    @Body(new ZodValidationPipe(SyncSrsSchema)) body: SyncSrsDto,
  ) {
    return this.progressService.syncSrsItems(userId, body);
  }

  @Post(':userId/bookmarks')
  toggleBookmark(
    @Param('userId') userId: string,
    @Body(new ZodValidationPipe(ToggleBookmarkSchema)) body: ToggleBookmarkDto,
  ) {
    return this.progressService.toggleBookmark(userId, body);
  }

  @Post(':userId/study-log')
  logStudy(
    @Param('userId') userId: string,
    @Body(new ZodValidationPipe(StudyLogSchema)) body: StudyLogDto,
  ) {
    return this.progressService.logStudyActivity(userId, body);
  }
}
