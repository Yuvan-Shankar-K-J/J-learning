import {
  Controller,
  Post,
  Get,
  Patch,
  Delete,
  Body,
  Param,
  Headers,
  ForbiddenException,
} from '@nestjs/common';
import { AuthService } from '../services/auth.service';
import { ZodValidationPipe } from '../Validation/zod-validation.pipe';
import {
  LoginSchema,
  CreateLearnerSchema,
  UpdateUserStatusSchema,
} from '../Validation/auth.schema';
import type {
  LoginDto,
  CreateLearnerDto,
  UpdateUserStatusDto,
} from '../DTO/auth.dto';

@Controller('api')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  private assertOrganizer(roleHeader?: string) {
    if (roleHeader !== 'ORGANIZER') {
      throw new ForbiddenException('Organizer access required');
    }
  }

  @Post('auth/login')
  login(@Body(new ZodValidationPipe(LoginSchema)) body: LoginDto) {
    return this.authService.login(body);
  }

  @Get('organizer/users')
  listLearners(@Headers('x-user-role') roleHeader?: string) {
    this.assertOrganizer(roleHeader);
    return this.authService.listLearners();
  }

  @Post('organizer/users')
  createLearner(
    @Headers('x-user-role') roleHeader: string | undefined,
    @Body(new ZodValidationPipe(CreateLearnerSchema)) body: CreateLearnerDto,
  ) {
    this.assertOrganizer(roleHeader);
    return this.authService.createLearner(body);
  }

  @Patch('organizer/users/:id/status')
  updateStatus(
    @Headers('x-user-role') roleHeader: string | undefined,
    @Param('id') id: string,
    @Body(new ZodValidationPipe(UpdateUserStatusSchema))
    body: UpdateUserStatusDto,
  ) {
    this.assertOrganizer(roleHeader);
    return this.authService.updateLearnerStatus(id, body);
  }

  @Delete('organizer/users/:id')
  deleteLearner(
    @Headers('x-user-role') roleHeader: string | undefined,
    @Param('id') id: string,
  ) {
    this.assertOrganizer(roleHeader);
    return this.authService.deleteLearner(id);
  }
}
