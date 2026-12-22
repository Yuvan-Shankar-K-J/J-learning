import {
  Controller,
  Get,
  Param,
  Query,
  NotFoundException,
} from '@nestjs/common';
import { KanaService } from '../services/kana.service';
import { GetKanaQueryDto } from '../DTO/kana.dto';

@Controller('api/kana')
export class KanaController {
  constructor(private readonly kanaService: KanaService) {}

  @Get()
  getAll(@Query() query: GetKanaQueryDto) {
    return this.kanaService.getAllKana(query.type, query.category);
  }

  @Get('quiz')
  getQuiz(
    @Query('count') count: string,
    @Query('type') type: 'hiragana' | 'katakana' | 'all',
  ) {
    return this.kanaService.getRandomQuiz(
      count ? Number(count) : 10,
      type || 'all',
    );
  }

  @Get(':id')
  async getById(@Param('id') id: string) {
    const item = await this.kanaService.getKanaById(id);
    if (!item) {
      throw new NotFoundException(`Kana '${id}' not found`);
    }
    return item;
  }
}
