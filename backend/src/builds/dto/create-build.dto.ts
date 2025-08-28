import { IsString, IsInt, IsOptional, Length, ValidateIf, IsBoolean, IsArray, ArrayMaxSize, IsIn } from 'class-validator';
import { getAllTags } from '../../shared/constants/build-tags';

export class CreateBuildDto {
  @IsString()
  @Length(1, 55) // Frontend constraint: 55 chars max
  name: string;

  @IsString()
  @IsOptional()
  @Length(0, 150) // Frontend constraint: 150 chars max for notes
  description?: string;

  // Core Components (Step 1)
  @IsInt()
  @IsOptional()
  @ValidateIf(o => !o.customCase)
  caseId?: number;

  @IsString()
  @IsOptional()
  @Length(0, 55) // Frontend constraint: 55 chars max
  @ValidateIf(o => !o.caseId)
  customCase?: string;

  @IsInt()
  @IsOptional()
  @ValidateIf(o => !o.customPcb)
  pcbId?: number;

  @IsString()
  @IsOptional()
  @Length(0, 55) // Frontend constraint: 55 chars max
  @ValidateIf(o => !o.pcbId)
  customPcb?: string;

  @IsBoolean()
  @IsOptional()
  pcbPartOfKit?: boolean;

  @IsInt()
  @IsOptional()
  @ValidateIf(o => !o.customPlate)
  plateId?: number;
  
  @IsString()
  @IsOptional()
  @Length(0, 55) // Frontend constraint: 55 chars max
  @ValidateIf(o => !o.plateId)
  customPlate?: string;

  @IsBoolean()
  @IsOptional()
  platePartOfKit?: boolean;

  @IsString()
  @IsOptional()
  totalPrice?: string; // Optional price field from Step 1

  // Detail Components (Step 2)
  @IsInt()
  @IsOptional()
  @ValidateIf(o => !o.customSwitches)
  switchesId?: number;
  
  @IsString()
  @IsOptional()
  @Length(0, 55) // Frontend constraint: 55 chars max
  @ValidateIf(o => !o.switchesId)
  customSwitches?: string;

  @IsBoolean()
  @IsOptional()
  switchesPartOfKit?: boolean;

  @IsInt()
  @IsOptional()
  @ValidateIf(o => !o.customKeycaps)
  keycapsId?: number;

  @IsString()
  @IsOptional()
  @Length(0, 55) // Frontend constraint: 55 chars max
  @ValidateIf(o => !o.keycapsId)
  customKeycaps?: string;

  @IsBoolean()
  @IsOptional()
  keycapsPartOfKit?: boolean;

  @IsInt()
  @IsOptional()
  @ValidateIf(o => !o.customStabilizers)
  stabilizersId?: number;

  @IsString()
  @IsOptional()
  @Length(0, 55) // Frontend constraint: 55 chars max
  @ValidateIf(o => !o.stabilizersId)
  customStabilizers?: string;

  @IsBoolean()
  @IsOptional()
  stabilizersPartOfKit?: boolean;

  // Photos (Step 2)
  @IsArray()
  @IsString({ each: true })
  @ArrayMaxSize(5)
  @IsOptional()
  photos?: string[];

  // Tags (Step 3)
  @IsArray()
  @IsString({ each: true })
  @ArrayMaxSize(20, { message: 'Maximum 20 tags allowed' })
  @IsIn(getAllTags(), { each: true, message: 'Each tag must be from the predefined list' })
  @IsOptional()
  tags?: string[];
}
