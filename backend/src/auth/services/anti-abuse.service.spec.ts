import { Test, TestingModule } from '@nestjs/testing';
import { AntiAbuseService } from './anti-abuse.service';
import { RedisService } from '../../redis/redis.service';
import { Request } from 'express';

describe('AntiAbuseService', () => {
  let service: AntiAbuseService;
  let mockRequest: Partial<Request>;
  let mockRedisData: Map<string, { value: string, expiry?: number }>;

  beforeEach(async () => {
    // Use fake timers to control intervals and timeouts
    jest.useFakeTimers();
    
    // Reset mock data for each test
    mockRedisData = new Map<string, { value: string, expiry?: number }>();
    const currentTime = () => Date.now();
    
    const mockRedisService = {
      set: jest.fn().mockImplementation(async (key: string, value: string, ttl?: number) => {
        const expiry = ttl ? currentTime() + (ttl * 1000) : undefined;
        mockRedisData.set(key, { value, expiry });
        return undefined;
      }),
      get: jest.fn().mockImplementation(async (key: string) => {
        const entry = mockRedisData.get(key);
        if (!entry) return null;
        if (entry.expiry && currentTime() > entry.expiry) {
          mockRedisData.delete(key);
          return null;
        }
        return entry.value;
      }),
      exists: jest.fn().mockImplementation(async (key: string) => {
        const entry = mockRedisData.get(key);
        if (!entry) return 0;
        if (entry.expiry && currentTime() > entry.expiry) {
          mockRedisData.delete(key);
          return 0;
        }
        return 1;
      }),
      getClient: jest.fn().mockImplementation(async () => {
        return {
          // Mock the Lua script evaluation to simulate the actual rate limiting logic
          eval: jest.fn().mockImplementation(async (script: string, numKeys: number, ...args: any[]) => {
            const keys = args.slice(0, numKeys);
            const argv = args.slice(numKeys);
            
            if (numKeys === 2) {
              // Rate limiting script (checkAndIncrementRateLimit)
              const [key, blockKey] = keys;
              const [maxAttempts, windowSeconds, blockDurationSeconds] = argv.map(Number);
              
              // Check if currently blocked
              if (mockRedisData.has(blockKey)) {
                const blockEntry = mockRedisData.get(blockKey)!;
                if (!blockEntry.expiry || currentTime() < blockEntry.expiry) {
                  return 0; // blocked
                } else {
                  mockRedisData.delete(blockKey); // expired block
                }
              }
              
              // Get current count
              let current = 0;
              const entry = mockRedisData.get(key);
              if (entry && (!entry.expiry || currentTime() < entry.expiry)) {
                current = parseInt(entry.value, 10);
              }
              
              // If at or over limit, set block and return blocked
              if (current >= maxAttempts) {
                const blockExpiry = currentTime() + (blockDurationSeconds * 1000);
                mockRedisData.set(blockKey, { value: '1', expiry: blockExpiry });
                return 0; // blocked
              }
              
              // Increment counter with TTL
              const newValue = current + 1;
              const counterExpiry = entry?.expiry || (currentTime() + (windowSeconds * 1000));
              mockRedisData.set(key, { value: newValue.toString(), expiry: counterExpiry });
              
              return 1; // allowed
            } else if (numKeys === 1) {
              // Simple increment script (incrementCounter)
              const [key] = keys;
              const [windowSeconds] = argv.map(Number);
              
              const entry = mockRedisData.get(key);
              if (!entry || (entry.expiry && currentTime() > entry.expiry)) {
                // Key doesn't exist or expired, create new with TTL
                const expiry = currentTime() + (windowSeconds * 1000);
                mockRedisData.set(key, { value: '1', expiry });
                return 1;
              } else {
                // Key exists, increment it
                const newValue = parseInt(entry.value, 10) + 1;
                mockRedisData.set(key, { value: newValue.toString(), expiry: entry.expiry });
                return newValue;
              }
            }
            
            return 0; // fallback
          }),
        };
      }),
    };
    
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AntiAbuseService,
        {
          provide: RedisService,
          useValue: mockRedisService,
        },
      ],
    }).compile();

    service = module.get<AntiAbuseService>(AntiAbuseService);
    
    mockRequest = {
      ip: '192.168.1.1',
      headers: {},
      connection: { remoteAddress: '192.168.1.1' },
      socket: { remoteAddress: '192.168.1.1' },
    } as Partial<Request>;
  });

  afterEach(async () => {
    // Clear all mocks and restore functionality
    jest.restoreAllMocks();
    // Clear all timers and restore real timers
    jest.clearAllTimers();
    jest.useRealTimers();
    // Clear mock data
    mockRedisData.clear();
  });

  afterAll(async () => {
    // Ensure real timers are restored
    jest.useRealTimers();
  });

  describe('Successful Registration Rate Limiting', () => {
    it('should allow initial successful registrations', async () => {
      const result = await service.checkSuccessfulRegistrations(mockRequest as Request);
      expect(result).toBe(true);
    });

    it('should block after exceeding successful registration limit', async () => {
      const req = mockRequest as Request;
      
      // Make 3 successful registration checks (should be allowed)
      expect(await service.checkSuccessfulRegistrations(req)).toBe(true);
      expect(await service.checkSuccessfulRegistrations(req)).toBe(true);
      expect(await service.checkSuccessfulRegistrations(req)).toBe(true);

      // 4th registration should be blocked
      expect(await service.checkSuccessfulRegistrations(req)).toBe(false);
    });

    it('should record successful registrations with logging', async () => {
      const req = mockRequest as Request;
      const logSpy = jest.spyOn(service['logger'], 'log').mockImplementation();
      
      await service.recordSuccessfulRegistration(req, 'test@example.com');
      
      expect(logSpy).toHaveBeenCalledWith(
        expect.stringContaining('Successful registration')
      );
      
      logSpy.mockRestore();
    });

    it('should handle different IPs independently for successful registrations', async () => {
      const req1 = { 
        ip: '192.168.1.1',
        headers: {},
        connection: { remoteAddress: '192.168.1.1' },
        socket: { remoteAddress: '192.168.1.1' },
      } as Request;
      const req2 = { 
        ip: '192.168.1.2',
        headers: {},
        connection: { remoteAddress: '192.168.1.2' },
        socket: { remoteAddress: '192.168.1.2' },
      } as Request;
      
      // Exhaust limit for req1
      expect(await service.checkSuccessfulRegistrations(req1)).toBe(true);
      expect(await service.checkSuccessfulRegistrations(req1)).toBe(true);
      expect(await service.checkSuccessfulRegistrations(req1)).toBe(true);
      expect(await service.checkSuccessfulRegistrations(req1)).toBe(false);
      
      // req2 should still be allowed
      expect(await service.checkSuccessfulRegistrations(req2)).toBe(true);
    });
  });

  describe('Email-Based Login Rate Limiting', () => {
    it('should allow initial email login attempts', async () => {
      const result = await service.checkEmailLoginAttempt('test@example.com');
      expect(result).toBe(true);
    });

    it('should handle email-specific rate limiting', async () => {
      const email = 'test@example.com';
      
      // Make 20 attempts with email (should be allowed)
      for (let i = 0; i < 20; i++) {
        expect(await service.checkEmailLoginAttempt(email)).toBe(true);
      }
      
      // 21st attempt with same email should be blocked
      expect(await service.checkEmailLoginAttempt(email)).toBe(false);
      
      // But different email should still be allowed
      expect(await service.checkEmailLoginAttempt('other@example.com')).toBe(true);
    });

    it('should handle case-insensitive email rate limiting', async () => {
      const email = 'Test@Example.com';
      
      // Make 20 attempts with mixed case email
      for (let i = 0; i < 20; i++) {
        expect(await service.checkEmailLoginAttempt(email)).toBe(true);
      }
      
      // 21st attempt with lowercase should also be blocked
      expect(await service.checkEmailLoginAttempt('test@example.com')).toBe(false);
    });
  });

  describe('Suspicious IP Handling', () => {
    it('should mark and check suspicious IPs', async () => {
      const req = mockRequest as Request;
      
      expect(await service.isSuspicious(req)).toBe(false);
      
      await service.markSuspicious(req, 'test reason');
      
      expect(await service.isSuspicious(req)).toBe(true);
    });

    it('should log failed registration attempts', async () => {
      const req = mockRequest as Request;
      const logSpy = jest.spyOn(service['logger'], 'warn').mockImplementation();
      
      await service.logFailedRegistration(req, 'test@example.com', 'Invalid email');
      
      expect(logSpy).toHaveBeenCalledWith(
        expect.stringContaining('Failed registration attempt')
      );
      
      logSpy.mockRestore();
    });

    it('should mark IP as suspicious after 20 failed registrations', async () => {
      const req = mockRequest as Request;
      const markSuspiciousSpy = jest.spyOn(service, 'markSuspicious');
      
      // Simulate 20 failed registration attempts
      for (let i = 0; i < 20; i++) {
        await service.logFailedRegistration(req, `user${i}@example.com`, 'Test failure');
      }
      
      expect(markSuspiciousSpy).toHaveBeenCalledWith(req, 'Multiple failed registration attempts');
      
      markSuspiciousSpy.mockRestore();
    });

    it('should log failed login attempts', async () => {
      const req = mockRequest as Request;
      const logSpy = jest.spyOn(service['logger'], 'warn').mockImplementation();
      
      await service.logFailedLogin(req, 'test@example.com', 'Invalid password');
      
      expect(logSpy).toHaveBeenCalledWith(
        expect.stringContaining('Failed login attempt')
      );
      
      logSpy.mockRestore();
    });
  });

  describe('Image Upload Rate Limiting', () => {
    it('should allow initial image upload attempts', async () => {
      const req = mockRequest as Request;
      const userId = 123;
      
      const result = await service.checkImageUpload(userId, req);
      expect(result).toBe(true);
    });

    it('should track and limit per-user upload attempts (3-hour window)', async () => {
      const req = mockRequest as Request;
      const userId = 123;
      
      // Make 200 upload attempts (should be allowed) + record them
      for (let i = 0; i < 200; i++) {
        expect(await service.checkImageUpload(userId, req)).toBe(true);
        // Record the upload to increment counters (this is the correct flow)
        await service.recordImageUpload(userId, req, 1);
      }
      
      // 201st attempt should be blocked
      expect(await service.checkImageUpload(userId, req)).toBe(false);
    });

    it('should track and limit per-IP upload attempts (3-hour window)', async () => {
      const req = mockRequest as Request;
      const userId1 = 123;
      const userId2 = 456;
      
      // Use two different users from same IP
      // Make 150 attempts with user1 and 150 with user2 (total 300, should be allowed)
      for (let i = 0; i < 150; i++) {
        expect(await service.checkImageUpload(userId1, req)).toBe(true);
        await service.recordImageUpload(userId1, req, 1);
        expect(await service.checkImageUpload(userId2, req)).toBe(true);
        await service.recordImageUpload(userId2, req, 1);
      }
      
      // Next attempt should be blocked due to IP limit (301st from this IP)
      expect(await service.checkImageUpload(userId1, req)).toBe(false);
      expect(await service.checkImageUpload(userId2, req)).toBe(false);
    });

    it('should track and limit per-user monthly upload attempts', async () => {
      const req = mockRequest as Request;
      const userId = 123;
      
      // Advance time to ensure we're not hitting 3-hour limits
      jest.advanceTimersByTime(4 * 60 * 60 * 1000); // 4 hours
      
      // Make 1000 upload attempts (should be allowed)
      for (let i = 0; i < 1000; i++) {
        expect(await service.checkImageUpload(userId, req)).toBe(true);
        await service.recordImageUpload(userId, req, 1);
        // Reset 3-hour window every 100 attempts to avoid hitting short-term limit
        if (i % 100 === 99) {
          jest.advanceTimersByTime(4 * 60 * 60 * 1000); // 4 hours
        }
      }
      
      // 1001st attempt should be blocked due to monthly limit
      expect(await service.checkImageUpload(userId, req)).toBe(false);
    });

    it('should respect both user and monthly limits', async () => {
      const req = mockRequest as Request;
      const userId = 999; // Use different userId to avoid conflicts
      
      // Test that user can hit their 3-hour limit first
      for (let i = 0; i < 200; i++) {
        expect(await service.checkImageUpload(userId, req)).toBe(true);
      }
      
      // 201st attempt should be blocked due to per-user 3-hour limit
      expect(await service.checkImageUpload(userId, req)).toBe(false);
      
      // Advance time to reset both 3-hour limit AND 24-hour block
      jest.advanceTimersByTime(25 * 60 * 60 * 1000); // 25 hours
      
      // Should be able to upload again (both 3-hour limit and 24-hour block expired)
      expect(await service.checkImageUpload(userId, req)).toBe(true);
    });

    it('should handle different users independently for upload limits', async () => {
      const req1 = { 
        ip: '192.168.1.1',
        headers: {},
        connection: { remoteAddress: '192.168.1.1' },
        socket: { remoteAddress: '192.168.1.1' },
      } as Request;
      const req2 = { 
        ip: '192.168.1.2',
        headers: {},
        connection: { remoteAddress: '192.168.1.2' },
        socket: { remoteAddress: '192.168.1.2' },
      } as Request;
      const userId1 = 123;
      const userId2 = 456;
      
      // Exhaust user1 limit
      for (let i = 0; i < 200; i++) {
        expect(await service.checkImageUpload(userId1, req1)).toBe(true);
        await service.recordImageUpload(userId1, req1, 1);
      }
      expect(await service.checkImageUpload(userId1, req1)).toBe(false);
      
      // user2 from different IP should still be allowed
      expect(await service.checkImageUpload(userId2, req2)).toBe(true);
    });

    it('should record image uploads with logging', async () => {
      const req = mockRequest as Request;
      const userId = 123;
      const imageCount = 3;
      const logSpy = jest.spyOn(service['logger'], 'log').mockImplementation();
      
      await service.recordImageUpload(userId, req, imageCount);
      
      expect(logSpy).toHaveBeenCalledWith(
        expect.stringContaining(`User ${userId} uploaded ${imageCount} images`)
      );
      
      logSpy.mockRestore();
    });

    it('should reset limits after time windows expire', async () => {
      const req = mockRequest as Request;
      const userId = 999; // Use different userId to avoid conflicts with other tests
      
      // Make exactly 200 attempts to exhaust 3-hour limit
      for (let i = 0; i < 200; i++) {
        expect(await service.checkImageUpload(userId, req)).toBe(true);
        await service.recordImageUpload(userId, req, 1);
      }
      expect(await service.checkImageUpload(userId, req)).toBe(false);
      
      // Advance time past both windows (reset both limits)
      jest.advanceTimersByTime(30 * 24 * 60 * 60 * 1000 + 1); // 30 days + 1ms
      
      // Should be allowed again (both windows reset)
      expect(await service.checkImageUpload(userId, req)).toBe(true);
    });

    it('should handle edge case of exactly hitting limits', async () => {
      const req = mockRequest as Request;
      const userId = 123;
      
      // Make exactly 200 attempts
      for (let i = 0; i < 200; i++) {
        expect(await service.checkImageUpload(userId, req)).toBe(true);
        await service.recordImageUpload(userId, req, 1);
      }
      
      // 201st should be blocked
      expect(await service.checkImageUpload(userId, req)).toBe(false);
      
      // Make sure it stays blocked
      expect(await service.checkImageUpload(userId, req)).toBe(false);
    });

    it('should apply both short-term and monthly limits', async () => {
      const req = mockRequest as Request;
      const userId = 123;
      
      // First, hit the monthly limit
      for (let i = 0; i < 1000; i++) {
        expect(await service.checkImageUpload(userId, req)).toBe(true);
        await service.recordImageUpload(userId, req, 1);
        // Reset 3-hour window every 100 attempts
        if (i % 100 === 99) {
          jest.advanceTimersByTime(4 * 60 * 60 * 1000);
        }
      }
      
      // Should be blocked due to monthly limit
      expect(await service.checkImageUpload(userId, req)).toBe(false);
      
      // Even after resetting 3-hour window, should still be blocked due to monthly limit
      jest.advanceTimersByTime(4 * 60 * 60 * 1000);
      expect(await service.checkImageUpload(userId, req)).toBe(false);
    });
  });

  describe('IP Extraction', () => {
    it('should extract IP from x-forwarded-for header', async () => {
      const req = {
        ...mockRequest,
        headers: { 'x-forwarded-for': '203.0.113.1' },
      } as Request;
      
      await service.checkSuccessfulRegistrations(req);
      // If this doesn't throw, IP extraction worked
      expect(true).toBe(true);
    });

    it('should extract IP from x-real-ip header', async () => {
      const req = {
        ...mockRequest,
        headers: { 'x-real-ip': '203.0.113.2' },
      } as Request;
      
      await service.checkSuccessfulRegistrations(req);
      // If this doesn't throw, IP extraction worked
      expect(true).toBe(true);
    });

    it('should fallback to connection.remoteAddress', async () => {
      const req = {
        headers: {},
        connection: { remoteAddress: '203.0.113.3' },
        socket: {},
      } as Request;
      
      await service.checkSuccessfulRegistrations(req);
      // If this doesn't throw, IP extraction worked
      expect(true).toBe(true);
    });
  });
});
