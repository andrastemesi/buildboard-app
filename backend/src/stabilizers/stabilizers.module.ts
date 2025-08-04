import { Module } from '@nestjs/common';
import { StabilizersService } from './stabilizers.service';
import { StabilizersController } from './stabilizers.controller';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [StabilizersController],
  providers: [StabilizersService],
})
export class StabilizersModule {}
