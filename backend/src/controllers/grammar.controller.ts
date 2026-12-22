import {
  Controller,
  Get,
  Param,
  Query,
  NotFoundException,
} from '@nestjs/common';
import { GrammarService } from '../services/grammar.service';
import { GetGrammarQueryDto } from '../DTO/kana.dto';

@Controller('api/grammar')
export class GrammarController {
  constructor(private readonly grammarService: GrammarService) {}

  @Get()
  getAll(@Query() query: GetGrammarQueryDto) {
    return this.grammarService.getGrammarList(query);
  }

  @Get(':id')
  async getById(@Param('id') id: string) {
    const item = await this.grammarService.getGrammarById(id);
    if (!item) {
      throw new NotFoundException(`Grammar point '${id}' not found`);
    }
    return item;
  }
}
