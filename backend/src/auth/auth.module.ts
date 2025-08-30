import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { PrismaModule } from '../prisma/prisma.module';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtStrategy } from './jwt.strategy';
import { UsernameGeneratorService } from '../utils/username-generator.service';
import { AntiAbuseService } from './services/anti-abuse.service';
import { EmailModule } from '../email/email.module';
import { EmailNormalizerService } from '../utils/email-normalizer.service';
import { RedisModule } from '../redis/redis.module';

// Mock AntiAbuseService for testing environment
const mockAntiAbuseService = {
  provide: AntiAbuseService,
  useValue: {
    checkSuccessfulRegistrations: () => Promise.resolve(true),
    recordSuccessfulRegistration: () => Promise.resolve(),
    checkEmailLoginAttempt: () => Promise.resolve(true),
    markSuspicious: () => Promise.resolve(),
    isSuspicious: () => Promise.resolve(false),
    logFailedRegistration: () => Promise.resolve(),
    logFailedLogin: () => Promise.resolve(),
    checkImageUpload: () => Promise.resolve(true),
    recordImageUpload: () => Promise.resolve(),
    checkEmailVerification: () => Promise.resolve(true),
    recordEmailVerification: () => Promise.resolve(),
    checkCommentCreation: () => Promise.resolve(true),
    recordCommentCreation: () => Promise.resolve(),
    checkReporting: () => Promise.resolve(true),
    recordReport: () => Promise.resolve(),
  },
};

@Module({
  imports: [
    PrismaModule,
    PassportModule,
    ConfigModule,
    EmailModule,
    RedisModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => ({
        secret: configService.get<string>('JWT_SECRET'),
        signOptions: { expiresIn: '5d' },
      }),
    }),
  ],
  controllers: [AuthController],
  providers: [
    AuthService, 
    JwtStrategy, 
    UsernameGeneratorService,
    EmailNormalizerService,
    // Conditionally provide the real or mock AntiAbuseService
    process.env.NODE_ENV === 'test' ? mockAntiAbuseService : AntiAbuseService,
  ],
  exports: [AntiAbuseService],
})
export class AuthModule {}
