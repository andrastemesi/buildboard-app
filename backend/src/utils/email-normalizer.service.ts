import { Injectable } from '@nestjs/common';

@Injectable()
export class EmailNormalizerService {
  
  /**
   * Normalizes Gmail addresses for storage by:
   * 1. Removing dots from the local part (before @)
   * 2. Removing everything after + in the local part (aliases)
   * 3. Converting to lowercase
   * 4. Only applies to Gmail addresses (@gmail.com and @googlemail.com)
   * 
   * Non-Gmail addresses are returned unchanged!
   */
  normalizeForStorage(email: string): string {
    if (!email || typeof email !== 'string') {
      return email;
    }

    // Split into local and domain parts
    const [localPart, domain] = email.split('@');
    
    if (!localPart || !domain) {
      return email; // Return original if invalid format
    }

    // Only normalize Gmail addresses
    const isGmail = domain.toLowerCase() === 'gmail.com' || domain.toLowerCase() === 'googlemail.com';
    
    if (!isGmail) {
      return email; // Return original email unchanged for non-Gmail
    }

    // For Gmail addresses only:
    // 1. Lowercase and remove dots from local part
    let normalizedLocal = localPart.toLowerCase().replace(/\./g, '');
    
    // 2. Remove everything after + (aliases)
    const plusIndex = normalizedLocal.indexOf('+');
    if (plusIndex !== -1) {
      normalizedLocal = normalizedLocal.substring(0, plusIndex);
    }

    // Always use gmail.com (normalize googlemail.com to gmail.com)
    return `${normalizedLocal}@gmail.com`;
  }
}