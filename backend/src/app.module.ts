import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { BuildsModule } from './builds/builds.module';
import { CasesModule } from './cases/cases.module';
import { PcbsModule } from './pcbs/pcbs.module';
import { PlatesModule } from './plates/plates.module';
import { StabilizersModule } from './stabilizers/stabilizers.module';
import { SwitchesModule } from './switches/switches.module';
import { KeycapsModule } from './keycaps/keycaps.module';

@Module({
  imports: [AuthModule, UsersModule, BuildsModule, CasesModule, PcbsModule, PlatesModule, StabilizersModule, SwitchesModule, KeycapsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
