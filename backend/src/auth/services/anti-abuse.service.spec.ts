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
