import { Test, TestingModule } from '@nestjs/testing';
import { EmailNormalizerService } from './email-normalizer.service';

describe('EmailNormalizerService', () => {
  let service: EmailNormalizerService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [EmailNormalizerService],
    }).compile();

    service = module.get<EmailNormalizerService>(EmailNormalizerService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('normalizeForStorage', () => {
    describe('Gmail addresses', () => {
      it('should remove dots from Gmail local part', () => {
        const result = service.normalizeForStorage('john.doe@gmail.com');
        expect(result).toBe('johndoe@gmail.com');
      });

      it('should remove aliases (everything after +) from Gmail', () => {
        const result = service.normalizeForStorage('john+alias@gmail.com');
        expect(result).toBe('john@gmail.com');
      });

      it('should remove dots and aliases from Gmail', () => {
        const result = service.normalizeForStorage('john.doe+alias@gmail.com');
        expect(result).toBe('johndoe@gmail.com');
      });

      it('should convert Gmail to lowercase', () => {
        const result = service.normalizeForStorage('JOHN.DOE@GMAIL.COM');
        expect(result).toBe('johndoe@gmail.com');
      });

      it('should normalize @googlemail.com to @gmail.com', () => {
        const result = service.normalizeForStorage('john.doe@googlemail.com');
        expect(result).toBe('johndoe@gmail.com');
      });

      it('should handle complex Gmail normalization', () => {
        const result = service.normalizeForStorage('Jo.Hn.Do.E+test+alias@GoogleMail.COM');
        expect(result).toBe('johndoe@gmail.com');
      });

      it('should handle Gmail with multiple dots', () => {
        const result = service.normalizeForStorage('j.o.h.n.d.o.e@gmail.com');
        expect(result).toBe('johndoe@gmail.com');
      });

      it('should handle Gmail with alias containing dots', () => {
        const result = service.normalizeForStorage('john+test.alias@gmail.com');
        expect(result).toBe('john@gmail.com');
      });
    });

    describe('Non-Gmail addresses', () => {
      it('should not modify non-Gmail addresses', () => {
        const email = 'john.doe+alias@yahoo.com';
        const result = service.normalizeForStorage(email);
        expect(result).toBe(email);
      });

      it('should not modify Outlook addresses', () => {
        const email = 'john.doe+alias@outlook.com';
        const result = service.normalizeForStorage(email);
        expect(result).toBe(email);
      });

      it('should not modify custom domain addresses', () => {
        const email = 'john.doe+alias@company.com';
        const result = service.normalizeForStorage(email);
        expect(result).toBe(email);
      });

      it('should not modify addresses with similar domains', () => {
        const email = 'john.doe@notgmail.com';
        const result = service.normalizeForStorage(email);
        expect(result).toBe(email);
      });

      it('should not modify addresses ending with gmail.com but not exactly gmail.com', () => {
        const email = 'john.doe@mygmail.com';
        const result = service.normalizeForStorage(email);
        expect(result).toBe(email);
      });
    });

    describe('Edge cases and error handling', () => {
      it('should handle null input', () => {
        const result = service.normalizeForStorage(null as any);
        expect(result).toBe(null);
      });

      it('should handle undefined input', () => {
        const result = service.normalizeForStorage(undefined as any);
        expect(result).toBe(undefined);
      });

      it('should handle empty string', () => {
        const result = service.normalizeForStorage('');
        expect(result).toBe('');
      });

      it('should handle non-string input', () => {
        const result = service.normalizeForStorage(123 as any);
        expect(result).toBe(123);
      });

      it('should handle email without @ symbol', () => {
        const result = service.normalizeForStorage('invalidemailgmail.com');
        expect(result).toBe('invalidemailgmail.com');
      });

      it('should handle email with multiple @ symbols', () => {
        const result = service.normalizeForStorage('john@doe@gmail.com');
        expect(result).toBe('john@doe@gmail.com'); // Domain becomes 'doe@gmail.com', not Gmail domain
      });

      it('should handle email with no local part', () => {
        const result = service.normalizeForStorage('@gmail.com');
        expect(result).toBe('@gmail.com');
      });

      it('should handle email with no domain part', () => {
        const result = service.normalizeForStorage('john@');
        expect(result).toBe('john@');
      });

      it('should handle Gmail address with only dots', () => {
        const result = service.normalizeForStorage('...@gmail.com');
        expect(result).toBe('@gmail.com');
      });

      it('should handle Gmail address with alias but no local part after +', () => {
        const result = service.normalizeForStorage('+alias@gmail.com');
        expect(result).toBe('@gmail.com');
      });

      it('should handle Gmail address with only + symbol', () => {
        const result = service.normalizeForStorage('+@gmail.com');
        expect(result).toBe('@gmail.com');
      });
    });

    describe('Case sensitivity', () => {
      it('should handle mixed case in domain', () => {
        const result = service.normalizeForStorage('john.doe@GmAiL.CoM');
        expect(result).toBe('johndoe@gmail.com');
      });

      it('should handle mixed case in GoogleMail domain', () => {
        const result = service.normalizeForStorage('john.doe@GoOgLeMaIl.CoM');
        expect(result).toBe('johndoe@gmail.com');
      });

      it('should preserve case in non-Gmail domains', () => {
        const result = service.normalizeForStorage('John.Doe@YaHoO.CoM');
        expect(result).toBe('John.Doe@YaHoO.CoM');
      });
    });

    describe('Real world examples', () => {
      it('should normalize common Gmail variations to same result', () => {
        const emails = [
          'johndoe@gmail.com',
          'john.doe@gmail.com',
          'j.o.h.n.d.o.e@gmail.com',
          'johndoe+work@gmail.com',
          'john.doe+personal@gmail.com',
          'JOHNDOE@GMAIL.COM',
          'John.Doe+Newsletter@googlemail.com'
        ];

        const results = emails.map(email => service.normalizeForStorage(email));
        
        // All should normalize to the same result
        results.forEach(result => {
          expect(result).toBe('johndoe@gmail.com');
        });
      });

      it('should maintain uniqueness for different Gmail base addresses', () => {
        const baseEmails = [
          'johndoe@gmail.com',
          'janedoe@gmail.com',
          'john.smith@gmail.com'
        ];

        const results = baseEmails.map(email => service.normalizeForStorage(email));
        const uniqueResults = new Set(results);

        expect(uniqueResults.size).toBe(3);
        expect(results).toEqual(['johndoe@gmail.com', 'janedoe@gmail.com', 'johnsmith@gmail.com']);
      });

      it('should not affect non-Gmail providers with similar features', () => {
        const nonGmailEmails = [
          'john.doe+alias@yahoo.com',
          'jane.smith+work@outlook.com',
          'user.name+tag@company.com'
        ];

        const results = nonGmailEmails.map(email => service.normalizeForStorage(email));
        
        // Should remain unchanged
        results.forEach((result, index) => {
          expect(result).toBe(nonGmailEmails[index]);
        });
      });
    });
  });
});