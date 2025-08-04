import {
  registerDecorator,
  ValidationOptions,
  ValidatorConstraint,
  ValidatorConstraintInterface,
  ValidationArguments,
} from 'class-validator';

// List of known disposable/temporary email domains
const DISPOSABLE_EMAIL_DOMAINS = [
  // Popular disposable email services
  'mailinator.com',
  '10minutemail.com',
  'guerrillamail.com',
  'temp-mail.org',
  'tempmail.net',
  'throwaway.email',
  'yopmail.com',
  'maildrop.cc',
  'sharklasers.com',
  'grr.la',
  'getnada.com',
  'tempail.com',
  'dispostable.com',
  'armyspy.com',
  'cuvox.de',
  'dayrep.com',
  'einrot.com',
  'fleckens.hu',
  'gustr.com',
  'jourrapide.com',
  'rhyta.com',
  'superrito.com',
  'teleworm.us',
  'lorem-ipsum.info',
  'spambox.us',
  'binkmail.com',
  'spamgourmet.com',
  'incognitomail.org',
  'spamhole.com',
  'mailcatch.com',
  'fakeinbox.com',
  'mailnesia.com',
  'tempinbox.com',
  'emailondeck.com',
  'tempemailaddress.com',
  'fakemail.net',
  'disposableemailaddresses.com',
  'throwawaymail.com',
  'spam4.me',
  'getairmail.com',
  'trash-mail.com',
  'anonymbox.com',
  'trashmail.net',
  'mohmal.com',
  'cs.email',
  'tmail.ws',
  'gufum.com',
  'disbox.net',
  'tmails.net',
  'tempsky.com',
  'tmpnator.live',
  'tmpmail.net',
  'tmmbt.com',
  'tmpeml.info',
  'email-temp.com',
  'temp-mail.com',
  'mailed.in',
  'tempemails.net',
  'temp-mails.com',
  'templetter.com',
  'temporaryemail.net',
  'tempmail.de',
  'tempmailaddress.com',
  'tempemailgenerator.com',
  'emailfake.com',
  'fake-mail.ml',
  'tempmail.altmails.com',
  'burnermail.io',
  'minutemail.net',
  'mails.v2.tempmail.org',
  'emails.tempmail.org'
];

@ValidatorConstraint({ name: 'isValidBusinessEmail', async: false })
export class IsValidBusinessEmailConstraint implements ValidatorConstraintInterface {
  validate(email: string, args: ValidationArguments) {
    if (!email || typeof email !== 'string') {
      return false;
    }

    const emailLower = email.toLowerCase();
    const domain = emailLower.split('@')[1];

    if (!domain) {
      return false;
    }

    // Check against disposable email domains
    if (DISPOSABLE_EMAIL_DOMAINS.includes(domain)) {
      return false;
    }

    // Additional checks for obviously fake domains
    if (domain.includes('tempmail') || 
        domain.includes('fakeemail') || 
        domain.includes('throwaway') ||
        domain.includes('10minute') ||
        domain.includes('guerrilla') ||
        domain.includes('mailinator')) {
      return false;
    }

    return true;
  }

  defaultMessage(args: ValidationArguments) {
    return 'Please use a valid email address. Temporary or disposable emails are not allowed.';
  }
}

export function IsValidBusinessEmail(validationOptions?: ValidationOptions) {
  return function (object: Object, propertyName: string) {
    registerDecorator({
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      constraints: [],
      validator: IsValidBusinessEmailConstraint,
    });
  };
}
