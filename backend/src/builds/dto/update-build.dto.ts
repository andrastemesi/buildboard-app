import { PartialType, PickType } from '@nestjs/mapped-types';
import { CreateBuildDto } from './create-build.dto';

export class UpdateBuildDto extends PartialType(CreateBuildDto) {
  // Override to make name required for updates
  name: string;
}
