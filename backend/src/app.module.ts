import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { BuildsModule } from './builds/builds.module';

@Module({
  imports: [AuthModule, UsersModule, BuildsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
