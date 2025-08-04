import { Controller, Get, Query, UsePipes, ValidationPipe } from '@nestjs/common';
import { KeycapsService } from './keycaps.service';
import { PaginationQueryDto } from '../shared/dto/pagination-query.dto';

@Controller('keycaps')
export class KeycapsController {
  constructor(private readonly keycapsService: KeycapsService) {}

  @Get()
  @UsePipes(new ValidationPipe({ transform: true }))
  findAll(@Query() paginationQuery: PaginationQueryDto) {
    return this.keycapsService.findAll(paginationQuery);
  }
}
