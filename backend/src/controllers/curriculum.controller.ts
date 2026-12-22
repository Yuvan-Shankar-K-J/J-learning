import {
  Controller,
  Get,
  Query,
  Param,
  UsePipes,
  NotFoundException,
} from '@nestjs/common';
import { CurriculumService } from '../services/curriculum.service';
import { ZodValidationPipe } from '../Validation/zod-validation.pipe';
import { CurriculumQuerySchema } from '../Validation/curriculum.schema';
import type { CurriculumQueryDto } from '../DTO/curriculum.dto';

@Controller('api')
export class CurriculumController {
  constructor(private readonly curriculumService: CurriculumService) {}

  @Get('particles')
  @UsePipes(new ZodValidationPipe(CurriculumQuerySchema))
  getParticles(@Query() query: CurriculumQueryDto) {
    return this.curriculumService.getParticles(query);
  }

  @Get('particles/:id')
  async getParticleById(@Param('id') id: string) {
    const item = await this.curriculumService.getParticleById(id);
    if (!item) throw new NotFoundException(`Particle '${id}' not found`);
    return item;
  }

  @Get('conjugations')
  @UsePipes(new ZodValidationPipe(CurriculumQuerySchema))
  getConjugations(@Query() query: CurriculumQueryDto) {
    return this.curriculumService.getConjugations(query);
  }

  @Get('conjugations/:id')
  async getConjugationById(@Param('id') id: string) {
    const item = await this.curriculumService.getConjugationById(id);
    if (!item) throw new NotFoundException(`Conjugation '${id}' not found`);
    return item;
  }

  @Get('verbs')
  @UsePipes(new ZodValidationPipe(CurriculumQuerySchema))
  getVerbs(@Query() query: CurriculumQueryDto) {
    return this.curriculumService.getVerbs(query);
  }

  @Get('verbs/:id')
  async getVerbById(@Param('id') id: string) {
    const item = await this.curriculumService.getVerbById(id);
    if (!item) throw new NotFoundException(`Verb '${id}' not found`);
    return item;
  }

  @Get('conversations')
  @UsePipes(new ZodValidationPipe(CurriculumQuerySchema))
  getConversations(@Query() query: CurriculumQueryDto) {
    return this.curriculumService.getConversations(query);
  }

  @Get('conversations/:id')
  async getConversationById(@Param('id') id: string) {
    const item = await this.curriculumService.getConversationById(id);
    if (!item) throw new NotFoundException(`Conversation '${id}' not found`);
    return item;
  }

  @Get('reading')
  @UsePipes(new ZodValidationPipe(CurriculumQuerySchema))
  getReading(@Query() query: CurriculumQueryDto) {
    return this.curriculumService.getReadingPassages(query);
  }

  @Get('reading/:id')
  async getReadingById(@Param('id') id: string) {
    const item = await this.curriculumService.getReadingPassageById(id);
    if (!item) throw new NotFoundException(`Reading passage '${id}' not found`);
    return item;
  }

  @Get('books')
  @UsePipes(new ZodValidationPipe(CurriculumQuerySchema))
  getBooks(@Query() query: CurriculumQueryDto) {
    return this.curriculumService.getBooks(query);
  }

  @Get('books/:id')
  async getBookById(@Param('id') id: string) {
    const item = await this.curriculumService.getBookById(id);
    if (!item) throw new NotFoundException(`Book '${id}' not found`);
    return item;
  }
}
