import { IsString, IsInt, IsOptional, Length, ValidateIf } from 'class-validator';

export class CreateBuildDto {
  @IsString()
  @Length(1, 255)
  name: string;

  @IsString()
  @IsOptional()
  description?: string;

  // For each component, we accept either an ID from the catalog or a custom string value.
  // The DTO ensures that if the ID is provided, the custom value is not, and vice-versa.
  
  @IsInt()
  @IsOptional()
  @ValidateIf(o => !o.customCase)
  caseId?: number;

  @IsString()
  @IsOptional()
  @ValidateIf(o => !o.caseId)
  customCase?: string;

  @IsInt()
  @IsOptional()
  @ValidateIf(o => !o.customPcb)
  pcbId?: number;

  @IsString()
  @IsOptional()
  @ValidateIf(o => !o.pcbId)
  customPcb?: string;

  @IsInt()
  @IsOptional()
  @ValidateIf(o => !o.customKeycaps)
  keycapsId?: number;

  @IsString()
  @IsOptional()
  @ValidateIf(o => !o.keycapsId)
  customKeycaps?: string;
  
  @IsInt()
  @IsOptional()
  @ValidateIf(o => !o.customSwitches)
  switchesId?: number;
  
  @IsString()
  @IsOptional()
  @ValidateIf(o => !o.switchesId)
  customSwitches?: string;

  @IsInt()
  @IsOptional()
  @ValidateIf(o => !o.customPlate)
  plateId?: number;
  
  @IsString()
  @IsOptional()
  @ValidateIf(o => !o.plateId)
  customPlate?: string;

  @IsInt()
  @IsOptional()
  @ValidateIf(o => !o.customStabilizers)
  stabilizersId?: number;

  @IsString()
  @IsOptional()
  @ValidateIf(o => !o.stabilizersId)
  customStabilizers?: string;
}
