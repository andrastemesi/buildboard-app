import { Controller, Get, Query, UsePipes, ValidationPipe } from '@nestjs/common';
import { StabilizersService } from './stabilizers.service';
import { PaginationQueryDto } from '../shared/dto/pagination-query.dto';

@Controller('stabilizers')
export class StabilizersController {
  constructor(private readonly stabilizersService: StabilizersService) {}

  @Get()
  @UsePipes(new ValidationPipe({ transform: true }))
  findAll(@Query() paginationQuery: PaginationQueryDto) {
    return this.stabilizersService.findAll(paginationQuery);
  }
}
