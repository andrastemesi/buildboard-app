import { Controller, Get, Query, UseGuards, UsePipes, ValidationPipe } from '@nestjs/common';
import { StabilizersService } from './stabilizers.service';
import { PaginationQueryDto } from '../shared/dto/pagination-query.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('stabilizers')
export class StabilizersController {
  constructor(private readonly stabilizersService: StabilizersService) {}

  @Get()
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  findAll(@Query() paginationQuery: PaginationQueryDto) {
    return this.stabilizersService.findAll(paginationQuery);
  }
}
