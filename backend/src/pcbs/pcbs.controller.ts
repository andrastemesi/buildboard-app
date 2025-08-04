import { Controller, Get, Query, UsePipes, ValidationPipe } from '@nestjs/common';
import { PcbsService } from './pcbs.service';
import { PaginationQueryDto } from '../shared/dto/pagination-query.dto';

@Controller('pcbs')
export class PcbsController {
  constructor(private readonly pcbsService: PcbsService) {}

  @Get()
  @UsePipes(new ValidationPipe({ transform: true }))
  findAll(@Query() paginationQuery: PaginationQueryDto) {
    return this.pcbsService.findAll(paginationQuery);
  }
}
