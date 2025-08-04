import { Controller, Get, Query, UsePipes, ValidationPipe } from '@nestjs/common';
import { CasesService } from './cases.service';
import { PaginationQueryDto } from '../shared/dto/pagination-query.dto';

@Controller('cases')
export class CasesController {
  constructor(private readonly casesService: CasesService) {}

  @Get()
  @UsePipes(new ValidationPipe({ transform: true }))
  findAll(@Query() paginationQuery: PaginationQueryDto) {
    return this.casesService.findAll(paginationQuery);
  }
}
