import { IsBoolean } from 'class-validator';

export class UpdateMarketingDto {
  @IsBoolean()
  marketing: boolean;
}