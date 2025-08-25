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

// Mock AntiAbuseService for testing environment
const mockAntiAbuseService = {
  provide: AntiAbuseService,
  useValue: {
    checkSuccessfulRegistrations: () => true,
    recordSuccessfulRegistration: () => {},
    checkEmailLoginAttempt: () => true,
    markSuspicious: () => {},
    isSuspicious: () => false,
    logFailedRegistration: () => {},
    logFailedLogin: () => {},
    checkImageUpload: () => true,
    recordImageUpload: () => {},
    checkEmailVerification: () => true,
    recordEmailVerification: () => {},
    checkCommentCreation: () => true,
    recordCommentCreation: () => {},
    checkReporting: () => true,
    recordReport: () => {},
  },
};

@Module({
  imports: [
    PrismaModule,
    PassportModule,
    ConfigModule,
    EmailModule,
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
