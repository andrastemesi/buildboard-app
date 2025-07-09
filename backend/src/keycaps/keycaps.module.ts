import { Module } from '@nestjs/common';
import { KeycapsService } from './keycaps.service';
import { KeycapsController } from './keycaps.controller';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [KeycapsController],
  providers: [KeycapsService],
})
export class KeycapsModule {}
