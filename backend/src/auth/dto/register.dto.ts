import { IsEmail, IsNotEmpty, MinLength, MaxLength } from 'class-validator';
import { IsValidBusinessEmail } from '../validators/email.validator';

export class RegisterDto {
  @IsEmail({}, { message: 'Please enter a valid email address.' })
  @IsNotEmpty({ message: 'Email is required.' })
  @MaxLength(254, { message: 'Email must not exceed 254 characters.' })
  @IsValidBusinessEmail()
  email: string;

  @IsNotEmpty({ message: 'Password is required.' })
  @MinLength(8, { message: 'Password must be at least 8 characters long.' })
  @MaxLength(128, { message: 'Password must not exceed 128 characters.' })
  password: string;
} 