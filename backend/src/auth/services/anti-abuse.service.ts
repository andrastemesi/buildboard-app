import { Injectable, Logger } from '@nestjs/common';
import { Request } from 'express';
import { RedisService } from '../../redis/redis.service';

interface RateLimitInfo {
  count: number;
  resetTime: number;
  blocked: boolean;
  metadata?: any;
}

@Injectable()
export class AntiAbuseService {
  private readonly logger = new Logger(AntiAbuseService.name);

  constructor(private readonly redisService: RedisService) {}

  /**
   * Check if an IP has created too many successful accounts
   * This atomically checks the limit AND increments the counter to record the attempt
   */
  async checkSuccessfulRegistrations(req: Request): Promise<boolean> {
    const ip = this.getClientIP(req);
    const key = `successful_reg:${ip}`;
    
    return await this.checkAndIncrementRateLimit(key, {
      maxAttempts: 3,
      windowMs: 10 * 60 * 1000, // 10 minute
      blockDurationMs: 3 * 60 * 60 * 1000, // 3 hour block for account creation spam
    });
  }

  /**
   * Record a successful registration
   * Note: The counter increment now happens in checkSuccessfulRegistrations()
   */
  async recordSuccessfulRegistration(req: Request, email: string): Promise<void> {
    const ip = this.getClientIP(req);
    this.logger.log(`Successful registration from ${ip} for email ${email}`);
    
    // Counter increment now happens in checkSuccessfulRegistrations()
    // This method now just logs the successful registration
  }

  /**
   * Check email-based login rate limit (more restrictive per email)
   * This atomically checks the limit AND increments the counter to record the attempt
   */
  async checkEmailLoginAttempt(email: string): Promise<boolean> {
    const emailKey = `login:email:${email.toLowerCase()}`;
    
    return await this.checkAndIncrementRateLimit(emailKey, {
      maxAttempts: 20,
      windowMs: 60 * 60 * 1000, // 1 hour
      blockDurationMs: 30 * 60 * 1000, // 30 minutes brute force block
    });
  }

  /**
   * Mark an IP as suspicious after failed attempts
   */
  async markSuspicious(req: Request, reason: string): Promise<void> {
    try {
      const ip = this.getClientIP(req);
      const key = `suspicious:${ip}`;
      await this.redisService.set(key, reason, 30 * 60); // 30 minutes TTL
      this.logger.warn(`Marked IP ${ip} as suspicious: ${reason}`);
    } catch (error) {
      this.logger.error(`Redis error in markSuspicious:`, error);
    }
  }

  /**
   * Check if an IP is marked as suspicious
   */
  async isSuspicious(req: Request): Promise<boolean> {
    try {
      const ip = this.getClientIP(req);
      const key = `suspicious:${ip}`;
      const result = await this.redisService.exists(key);
      return result === 1;
    } catch (error) {
      this.logger.error(`Redis error in isSuspicious:`, error);
      // Fail open - don't block if Redis is unavailable
      return false;
    }
  }

  /**
   * Log failed registration attempts for monitoring
   */
  async logFailedRegistration(req: Request, email: string, reason: string): Promise<void> {
    const ip = this.getClientIP(req);
    this.logger.warn(`Failed registration attempt from ${ip} for email ${email}: ${reason}`);
    
    // Track failed attempts for suspicious detection
    const key = `failed_reg:${ip}`;
    const count = await this.incrementCounter(key, 60 * 60); // 1 hour window
    
    // After 20 failed registrations in 1 hour, mark as suspicious
    if (count >= 20) {
      await this.markSuspicious(req, 'Multiple failed registration attempts');
    }
  }

  /**
   * Log failed login attempts for monitoring
   */
  async logFailedLogin(req: Request, email: string, reason: string): Promise<void> {
    const ip = this.getClientIP(req);
    this.logger.warn(`Failed login attempt from ${ip} for email ${email}: ${reason}`);
  }

  /**
   * Check long-term image upload limits (complementing NestJS throttler for burst protection)
   * NestJS handles: burst protection (2/sec, 10/10sec, 30/min)
   * Anti-abuse handles: long-term quotas and abuse detection
   */
  async checkImageUpload(userId: number, req: Request): Promise<boolean> {
    const ip = this.getClientIP(req);
    
    // Long-term quota limits only (burst protection handled by NestJS throttler)
    const checks = await Promise.all([
      // Per-user limit: 200 upload attempts per 3 hours → 24 hour ban if violated
      this.checkAndIncrementRateLimit(`image_upload:user:${userId}`, {
        maxAttempts: 200,
        windowMs: 3 * 60 * 60 * 1000, // 3 hours
        blockDurationMs: 24 * 60 * 60 * 1000, // 24 hour ban
      }),
      // Per-IP limit: 300 upload attempts per 3 hours → 24 hour ban if violated
      this.checkAndIncrementRateLimit(`image_upload:ip:${ip}`, {
        maxAttempts: 300,
        windowMs: 3 * 60 * 60 * 1000, // 3 hours
        blockDurationMs: 24 * 60 * 60 * 1000, // 24 hour ban
      }),
      // Per-user monthly limit: 1000 upload attempts per month → 7 day ban if violated
      this.checkAndIncrementRateLimit(`image_upload_monthly:user:${userId}`, {
        maxAttempts: 1000,
        windowMs: 30 * 24 * 60 * 60 * 1000, // 30 days
        blockDurationMs: 7 * 24 * 60 * 60 * 1000, // 7 day ban
      }),
    ]);
    
    return checks.every(check => check);
  }

  /**
   * Record a successful image upload (counters already incremented in checkImageUpload)
   */
  async recordImageUpload(userId: number, req: Request, imageCount: number): Promise<void> {
    const ip = this.getClientIP(req);
    this.logger.log(`User ${userId} uploaded ${imageCount} images from ${ip}`);
    // Note: Counters are already incremented atomically in checkImageUpload()
  }

  /**
   * Email verification - IP-only rate limiting
   * More than 5 attempts per minute from any IP → 12 hour ban
   * This atomically checks the limit AND increments the counter
   */
  async checkEmailVerification(req: Request): Promise<boolean> {
    const ip = this.getClientIP(req);
    const ipKey = `email_verify:ip:${ip}`;
    
    return await this.checkAndIncrementRateLimit(ipKey, {
      maxAttempts: 5,
      windowMs: 60 * 1000, // 1 minute
      blockDurationMs: 12 * 60 * 60 * 1000, // 12 hour ban
    });
  }

  /**
   * Record email verification attempt (counter already incremented in checkEmailVerification)
   */
  async recordEmailVerification(req: Request, email: string): Promise<void> {
    const ip = this.getClientIP(req);
    this.logger.log(`Email verification attempt for ${email} from ${ip}`);
    // Note: Counter is already incremented atomically in checkEmailVerification()
  }

  /**
   * Comment creation - Dual IP+User rate limiting
   * More than 10/minute OR 100/2hours OR 500/day → 12 hour ban
   * This atomically checks all limits AND increments counters
   */
  async checkCommentCreation(userId: number, req: Request): Promise<boolean> {
    const ip = this.getClientIP(req);
    
    // Check all limits atomically
    const checks = await Promise.all([
      // User limits
      this.checkAndIncrementRateLimit(`comment_user_1min:${userId}`, {
        maxAttempts: 10,
        windowMs: 60 * 1000, // 1 minute
        blockDurationMs: 12 * 60 * 60 * 1000, // 12 hour ban
      }),
      this.checkAndIncrementRateLimit(`comment_user_2hr:${userId}`, {
        maxAttempts: 100,
        windowMs: 2 * 60 * 60 * 1000, // 2 hours
        blockDurationMs: 12 * 60 * 60 * 1000, // 12 hour ban
      }),
      this.checkAndIncrementRateLimit(`comment_user_1day:${userId}`, {
        maxAttempts: 500,
        windowMs: 24 * 60 * 60 * 1000, // 1 day
        blockDurationMs: 12 * 60 * 60 * 1000, // 12 hour ban
      }),
      // IP limits  
      this.checkAndIncrementRateLimit(`comment_ip_1min:${ip}`, {
        maxAttempts: 10,
        windowMs: 60 * 1000, // 1 minute
        blockDurationMs: 12 * 60 * 60 * 1000, // 12 hour ban
      }),
      this.checkAndIncrementRateLimit(`comment_ip_2hr:${ip}`, {
        maxAttempts: 100,
        windowMs: 2 * 60 * 60 * 1000, // 2 hours
        blockDurationMs: 12 * 60 * 60 * 1000, // 12 hour ban
      }),
      this.checkAndIncrementRateLimit(`comment_ip_1day:${ip}`, {
        maxAttempts: 500,
        windowMs: 24 * 60 * 60 * 1000, // 1 day
        blockDurationMs: 12 * 60 * 60 * 1000, // 12 hour ban
      }),
    ]);
    
    return checks.every(check => check);
  }

  /**
   * Record comment creation (counters already incremented in checkCommentCreation)
   */
  async recordCommentCreation(userId: number, req: Request, content: string): Promise<void> {
    const ip = this.getClientIP(req);
    this.logger.log(`User ${userId} created comment from ${ip} (length: ${content.length})`);
    // Note: Counters are already incremented atomically in checkCommentCreation()
  }

  /**
   * Reporting - Dual IP+User aggregate rate limiting  
   * More than 15/minute OR 100/hour → 12 hour ban
   * This atomically checks all limits AND increments counters
   */
  async checkReporting(userId: number, req: Request): Promise<boolean> {
    const ip = this.getClientIP(req);
    
    // Check all limits atomically
    const checks = await Promise.all([
      // User limits
      this.checkAndIncrementRateLimit(`report_user_1min:${userId}`, {
        maxAttempts: 15,
        windowMs: 60 * 1000, // 1 minute
        blockDurationMs: 12 * 60 * 60 * 1000, // 12 hour ban
      }),
      this.checkAndIncrementRateLimit(`report_user_1hr:${userId}`, {
        maxAttempts: 100,
        windowMs: 60 * 60 * 1000, // 1 hour
        blockDurationMs: 12 * 60 * 60 * 1000, // 12 hour ban
      }),
      // IP limits
      this.checkAndIncrementRateLimit(`report_ip_1min:${ip}`, {
        maxAttempts: 15,
        windowMs: 60 * 1000, // 1 minute
        blockDurationMs: 12 * 60 * 60 * 1000, // 12 hour ban
      }),
      this.checkAndIncrementRateLimit(`report_ip_1hr:${ip}`, {
        maxAttempts: 100,
        windowMs: 60 * 60 * 1000, // 1 hour
        blockDurationMs: 12 * 60 * 60 * 1000, // 12 hour ban
      }),
    ]);
    
    return checks.every(check => check);
  }

  /**
   * Record report action (counters already incremented in checkReporting)
   */
  async recordReport(userId: number, req: Request, targetType: 'comment' | 'user', targetId: number): Promise<void> {
    const ip = this.getClientIP(req);
    this.logger.log(`User ${userId} reported ${targetType} ${targetId} from ${ip}`);
    // Note: Counters are already incremented atomically in checkReporting()
  }

  /**
   * Atomically check rate limit and increment counter if allowed
   * This prevents race conditions by combining check and increment in a single Redis operation
   */
  private async checkAndIncrementRateLimit(key: string, options: {
    maxAttempts: number;
    windowMs: number;
    blockDurationMs: number;
  }): Promise<boolean> {
    try {
      const client = await this.redisService.getClient();
      const windowSeconds = Math.floor(options.windowMs / 1000);
      const blockDurationSeconds = Math.floor(options.blockDurationMs / 1000);
      const blockKey = `block:${key}`;

      // Lua script for atomic check and increment
      // This prevents race conditions by doing everything in one atomic operation
      const luaScript = `
        local key = KEYS[1]
        local blockKey = KEYS[2]
        local maxAttempts = tonumber(ARGV[1])
        local windowSeconds = tonumber(ARGV[2])
        local blockDurationSeconds = tonumber(ARGV[3])
        
        -- Check if currently blocked
        if redis.call('EXISTS', blockKey) == 1 then
          return 0  -- blocked
        end
        
        -- Get current count
        local current = redis.call('GET', key)
        if current == false then
          current = 0
        else
          current = tonumber(current)
        end
        
        -- If at or over limit, set block and return blocked
        if current >= maxAttempts then
          redis.call('SETEX', blockKey, blockDurationSeconds, '1')
          return 0  -- blocked
        end
        
        -- Increment counter with TTL (only set TTL if key doesn't exist)
        if redis.call('EXISTS', key) == 0 then
          redis.call('SETEX', key, windowSeconds, 1)
        else
          redis.call('INCR', key)
        end
        
        return 1  -- allowed
      `;

      const result = await client.eval(luaScript, 2, key, blockKey, options.maxAttempts, windowSeconds, blockDurationSeconds) as number;
      
      if (result === 0) {
        this.logger.warn(`Rate limit exceeded for key: ${key}. Blocked for ${blockDurationSeconds} seconds.`);
        return false;
      }
      
      return true;
    } catch (error) {
      this.logger.error(`Redis error in checkAndIncrementRateLimit for key ${key}:`, error);
      // Fail open - allow the request if Redis is unavailable
      return true;
    }
  }

  private getClientIP(req: Request): string {
    // Cloudflare provides real IP in CF-Connecting-IP header
    const cfIP = req.headers['cf-connecting-ip'] as string;
    if (cfIP) return cfIP;
    
    // Fallback for other proxies - extract first IP from comma-separated list
    const forwarded = req.headers['x-forwarded-for'] as string;
    if (forwarded) {
      return forwarded.split(',')[0].trim();
    }
    
    return (
      req.headers['x-real-ip'] as string ||
      req.connection?.remoteAddress ||
      req.socket?.remoteAddress ||
      req.ip ||
      'unknown'
    );
  }

  /**
   * Simple increment for failed attempt logging (doesn't need rate limiting logic)
   */
  private async incrementCounter(key: string, windowSeconds: number): Promise<number> {
    try {
      const client = await this.redisService.getClient();
      
      // Lua script to increment without resetting TTL
      const luaScript = `
        local key = KEYS[1]
        local windowSeconds = tonumber(ARGV[1])
        
        if redis.call('EXISTS', key) == 0 then
          return redis.call('SETEX', key, windowSeconds, 1)
        else
          return redis.call('INCR', key)
        end
      `;
      
      const count = await client.eval(luaScript, 1, key, windowSeconds) as number;
      return count || 1;
    } catch (error) {
      this.logger.error(`Redis error in incrementCounter for key ${key}:`, error);
      return 1;
    }
  }
}