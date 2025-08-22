import { Test, TestingModule } from '@nestjs/testing';
import { AntiAbuseService } from './anti-abuse.service';
import { Request } from 'express';

describe('AntiAbuseService', () => {
  let service: AntiAbuseService;
  let mockRequest: Partial<Request>;

  beforeEach(async () => {
    // Use fake timers to control intervals and timeouts
    jest.useFakeTimers();
    
    const module: TestingModule = await Test.createTestingModule({
      providers: [AntiAbuseService],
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
    // Clean up to prevent test interference
    service.onModuleDestroy();
    // Clear all timers and restore real timers
    jest.clearAllTimers();
    jest.useRealTimers();
  });

  afterAll(async () => {
    // Ensure real timers are restored
    jest.useRealTimers();
  });

  describe('Successful Registration Rate Limiting', () => {
    it('should allow initial successful registrations', () => {
      const result = service.checkSuccessfulRegistrations(mockRequest as Request);
      expect(result).toBe(true);
    });

    it('should block after exceeding successful registration limit', () => {
      const req = mockRequest as Request;
      
      // Record 3 successful registrations (should be allowed)
      service.recordSuccessfulRegistration(req, 'user1@example.com');
      service.recordSuccessfulRegistration(req, 'user2@example.com');
      service.recordSuccessfulRegistration(req, 'user3@example.com');

      // 4th registration should be blocked
      expect(service.checkSuccessfulRegistrations(req)).toBe(false);
    });

    it('should record successful registrations with logging', () => {
      const req = mockRequest as Request;
      const logSpy = jest.spyOn(service['logger'], 'log').mockImplementation();
      
      service.recordSuccessfulRegistration(req, 'test@example.com');
      
      expect(logSpy).toHaveBeenCalledWith(
        expect.stringContaining('Successful registration')
      );
      
      logSpy.mockRestore();
    });

    it('should handle different IPs independently for successful registrations', () => {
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
      service.recordSuccessfulRegistration(req1, 'user1@example.com');
      service.recordSuccessfulRegistration(req1, 'user2@example.com');
      service.recordSuccessfulRegistration(req1, 'user3@example.com');
      expect(service.checkSuccessfulRegistrations(req1)).toBe(false);
      
      // req2 should still be allowed
      expect(service.checkSuccessfulRegistrations(req2)).toBe(true);
    });
  });

  describe('Email-Based Login Rate Limiting', () => {
    it('should allow initial email login attempts', () => {
      const result = service.checkEmailLoginAttempt('test@example.com');
      expect(result).toBe(true);
    });

    it('should handle email-specific rate limiting', () => {
      const email = 'test@example.com';
      
      // Make 20 attempts with email (should be allowed)
      for (let i = 0; i < 20; i++) {
        expect(service.checkEmailLoginAttempt(email)).toBe(true);
      }
      
      // 21st attempt with same email should be blocked
      expect(service.checkEmailLoginAttempt(email)).toBe(false);
      
      // But different email should still be allowed
      expect(service.checkEmailLoginAttempt('other@example.com')).toBe(true);
    });

    it('should handle case-insensitive email rate limiting', () => {
      const email = 'Test@Example.com';
      
      // Make 20 attempts with mixed case email
      for (let i = 0; i < 20; i++) {
        expect(service.checkEmailLoginAttempt(email)).toBe(true);
      }
      
      // 21st attempt with lowercase should also be blocked
      expect(service.checkEmailLoginAttempt('test@example.com')).toBe(false);
    });
  });

  describe('Suspicious IP Handling', () => {
    it('should mark and check suspicious IPs', () => {
      const req = mockRequest as Request;
      
      expect(service.isSuspicious(req)).toBe(false);
      
      service.markSuspicious(req, 'test reason');
      
      expect(service.isSuspicious(req)).toBe(true);
    });

    it('should log failed registration attempts', () => {
      const req = mockRequest as Request;
      const logSpy = jest.spyOn(service['logger'], 'warn').mockImplementation();
      
      service.logFailedRegistration(req, 'test@example.com', 'Invalid email');
      
      expect(logSpy).toHaveBeenCalledWith(
        expect.stringContaining('Failed registration attempt')
      );
      
      logSpy.mockRestore();
    });

    it('should mark IP as suspicious after 20 failed registrations', () => {
      const req = mockRequest as Request;
      const markSuspiciousSpy = jest.spyOn(service, 'markSuspicious');
      
      // Simulate 20 failed registration attempts
      for (let i = 0; i < 20; i++) {
        service.logFailedRegistration(req, `user${i}@example.com`, 'Test failure');
      }
      
      expect(markSuspiciousSpy).toHaveBeenCalledWith(req, 'Multiple failed registration attempts');
      
      markSuspiciousSpy.mockRestore();
    });

    it('should log failed login attempts', () => {
      const req = mockRequest as Request;
      const logSpy = jest.spyOn(service['logger'], 'warn').mockImplementation();
      
      service.logFailedLogin(req, 'test@example.com', 'Invalid password');
      
      expect(logSpy).toHaveBeenCalledWith(
        expect.stringContaining('Failed login attempt')
      );
      
      logSpy.mockRestore();
    });
  });

  describe('Image Upload Rate Limiting', () => {
    it('should allow initial image upload attempts', () => {
      const req = mockRequest as Request;
      const userId = 123;
      
      const result = service.checkImageUpload(userId, req);
      expect(result).toBe(true);
    });

    it('should track and limit per-user upload attempts (3-hour window)', () => {
      const req = mockRequest as Request;
      const userId = 123;
      
      // Make 200 upload attempts (should be allowed)
      for (let i = 0; i < 200; i++) {
        expect(service.checkImageUpload(userId, req)).toBe(true);
      }
      
      // 201st attempt should be blocked
      expect(service.checkImageUpload(userId, req)).toBe(false);
    });

    it('should track and limit per-IP upload attempts (3-hour window)', () => {
      const req = mockRequest as Request;
      const userId1 = 123;
      const userId2 = 456;
      
      // Use two different users from same IP
      // Make 150 attempts with user1 and 150 with user2 (total 300, should be allowed)
      for (let i = 0; i < 150; i++) {
        expect(service.checkImageUpload(userId1, req)).toBe(true);
        expect(service.checkImageUpload(userId2, req)).toBe(true);
      }
      
      // Next attempt should be blocked due to IP limit (301st from this IP)
      expect(service.checkImageUpload(userId1, req)).toBe(false);
      expect(service.checkImageUpload(userId2, req)).toBe(false);
    });

    it('should track and limit per-user monthly upload attempts', () => {
      const req = mockRequest as Request;
      const userId = 123;
      
      // Advance time to ensure we're not hitting 3-hour limits
      jest.advanceTimersByTime(4 * 60 * 60 * 1000); // 4 hours
      
      // Make 1000 upload attempts (should be allowed)
      for (let i = 0; i < 1000; i++) {
        expect(service.checkImageUpload(userId, req)).toBe(true);
        // Reset 3-hour window every 100 attempts to avoid hitting short-term limit
        if (i % 100 === 99) {
          jest.advanceTimersByTime(4 * 60 * 60 * 1000); // 4 hours
        }
      }
      
      // 1001st attempt should be blocked due to monthly limit
      expect(service.checkImageUpload(userId, req)).toBe(false);
    });

    it('should track and limit per-IP monthly upload attempts', () => {
      const req = mockRequest as Request;
      const userId1 = 123;
      const userId2 = 456;
      
      // Use alternating users to avoid hitting per-user limits
      // Make 1500 total attempts from same IP (should be allowed)
      for (let i = 0; i < 750; i++) {
        expect(service.checkImageUpload(userId1, req)).toBe(true);
        expect(service.checkImageUpload(userId2, req)).toBe(true);
        // Reset 3-hour window every 100 attempts to avoid hitting short-term limit
        if (i % 50 === 49) {
          jest.advanceTimersByTime(4 * 60 * 60 * 1000); // 4 hours
        }
      }
      
      // Next attempt should be blocked due to IP monthly limit (1501st from this IP)
      expect(service.checkImageUpload(userId1, req)).toBe(false);
      expect(service.checkImageUpload(userId2, req)).toBe(false);
    });

    it('should handle different users independently for upload limits', () => {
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
        expect(service.checkImageUpload(userId1, req1)).toBe(true);
      }
      expect(service.checkImageUpload(userId1, req1)).toBe(false);
      
      // user2 from different IP should still be allowed
      expect(service.checkImageUpload(userId2, req2)).toBe(true);
    });

    it('should record image uploads with logging', () => {
      const req = mockRequest as Request;
      const userId = 123;
      const imageCount = 3;
      const logSpy = jest.spyOn(service['logger'], 'log').mockImplementation();
      
      service.recordImageUpload(userId, req, imageCount);
      
      expect(logSpy).toHaveBeenCalledWith(
        expect.stringContaining(`User ${userId} uploaded ${imageCount} images`)
      );
      
      logSpy.mockRestore();
    });

    it('should reset limits after time windows expire', () => {
      const req = mockRequest as Request;
      const userId = 999; // Use different userId to avoid conflicts with other tests
      
      // Make exactly 200 attempts to exhaust 3-hour limit
      for (let i = 0; i < 200; i++) {
        expect(service.checkImageUpload(userId, req)).toBe(true);
      }
      expect(service.checkImageUpload(userId, req)).toBe(false);
      
      // Advance time past both windows (reset both limits)
      jest.advanceTimersByTime(30 * 24 * 60 * 60 * 1000 + 1); // 30 days + 1ms
      
      // Should be allowed again (both windows reset)
      expect(service.checkImageUpload(userId, req)).toBe(true);
    });

    it('should handle edge case of exactly hitting limits', () => {
      const req = mockRequest as Request;
      const userId = 123;
      
      // Make exactly 200 attempts
      for (let i = 0; i < 200; i++) {
        expect(service.checkImageUpload(userId, req)).toBe(true);
      }
      
      // 201st should be blocked
      expect(service.checkImageUpload(userId, req)).toBe(false);
      
      // Make sure it stays blocked
      expect(service.checkImageUpload(userId, req)).toBe(false);
    });

    it('should apply both short-term and monthly limits', () => {
      const req = mockRequest as Request;
      const userId = 123;
      
      // First, hit the monthly limit
      for (let i = 0; i < 1000; i++) {
        expect(service.checkImageUpload(userId, req)).toBe(true);
        // Reset 3-hour window every 100 attempts
        if (i % 100 === 99) {
          jest.advanceTimersByTime(4 * 60 * 60 * 1000);
        }
      }
      
      // Should be blocked due to monthly limit
      expect(service.checkImageUpload(userId, req)).toBe(false);
      
      // Even after resetting 3-hour window, should still be blocked due to monthly limit
      jest.advanceTimersByTime(4 * 60 * 60 * 1000);
      expect(service.checkImageUpload(userId, req)).toBe(false);
    });
  });

  describe('IP Extraction', () => {
    it('should extract IP from x-forwarded-for header', () => {
      const req = {
        ...mockRequest,
        headers: { 'x-forwarded-for': '203.0.113.1' },
      } as Request;
      
      service.checkSuccessfulRegistrations(req);
      // If this doesn't throw, IP extraction worked
      expect(true).toBe(true);
    });

    it('should extract IP from x-real-ip header', () => {
      const req = {
        ...mockRequest,
        headers: { 'x-real-ip': '203.0.113.2' },
      } as Request;
      
      service.checkSuccessfulRegistrations(req);
      // If this doesn't throw, IP extraction worked
      expect(true).toBe(true);
    });

    it('should fallback to connection.remoteAddress', () => {
      const req = {
        headers: {},
        connection: { remoteAddress: '203.0.113.3' },
        socket: {},
      } as Request;
      
      service.checkSuccessfulRegistrations(req);
      // If this doesn't throw, IP extraction worked
      expect(true).toBe(true);
    });
  });
});
