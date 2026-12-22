import {
  Controller,
  Get,
  Param,
  Query,
  NotFoundException,
} from '@nestjs/common';
import { KanjiService } from '../services/kanji.service';
import { GetKanjiQueryDto } from '../DTO/kanji.dto';

@Controller('api/kanji')
export class KanjiController {
  constructor(private readonly kanjiService: KanjiService) {}

  @Get()
  search(@Query() query: GetKanjiQueryDto) {
    return this.kanjiService.searchKanji(query);
  }

  @Get('positions')
  getPositions(@Query('position') position?: string) {
    return this.kanjiService.getPositions(position);
  }

  @Get(':literal')
  async getByLiteral(@Param('literal') literal: string) {
    const kanji =
      (await this.kanjiService.getKanjiByLiteral(literal)) ||
      (await this.kanjiService.getKanjiById(literal));
    if (!kanji) {
      throw new NotFoundException(`Kanji '${literal}' not found`);
    }
    return kanji;
  }
}
