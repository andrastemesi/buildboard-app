import { Controller, Get, Query, UsePipes, ValidationPipe } from '@nestjs/common';
import { SwitchesService } from './switches.service';
import { PaginationQueryDto } from '../shared/dto/pagination-query.dto';

@Controller('switches')
export class SwitchesController {
  constructor(private readonly switchesService: SwitchesService) {}

  @Get()
  @UsePipes(new ValidationPipe({ transform: true }))
  findAll(@Query() paginationQuery: PaginationQueryDto) {
    return this.switchesService.findAll(paginationQuery);
  }
}
