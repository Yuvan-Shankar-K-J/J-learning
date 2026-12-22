import {
  Controller,
  Get,
  Param,
  Query,
  NotFoundException,
} from '@nestjs/common';
import { VocabularyService } from '../services/vocabulary.service';
import { GetVocabQueryDto } from '../DTO/vocabulary.dto';

@Controller('api/vocabulary')
export class VocabularyController {
  constructor(private readonly vocabService: VocabularyService) {}

  @Get()
  search(@Query() query: GetVocabQueryDto) {
    return this.vocabService.searchVocab(query);
  }

  @Get(':id')
  async getById(@Param('id') id: string) {
    const item = await this.vocabService.getVocabById(id);
    if (!item) {
      throw new NotFoundException(`Vocabulary '${id}' not found`);
    }
    return item;
  }
}
