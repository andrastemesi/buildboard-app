import { Module } from '@nestjs/common';
import { PcbsService } from './pcbs.service';
import { PcbsController } from './pcbs.controller';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [PcbsController],
  providers: [PcbsService],
})
export class PcbsModule {}
