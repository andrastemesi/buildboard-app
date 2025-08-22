import { Module } from '@nestjs/common';
import { ImagesController } from './images.controller';
import { GcsImageService } from './gcs-image.service';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [AuthModule],
  controllers: [ImagesController],
  providers: [GcsImageService],
  exports: [GcsImageService],
})
export class ImagesModule {}