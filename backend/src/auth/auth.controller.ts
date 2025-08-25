import { Body, Controller, Post, Get, Param, Req, HttpException, HttpStatus } from '@nestjs/common';
import { Throttle, SkipThrottle } from '@nestjs/throttler';
import { Request } from 'express';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { AntiAbuseService } from './services/anti-abuse.service';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly antiAbuseService: AntiAbuseService,
  ) {}

  @Post('register')
  @SkipThrottle()
  @Throttle({ 
    short: { limit: 5, ttl: 1000 },   // 5 registration attempts per second
    medium: { limit: 10, ttl: 10000 }, // 10 registration attempts per 10 seconds
    long: { limit: 15, ttl: 60000 }   // 15 registration attempts per minute
  })
  register(@Body() registerDto: RegisterDto, @Req() req: Request) {
    return this.authService.register(registerDto, req);
  }

  @Post('login')
  @SkipThrottle()
  @Throttle({ 
    short: { limit: 5, ttl: 1000 },   // 5 login attempts per second
    medium: { limit: 10, ttl: 10000 }, // 10 login attempts per 10 seconds
    long: { limit: 15, ttl: 60000 }   // 15 login attempts per minute
  })
  login(@Body() loginDto: LoginDto, @Req() req: Request) {
    return this.authService.login(loginDto, req);
  }

  @Get('verify/:email/:timestamp')
  @SkipThrottle()
  @Throttle({ 
    short: { limit: 2, ttl: 1000 },    // 2 verification attempts per second
    medium: { limit: 10, ttl: 10000 }, // 10 verification attempts per 10 seconds
    long: { limit: 30, ttl: 60000 }    // 30 verification attempts per minute
  })
  verifyEmail(@Param('email') email: string, @Param('timestamp') timestamp: string, @Req() req: Request) {
    const decodedEmail = decodeURIComponent(email);
    
    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(decodedEmail)) {
      return '<html><body><h1>❌ Invalid verification link</h1></body></html>';
    }
    
    // Basic timestamp validation (4 digits)
    if (!/^\d{4}$/.test(timestamp)) {
      return '<html><body><h1>❌ Invalid verification link</h1></body></html>';
    }
    
    // Check IP-only rate limiting: 5/minute → 12h ban
    if (!this.antiAbuseService.checkEmailVerification(req)) {
      return '<html><body><h1>⏱️ Too Many Attempts</h1><p>Too many verification attempts from this IP address. Please try again in 12 hours.</p></body></html>';
    }
    
    return this.authService.verifyEmailByEmail(decodedEmail, timestamp)
      .then(() => {
        this.antiAbuseService.recordEmailVerification(req, decodedEmail);
        return '<html><body><h1>✅ Email verified successfully!</h1><p>You can now close this tab.</p></body></html>';
      })
      .catch(() => '<html><body><h1>❌ Verification failed</h1><p>This link may be invalid or expired.</p></body></html>');
  }
}
