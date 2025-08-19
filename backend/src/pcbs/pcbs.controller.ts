import { Controller, Get, Query, UseGuards, UsePipes, ValidationPipe } from '@nestjs/common';
import { PcbsService } from './pcbs.service';
import { PaginationQueryDto } from '../shared/dto/pagination-query.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('pcbs')
export class PcbsController {
  constructor(private readonly pcbsService: PcbsService) {}

  @Get()
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  findAll(@Query() paginationQuery: PaginationQueryDto) {
    return this.pcbsService.findAll(paginationQuery);
  }
}
