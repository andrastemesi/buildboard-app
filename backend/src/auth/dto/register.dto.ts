import { IsEmail, IsNotEmpty, MinLength } from 'class-validator';
import { IsValidBusinessEmail } from '../validators/email.validator';

export class RegisterDto {
  @IsEmail({}, { message: 'Please enter a valid email address.' })
  @IsNotEmpty({ message: 'Email is required.' })
  @IsValidBusinessEmail()
  email: string;

  @IsNotEmpty({ message: 'Password is required.' })
  @MinLength(8, { message: 'Password must be at least 8 characters long.' })
  password: string;
} 