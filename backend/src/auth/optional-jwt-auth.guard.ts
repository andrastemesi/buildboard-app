import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class OptionalJwtAuthGuard extends AuthGuard('jwt') {
  // Override handleRequest to not throw errors for missing/invalid tokens
  handleRequest(err: any, user: any) {
    // If there's a user, return it. If not, return null (don't throw error)
    return user || null;
  }
}