import { Test, TestingModule } from '@nestjs/testing';
import { ConfigService } from '@nestjs/config';
import { EmailService } from './email.service';
import * as nodemailer from 'nodemailer';

// Mock nodemailer
jest.mock('nodemailer');
const mockNodemailer = nodemailer as jest.Mocked<typeof nodemailer>;

describe('EmailService', () => {
  let service: EmailService;
  let configService: jest.Mocked<ConfigService>;
  let mockTransporter: jest.Mocked<any>;

  beforeEach(async () => {
    // Create mock transporter
    mockTransporter = {
      sendMail: jest.fn(),
    };

    // Mock nodemailer.createTransport
    mockNodemailer.createTransport.mockReturnValue(mockTransporter);

    // Mock ConfigService
    const mockConfigService = {
      get: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        EmailService,
        {
          provide: ConfigService,
          useValue: mockConfigService,
        },
      ],
    }).compile();

    service = module.get<EmailService>(EmailService);
    configService = module.get(ConfigService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('constructor', () => {
    it('should create transporter with correct SMTP configuration', () => {
      // Setup config service responses
      configService.get.mockImplementation((key: string, defaultValue?: any) => {
        const config = {
          SMTP_HOST: 'smtp.test.com',
          SMTP_PORT: 587,
          SMTP_USER: 'test@test.com',
          SMTP_PASS: 'testpass',
        };
        return config[key] || defaultValue;
      });

      // Create a new service instance to test constructor
      new EmailService(configService);

      expect(mockNodemailer.createTransport).toHaveBeenCalledWith({
        host: 'smtp.test.com',
        port: 587,
        secure: false,
        auth: {
          user: 'test@test.com',
          pass: 'testpass',
        },
      });
    });

    it('should use default values when config is not provided', () => {
      configService.get.mockImplementation((key: string, defaultValue?: any) => defaultValue);

      new EmailService(configService);

      expect(mockNodemailer.createTransport).toHaveBeenCalledWith({
        host: 'smtp.gmail.com',
        port: 587,
        secure: false,
        auth: {
          user: undefined,
          pass: undefined,
        },
      });
    });
  });

  describe('sendVerificationEmail', () => {
    beforeEach(() => {
      configService.get.mockImplementation((key: string, defaultValue?: any) => {
        const config = {
          SMTP_FROM: 'noreply@test.com',
          BACKEND_URL: 'https://test.com',
        };
        return config[key] || defaultValue;
      });
    });

    it('should send verification email with correct parameters', async () => {
      const email = 'user@example.com';
      const userId = 123;
      
      mockTransporter.sendMail.mockResolvedValue({ messageId: 'test-message-id' });

      const createdAt = new Date('2023-08-25T10:30:00.000Z');
      await service.sendVerificationEmail(email, userId, createdAt);

      expect(mockTransporter.sendMail).toHaveBeenCalledWith({
        from: 'noreply@test.com',
        replyTo: 'support@keebuilder.com',
        to: email,
        subject: 'Verify your account',
        html: expect.stringContaining('Welcome to Keebuilder!'),
      });
    });

    it('should encode email in verification URL', async () => {
      const email = 'user+test@example.com';
      const userId = 123;
      
      mockTransporter.sendMail.mockResolvedValue({ messageId: 'test-message-id' });

      const createdAt = new Date('2023-08-25T10:30:00.000Z');
      await service.sendVerificationEmail(email, userId, createdAt);

      const expectedTimestamp = Math.floor(createdAt.getTime() / 1000).toString().slice(-4);
      const expectedUrl = `https://test.com/auth/verify/user%2Btest%40example.com/${expectedTimestamp}`;
      expect(mockTransporter.sendMail).toHaveBeenCalledWith(
        expect.objectContaining({
          html: expect.stringContaining(expectedUrl),
        })
      );
    });

    it('should use default frontend URL when not configured', async () => {
      configService.get.mockImplementation((key: string, defaultValue?: any) => {
        if (key === 'BACKEND_URL') return defaultValue;
        return 'noreply@test.com';
      });

      const email = 'user@example.com';
      const userId = 123;
      
      mockTransporter.sendMail.mockResolvedValue({ messageId: 'test-message-id' });

      const createdAt = new Date('2023-08-25T10:30:00.000Z');
      await service.sendVerificationEmail(email, userId, createdAt);

      const expectedTimestamp = Math.floor(createdAt.getTime() / 1000).toString().slice(-4);
      const expectedUrl = `http://localhost:3000/auth/verify/user%40example.com/${expectedTimestamp}`;
      expect(mockTransporter.sendMail).toHaveBeenCalledWith(
        expect.objectContaining({
          html: expect.stringContaining(expectedUrl),
        })
      );
    });

    it('should use default SMTP_FROM when not configured', async () => {
      configService.get.mockImplementation((key: string, defaultValue?: any) => {
        if (key === 'SMTP_FROM') return defaultValue;
        return 'https://test.com';
      });

      const email = 'user@example.com';
      const userId = 123;
      
      mockTransporter.sendMail.mockResolvedValue({ messageId: 'test-message-id' });

      const createdAt = new Date('2023-08-25T10:30:00.000Z');
      await service.sendVerificationEmail(email, userId, createdAt);

      expect(mockTransporter.sendMail).toHaveBeenCalledWith(
        expect.objectContaining({
          from: 'Keebuilder <noreply@keebuilder.com>',
        })
      );
    });

    it('should include correct email content', async () => {
      const email = 'user@example.com';
      const userId = 123;
      
      mockTransporter.sendMail.mockResolvedValue({ messageId: 'test-message-id' });

      const createdAt = new Date('2023-08-25T10:30:00.000Z');
      await service.sendVerificationEmail(email, userId, createdAt);

      const sentMail = mockTransporter.sendMail.mock.calls[0][0];
      expect(sentMail.html).toContain('Welcome to Keebuilder!');
      expect(sentMail.html).toContain('Thanks for joining our community of keyboard enthusiasts.');
      expect(sentMail.html).toContain('Click the button below to verify your email address:');
      expect(sentMail.html).toContain('Verify Email');
      expect(sentMail.html).toContain(email);
    });

    it('should throw error when email sending fails', async () => {
      const email = 'user@example.com';
      const userId = 123;
      
      const emailError = new Error('SMTP connection failed');
      mockTransporter.sendMail.mockRejectedValue(emailError);

      const createdAt = new Date('2023-08-25T10:30:00.000Z');
      await expect(service.sendVerificationEmail(email, userId, createdAt)).rejects.toThrow('SMTP connection failed');
    });

    it('should handle special characters in email addresses', async () => {
      const email = 'user.name+tag@example-domain.co.uk';
      const userId = 123;
      
      mockTransporter.sendMail.mockResolvedValue({ messageId: 'test-message-id' });

      const createdAt = new Date('2023-08-25T10:30:00.000Z');
      await service.sendVerificationEmail(email, userId, createdAt);

      const expectedTimestamp = Math.floor(createdAt.getTime() / 1000).toString().slice(-4);
      const expectedEncodedEmail = `user.name%2Btag%40example-domain.co.uk/${expectedTimestamp}`;
      expect(mockTransporter.sendMail).toHaveBeenCalledWith(
        expect.objectContaining({
          html: expect.stringContaining(expectedEncodedEmail),
        })
      );
    });
  });
});