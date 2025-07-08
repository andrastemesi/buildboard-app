import { Module } from '@nestjs/common';
import { SwitchesService } from './switches.service';
import { SwitchesController } from './switches.controller';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [SwitchesController],
  providers: [SwitchesService],
})
export class SwitchesModule {}
