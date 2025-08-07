import { Body, Controller, Post, Req } from '@nestjs/common';
import { Throttle, SkipThrottle } from '@nestjs/throttler';
import { Request } from 'express';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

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
}
