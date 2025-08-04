import { Controller, Get, Query, UsePipes, ValidationPipe } from '@nestjs/common';
import { PlatesService } from './plates.service';
import { PaginationQueryDto } from '../shared/dto/pagination-query.dto';

@Controller('plates')
export class PlatesController {
  constructor(private readonly platesService: PlatesService) {}

  @Get()
  @UsePipes(new ValidationPipe({ transform: true }))
  findAll(@Query() paginationQuery: PaginationQueryDto) {
    return this.platesService.findAll(paginationQuery);
  }
}
