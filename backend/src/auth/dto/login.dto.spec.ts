import { validate } from 'class-validator';
import { LoginDto } from './login.dto';

describe('LoginDto', () => {
  let dto: LoginDto;

  beforeEach(() => {
    dto = new LoginDto();
  });

  describe('email validation', () => {
    it('should pass validation with a valid email', async () => {
      dto.email = 'test@example.com';
      dto.password = 'password123';

      const errors = await validate(dto);
      const emailErrors = errors.find(error => error.property === 'email');
      
      expect(emailErrors).toBeUndefined();
    });

    it('should fail validation when email is empty', async () => {
      dto.email = '';
      dto.password = 'password123';

      const errors = await validate(dto);
      const emailErrors = errors.find(error => error.property === 'email');
      
      expect(emailErrors).toBeDefined();
      expect(emailErrors?.constraints).toHaveProperty('isNotEmpty');
      expect(emailErrors?.constraints?.isNotEmpty).toBe('Email is required.');
    });

    it('should fail validation with invalid email format', async () => {
      dto.email = 'invalid-email';
      dto.password = 'password123';

      const errors = await validate(dto);
      const emailErrors = errors.find(error => error.property === 'email');
      
      expect(emailErrors).toBeDefined();
      expect(emailErrors?.constraints).toHaveProperty('isEmail');
      expect(emailErrors?.constraints?.isEmail).toBe('Please enter a valid email address.');
    });

    it('should fail validation when email exceeds 254 characters', async () => {
      // Create a 255 character email (243 chars + "@example.com" = 255 chars)
      dto.email = 'a'.repeat(243) + '@example.com';
      dto.password = 'password123';

      const errors = await validate(dto);
      const emailErrors = errors.find(error => error.property === 'email');
      
      expect(emailErrors).toBeDefined();
      expect(emailErrors?.constraints).toHaveProperty('maxLength');
      expect(emailErrors?.constraints?.maxLength).toBe('Email must not exceed 254 characters.');
    });

    it('should pass validation when email is long', async () => {
      // Create a long email.
      dto.email = 'longveryverylongveryverylong@example.com';
      dto.password = 'password123';

      const errors = await validate(dto);
      const emailErrors = errors.find(error => error.property === 'email');
      
      expect(emailErrors).toBeUndefined();
    });
  });

  describe('password validation', () => {
    it('should pass validation with a valid password', async () => {
      dto.email = 'test@example.com';
      dto.password = 'password123';

      const errors = await validate(dto);
      const passwordErrors = errors.find(error => error.property === 'password');
      
      expect(passwordErrors).toBeUndefined();
    });

    it('should fail validation when password is empty', async () => {
      dto.email = 'test@example.com';
      dto.password = '';

      const errors = await validate(dto);
      const passwordErrors = errors.find(error => error.property === 'password');
      
      expect(passwordErrors).toBeDefined();
      expect(passwordErrors?.constraints).toHaveProperty('isNotEmpty');
      expect(passwordErrors?.constraints?.isNotEmpty).toBe('Password is required.');
    });

    it('should fail validation when password exceeds 128 characters', async () => {
      dto.email = 'test@example.com';
      dto.password = 'a'.repeat(129);

      const errors = await validate(dto);
      const passwordErrors = errors.find(error => error.property === 'password');
      
      expect(passwordErrors).toBeDefined();
      expect(passwordErrors?.constraints).toHaveProperty('maxLength');
      expect(passwordErrors?.constraints?.maxLength).toBe('Password must not exceed 128 characters.');
    });

    it('should pass validation when password is exactly 128 characters', async () => {
      dto.email = 'test@example.com';
      dto.password = 'a'.repeat(128);

      const errors = await validate(dto);
      const passwordErrors = errors.find(error => error.property === 'password');
      
      expect(passwordErrors).toBeUndefined();
    });

    it('should pass validation with any valid password length', async () => {
      const validPasswords = ['password', 'pass123', 'a'.repeat(50)];
      
      for (const password of validPasswords) {
        dto.email = 'test@example.com';
        dto.password = password;

        const errors = await validate(dto);
        const passwordErrors = errors.find(error => error.property === 'password');
        
        expect(passwordErrors).toBeUndefined();
      }
    });
  });

  describe('combined validation', () => {
    it('should pass validation with valid email and password', async () => {
      dto.email = 'test@example.com';
      dto.password = 'password123';

      const errors = await validate(dto);
      
      expect(errors).toHaveLength(0);
    });

    it('should fail validation with multiple invalid fields', async () => {
      dto.email = 'invalid-email';
      dto.password = 'a'.repeat(129); // Too long

      const errors = await validate(dto);
      
      expect(errors).toHaveLength(2);
      expect(errors.find(error => error.property === 'email')).toBeDefined();
      expect(errors.find(error => error.property === 'password')).toBeDefined();
    });

    it('should fail validation when both email and password are empty', async () => {
      dto.email = '';
      dto.password = '';

      const errors = await validate(dto);
      
      expect(errors).toHaveLength(2);
      expect(errors.find(error => error.property === 'email')).toBeDefined();
      expect(errors.find(error => error.property === 'password')).toBeDefined();
    });
  });
});