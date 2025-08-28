import { Injectable, Logger } from '@nestjs/common';
import { Request } from 'express';

interface RateLimitInfo {
  count: number;
  resetTime: number;
  blocked: boolean;
  metadata?: any;
}

@Injectable()
export class AntiAbuseService {
  private readonly logger = new Logger(AntiAbuseService.name);
  private readonly attempts = new Map<string, RateLimitInfo>();
  private readonly suspiciousIPs = new Set<string>();
  
  // Clean up old entries every 5 minutes
  private readonly cleanupInterval = setInterval(() => {
    this.cleanup();
  }, 5 * 60 * 1000);

  /**
   * Check if an IP has created too many successful accounts
   */
  checkSuccessfulRegistrations(req: Request): boolean {
    const ip = this.getClientIP(req);
    const key = `successful_reg:${ip}`;
    
    return this.checkRateLimit(key, {
      maxAttempts: 3,
      windowMs: 10 * 60 * 1000, // 10 minute
      blockDurationMs: 3 * 60 * 60 * 1000, // 3 hour block for account creation spam
    });
  }

  /**
   * Record a successful registration
   */
  recordSuccessfulRegistration(req: Request, email: string): void {
    const ip = this.getClientIP(req);
    this.logger.log(`Successful registration from ${ip} for email ${email}`);
    
    // This will count against the successful registration limit
    const key = `successful_reg:${ip}`;
    const now = Date.now();
    const info = this.attempts.get(key);

    if (!info) {
      this.attempts.set(key, {
        count: 1,
        resetTime: now + 10 * 60 * 1000, // 10 minute window
        blocked: false,
      });
    } else if (now < info.resetTime) {
      info.count++;
    } else {
      // Reset window
      this.attempts.set(key, {
        count: 1,
        resetTime: now + 10 * 60 * 1000,
        blocked: false,
      });
    }
  }

  /**
   * Check email-based login rate limit (more restrictive per email)
   */
  checkEmailLoginAttempt(email: string): boolean {
    const emailKey = `login:email:${email.toLowerCase()}`;
    return this.checkRateLimit(emailKey, {
      maxAttempts: 20,
      windowMs: 60 * 60 * 1000, // 1 hour
      blockDurationMs: 30 * 60 * 1000, // 30 minutes brute force block
    });
  }

  /**
   * Mark an IP as suspicious after failed attempts
   */
  markSuspicious(req: Request, reason: string): void {
    const ip = this.getClientIP(req);
    this.suspiciousIPs.add(ip);
    this.logger.warn(`Marked IP ${ip} as suspicious: ${reason}`);
    
    // Auto-remove after 30 minutes
    setTimeout(() => {
      this.suspiciousIPs.delete(ip);
    }, 30 * 60 * 1000);
  }

  /**
   * Check if an IP is marked as suspicious
   */
  isSuspicious(req: Request): boolean {
    const ip = this.getClientIP(req);
    return this.suspiciousIPs.has(ip);
  }

  /**
   * Log failed registration attempts for monitoring
   */
  logFailedRegistration(req: Request, email: string, reason: string): void {
    const ip = this.getClientIP(req);
    this.logger.warn(`Failed registration attempt from ${ip} for email ${email}: ${reason}`);
    
    // Track failed attempts for suspicious detection
    const key = `failed_reg:${ip}`;
    const now = Date.now();
    const attempts = this.attempts.get(key);
    
    if (!attempts) {
      this.attempts.set(key, {
        count: 1,
        resetTime: now + 60 * 60 * 1000, // 1 hour window for failed attempts
        blocked: false,
      });
    } else {
      attempts.count++;
    }
    
    // After 20 failed registrations in 1 hour, mark as suspicious
    const currentAttempts = this.attempts.get(key);
    if (currentAttempts && currentAttempts.count >= 20) {
      this.markSuspicious(req, 'Multiple failed registration attempts');
    }
  }

  /**
   * Log failed login attempts for monitoring
   */
  logFailedLogin(req: Request, email: string, reason: string): void {
    const ip = this.getClientIP(req);
    this.logger.warn(`Failed login attempt from ${ip} for email ${email}: ${reason}`);
  }

  /**
   * Check if user can upload images (rate limiting)
   */
  checkImageUpload(userId: number, req: Request): boolean {
    const ip = this.getClientIP(req);
    const userKey = `image_upload:user:${userId}`;
    const ipKey = `image_upload:ip:${ip}`;
    const userMonthlyKey = `image_upload_monthly:user:${userId}`;
    const ipMonthlyKey = `image_upload_monthly:ip:${ip}`;
    
    // Per-user limit: 200 upload attempts per 3 hours → 24 hour ban if violated
    const userAllowed = this.checkRateLimit(userKey, {
      maxAttempts: 200,
      windowMs: 3 * 60 * 60 * 1000, // 3 hours
      blockDurationMs: 24 * 60 * 60 * 1000, // 24 hour ban
    });
    
    // Per-IP limit: 300 upload attempts per 3 hours → 24 hour ban if violated
    const ipAllowed = this.checkRateLimit(ipKey, {
      maxAttempts: 300,
      windowMs: 3 * 60 * 60 * 1000, // 3 hours
      blockDurationMs: 24 * 60 * 60 * 1000, // 24 hour ban
    });
    
    // Monthly limits with longer bans
    // Per-user monthly limit: 1000 upload attempts per month → 7 day ban if violated
    const userMonthlyAllowed = this.checkRateLimit(userMonthlyKey, {
      maxAttempts: 1000,
      windowMs: 30 * 24 * 60 * 60 * 1000, // 30 days
      blockDurationMs: 7 * 24 * 60 * 60 * 1000, // 7 day ban
    });
    
    // Per-IP monthly limit: 1500 upload attempts per month → 7 day ban if violated
    const ipMonthlyAllowed = this.checkRateLimit(ipMonthlyKey, {
      maxAttempts: 1500,
      windowMs: 30 * 24 * 60 * 60 * 1000, // 30 days
      blockDurationMs: 7 * 24 * 60 * 60 * 1000, // 7 day ban
    });
    
    return userAllowed && ipAllowed && userMonthlyAllowed && ipMonthlyAllowed;
  }

  /**
   * Record a successful image upload
   */
  recordImageUpload(userId: number, req: Request, imageCount: number): void {
    const ip = this.getClientIP(req);
    this.logger.log(`User ${userId} uploaded ${imageCount} images from ${ip}`);
  }

  /**
   * NEW: Email verification - IP-only rate limiting
   * More than 5 attempts per minute from any IP → 12 hour ban
   */
  checkEmailVerification(req: Request): boolean {
    const ip = this.getClientIP(req);
    const ipKey = `email_verify:ip:${ip}`;
    
    return this.checkRateLimit(ipKey, {
      maxAttempts: 5,
      windowMs: 60 * 1000, // 1 minute
      blockDurationMs: 12 * 60 * 60 * 1000, // 12 hour ban
    });
  }

  /**
   * Record email verification attempt
   */
  recordEmailVerification(req: Request, email: string): void {
    const ip = this.getClientIP(req);
    this.logger.log(`Email verification attempt for ${email} from ${ip}`);
  }

  /**
   * NEW: Comment creation - Dual IP+User rate limiting
   * More than 10/minute OR 100/2hours OR 500/day → 12 hour ban
   */
  checkCommentCreation(userId: number, req: Request): boolean {
    const ip = this.getClientIP(req);
    
    // Check all limits for both user and IP
    const checks = [
      // User limits
      this.checkRateLimit(`comment_user_1min:${userId}`, {
        maxAttempts: 10,
        windowMs: 60 * 1000, // 1 minute
        blockDurationMs: 12 * 60 * 60 * 1000, // 12 hour ban
      }),
      this.checkRateLimit(`comment_user_2hr:${userId}`, {
        maxAttempts: 100,
        windowMs: 2 * 60 * 60 * 1000, // 2 hours
        blockDurationMs: 12 * 60 * 60 * 1000, // 12 hour ban
      }),
      this.checkRateLimit(`comment_user_1day:${userId}`, {
        maxAttempts: 500,
        windowMs: 24 * 60 * 60 * 1000, // 1 day
        blockDurationMs: 12 * 60 * 60 * 1000, // 12 hour ban
      }),
      // IP limits  
      this.checkRateLimit(`comment_ip_1min:${ip}`, {
        maxAttempts: 10,
        windowMs: 60 * 1000, // 1 minute
        blockDurationMs: 12 * 60 * 60 * 1000, // 12 hour ban
      }),
      this.checkRateLimit(`comment_ip_2hr:${ip}`, {
        maxAttempts: 100,
        windowMs: 2 * 60 * 60 * 1000, // 2 hours
        blockDurationMs: 12 * 60 * 60 * 1000, // 12 hour ban
      }),
      this.checkRateLimit(`comment_ip_1day:${ip}`, {
        maxAttempts: 500,
        windowMs: 24 * 60 * 60 * 1000, // 1 day
        blockDurationMs: 12 * 60 * 60 * 1000, // 12 hour ban
      }),
    ];
    
    return checks.every(check => check);
  }

  /**
   * Record comment creation
   */
  recordCommentCreation(userId: number, req: Request, content: string): void {
    const ip = this.getClientIP(req);
    this.logger.log(`User ${userId} created comment from ${ip} (length: ${content.length})`);
  }

  /**
   * NEW: Reporting - Dual IP+User aggregate rate limiting  
   * More than 15/minute OR 100/hour → 12 hour ban
   */
  checkReporting(userId: number, req: Request): boolean {
    const ip = this.getClientIP(req);
    
    // Check all limits for both user and IP
    const checks = [
      // User limits
      this.checkRateLimit(`report_user_1min:${userId}`, {
        maxAttempts: 15,
        windowMs: 60 * 1000, // 1 minute
        blockDurationMs: 12 * 60 * 60 * 1000, // 12 hour ban
      }),
      this.checkRateLimit(`report_user_1hr:${userId}`, {
        maxAttempts: 100,
        windowMs: 60 * 60 * 1000, // 1 hour
        blockDurationMs: 12 * 60 * 60 * 1000, // 12 hour ban
      }),
      // IP limits
      this.checkRateLimit(`report_ip_1min:${ip}`, {
        maxAttempts: 15,
        windowMs: 60 * 1000, // 1 minute
        blockDurationMs: 12 * 60 * 60 * 1000, // 12 hour ban
      }),
      this.checkRateLimit(`report_ip_1hr:${ip}`, {
        maxAttempts: 100,
        windowMs: 60 * 60 * 1000, // 1 hour
        blockDurationMs: 12 * 60 * 60 * 1000, // 12 hour ban
      }),
    ];
    
    return checks.every(check => check);
  }

  /**
   * Record report action (aggregate - doesn't distinguish between comment/user reports)
   */
  recordReport(userId: number, req: Request, targetType: 'comment' | 'user', targetId: number): void {
    const ip = this.getClientIP(req);
    this.logger.log(`User ${userId} reported ${targetType} ${targetId} from ${ip}`);
  }

  private checkRateLimit(key: string, options: {
    maxAttempts: number;
    windowMs: number;
    blockDurationMs: number;
  }): boolean {
    const now = Date.now();
    const info = this.attempts.get(key);

    if (!info) {
      // First attempt
      this.attempts.set(key, {
        count: 1,
        resetTime: now + options.windowMs,
        blocked: false,
      });
      return true;
    }

    // Check if we're in a blocked state
    if (info.blocked && now < info.resetTime) {
      return false;
    }

    // Reset if window has expired
    if (now >= info.resetTime) {
      this.attempts.set(key, {
        count: 1,
        resetTime: now + options.windowMs,
        blocked: false,
      });
      return true;
    }

    // Increment count
    info.count++;

    // Check if we've exceeded the limit
    if (info.count > options.maxAttempts) {
      info.blocked = true;
      info.resetTime = now + options.blockDurationMs;
      this.logger.warn(`Rate limit exceeded for key: ${key}. Blocked for ${options.blockDurationMs / 1000} seconds.`);
      return false;
    }

    return true;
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

  private cleanup(): void {
    const now = Date.now();
    let cleaned = 0;

    for (const [key, info] of this.attempts.entries()) {
      if (now >= info.resetTime && !info.blocked) {
        this.attempts.delete(key);
        cleaned++;
      }
    }

    if (cleaned > 0) {
      this.logger.debug(`Cleaned up ${cleaned} expired rate limit entries`);
    }
  }

  onModuleDestroy(): void {
    if (this.cleanupInterval) {
      clearInterval(this.cleanupInterval);
    }
  }
}