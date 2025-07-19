import { IsOptional, IsString, Length, Matches } from 'class-validator';

export class UpdateProfileDto {
  @IsOptional()
  @IsString()
  @Length(3, 30, {
    message: 'Username must be between 3 and 30 characters',
  })
  @Matches(/^[a-zA-Z](?:[a-zA-Z0-9_-]{1,28}[a-zA-Z0-9])$/, {
    message: 'Username must start with a letter, contain only letters, numbers, underscores, and hyphens, and cannot end with underscore or hyphen',
  })
  username?: string;

  @IsOptional()
  @IsString()
  profilePicture?: string;
}