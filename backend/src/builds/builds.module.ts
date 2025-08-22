import { Module } from '@nestjs/common';
import { BuildsService } from './builds.service';
import { BuildsController } from './builds.controller';
import { PrismaModule } from '../prisma/prisma.module';
import { CasesService } from '../cases/cases.service';
import { PcbsService } from '../pcbs/pcbs.service';
import { PlatesService } from '../plates/plates.service';
import { SwitchesService } from '../switches/switches.service';
import { KeycapsService } from '../keycaps/keycaps.service';
import { StabilizersService } from '../stabilizers/stabilizers.service';
import { ImagesModule } from '../images/images.module';

@Module({
  imports: [PrismaModule, ImagesModule],
  controllers: [BuildsController],
  providers: [
    BuildsService,
    CasesService,
    PcbsService,
    PlatesService,
    SwitchesService,
    KeycapsService,
    StabilizersService,
  ],
})
export class BuildsModule {}
