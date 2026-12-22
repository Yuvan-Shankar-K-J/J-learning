import {
  Controller,
  Get,
  Param,
  Query,
  UsePipes,
  NotFoundException,
} from '@nestjs/common';
import { RadicalsService } from '../services/radicals.service';
import {
  GetRadicalsQuerySchema,
  SynthesizeQuerySchema,
} from '../Validation/radical.schema';
import { GetRadicalsQueryDto, SynthesizeQueryDto } from '../DTO/radical.dto';
import { ZodValidationPipe } from '../Validation/zod-validation.pipe';

@Controller('api/radicals')
export class RadicalsController {
  constructor(private readonly radicalsService: RadicalsService) {}

  @Get()
  @UsePipes(new ZodValidationPipe(GetRadicalsQuerySchema))
  getRadicals(@Query() query: GetRadicalsQueryDto) {
    return this.radicalsService.searchRadicals(
      query as unknown as Parameters<RadicalsService['searchRadicals']>[0],
    );
  }

  @Get('reactions')
  getReactions(@Query('theme') theme?: string) {
    return this.radicalsService.getAllReactions(theme);
  }

  @Get('synthesize')
  @UsePipes(new ZodValidationPipe(SynthesizeQuerySchema))
  async synthesize(@Query() query: SynthesizeQueryDto) {
    const reaction = await this.radicalsService.synthesize(
      query.compA,
      query.compB,
    );
    if (!reaction) {
      return { found: false, reaction: null };
    }
    return { found: true, reaction };
  }

  @Get(':id/dossier')
  async getRadicalDossier(@Param('id') id: string) {
    const dossier = await this.radicalsService.getRadicalDossier(id);
    if (!dossier) {
      throw new NotFoundException(`Dossier for radical "${id}" not found.`);
    }
    return dossier;
  }
}
