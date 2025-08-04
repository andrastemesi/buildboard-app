import { validate } from 'class-validator';
import { RegisterDto } from '../dto/register.dto';

describe('Email Validation', () => {
  describe('Disposable Email Validation', () => {
    it('should reject mailinator emails', async () => {
      const dto = new RegisterDto();
      dto.email = 'test@mailinator.com';
      dto.password = 'password123';

      const errors = await validate(dto);
      const emailError = errors.find(error => error.property === 'email');
      
      expect(emailError).toBeDefined();
      expect(emailError?.constraints?.isValidBusinessEmail).toContain('disposable emails are not allowed');
    });

    it('should reject 10minutemail emails', async () => {
      const dto = new RegisterDto();
      dto.email = 'user@10minutemail.com';
      dto.password = 'password123';

      const errors = await validate(dto);
      const emailError = errors.find(error => error.property === 'email');
      
      expect(emailError).toBeDefined();
      expect(emailError?.constraints?.isValidBusinessEmail).toContain('disposable emails are not allowed');
    });

    it('should reject guerrillamail emails', async () => {
      const dto = new RegisterDto();
      dto.email = 'fake@guerrillamail.com';
      dto.password = 'password123';

      const errors = await validate(dto);
      const emailError = errors.find(error => error.property === 'email');
      
      expect(emailError).toBeDefined();
      expect(emailError?.constraints?.isValidBusinessEmail).toContain('disposable emails are not allowed');
    });

    it('should reject yopmail emails', async () => {
      const dto = new RegisterDto();
      dto.email = 'test@yopmail.com';
      dto.password = 'password123';

      const errors = await validate(dto);
      const emailError = errors.find(error => error.property === 'email');
      
      expect(emailError).toBeDefined();
      expect(emailError?.constraints?.isValidBusinessEmail).toContain('disposable emails are not allowed');
    });
  });

  describe('Valid Email Validation', () => {
    it('should accept gmail emails', async () => {
      const dto = new RegisterDto();
      dto.email = 'john.doe@gmail.com';
      dto.password = 'password123';

      const errors = await validate(dto);
      const emailError = errors.find(error => error.property === 'email');
      
      expect(emailError).toBeUndefined();
    });

    it('should accept outlook emails', async () => {
      const dto = new RegisterDto();
      dto.email = 'user@outlook.com';
      dto.password = 'password123';

      const errors = await validate(dto);
      const emailError = errors.find(error => error.property === 'email');
      
      expect(emailError).toBeUndefined();
    });

    it('should accept yahoo emails', async () => {
      const dto = new RegisterDto();
      dto.email = 'someone@yahoo.com';
      dto.password = 'password123';

      const errors = await validate(dto);
      const emailError = errors.find(error => error.property === 'email');
      
      expect(emailError).toBeUndefined();
    });

    it('should accept company emails', async () => {
      const dto = new RegisterDto();
      dto.email = 'employee@company.co.uk';
      dto.password = 'password123';

      const errors = await validate(dto);
      const emailError = errors.find(error => error.property === 'email');
      
      expect(emailError).toBeUndefined();
    });

    it('should accept personal domain emails', async () => {
      const dto = new RegisterDto();
      dto.email = 'hello@johndoe.dev';
      dto.password = 'password123';

      const errors = await validate(dto);
      const emailError = errors.find(error => error.property === 'email');
      
      expect(emailError).toBeUndefined();
    });

    it('should accept emails with test in the local part', async () => {
      const dto = new RegisterDto();
      dto.email = 'test.engineer@gmail.com';
      dto.password = 'password123';

      const errors = await validate(dto);
      const emailError = errors.find(error => error.property === 'email');
      
      expect(emailError).toBeUndefined();
    });

    it('should accept emails with admin in the local part', async () => {
      const dto = new RegisterDto();
      dto.email = 'admin.smith@company.com';
      dto.password = 'password123';

      const errors = await validate(dto);
      const emailError = errors.find(error => error.property === 'email');
      
      expect(emailError).toBeUndefined();
    });

    it('should accept emails with noreply in the local part from legitimate domains', async () => {
      const dto = new RegisterDto();
      dto.email = 'noreply.bot@gmail.com';
      dto.password = 'password123';

      const errors = await validate(dto);
      const emailError = errors.find(error => error.property === 'email');
      
      expect(emailError).toBeUndefined();
    });
  });

  describe('Edge Cases', () => {
    it('should handle emails with subdomains containing blocked words', async () => {
      const dto = new RegisterDto();
      dto.email = 'user@mail.company.com'; // Should be valid despite containing 'mail'
      dto.password = 'password123';

      const errors = await validate(dto);
      const emailError = errors.find(error => error.property === 'email');
      
      expect(emailError).toBeUndefined();
    });

    it('should reject domains containing tempmail', async () => {
      const dto = new RegisterDto();
      dto.email = 'user@sometempmail.net';
      dto.password = 'password123';

      const errors = await validate(dto);
      const emailError = errors.find(error => error.property === 'email');
      
      expect(emailError).toBeDefined();
      expect(emailError?.constraints?.isValidBusinessEmail).toContain('disposable emails are not allowed');
    });

    it('should handle case insensitive validation', async () => {
      const dto = new RegisterDto();
      dto.email = 'USER@MAILINATOR.COM';
      dto.password = 'password123';

      const errors = await validate(dto);
      const emailError = errors.find(error => error.property === 'email');
      
      expect(emailError).toBeDefined();
      expect(emailError?.constraints?.isValidBusinessEmail).toContain('disposable emails are not allowed');
    });
  });
});
