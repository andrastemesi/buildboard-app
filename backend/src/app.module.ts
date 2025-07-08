import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { BuildsModule } from './builds/builds.module';
import { CasesModule } from './cases/cases.module';
import { PcbsModule } from './pcbs/pcbs.module';

@Module({
  imports: [AuthModule, UsersModule, BuildsModule, CasesModule, PcbsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
