import { Module } from '@nestjs/common';
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';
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
  imports: [
    // Reasonable global rate limiting
    ThrottlerModule.forRoot([
      {
        name: 'short',
        ttl: 1000, // 1 second
        limit: 10, // 10 requests per second
      },
      {
        name: 'medium',
        ttl: 10000, // 10 seconds
        limit: 50, // 50 requests per 10 seconds
      },
      {
        name: 'long',
        ttl: 60000, // 1 minute
        limit: 300, // 300 requests per minute
      },
    ]),
    AuthModule, 
    UsersModule, 
    BuildsModule, 
    CasesModule, 
    PcbsModule, 
    PlatesModule, 
    StabilizersModule, 
    SwitchesModule, 
    KeycapsModule
  ],
  controllers: [AppController],
  providers: [
    AppService,
    // Apply throttling globally
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
  ],
})
export class AppModule {}
