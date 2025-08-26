import {
  Controller,
  Post,
  UploadedFiles,
  UseInterceptors,
  Request,
  UseGuards,
  BadRequestException,
  ForbiddenException,
} from '@nestjs/common';
import { FilesInterceptor } from '@nestjs/platform-express';
import { Throttle, SkipThrottle } from '@nestjs/throttler';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { GcsImageService } from './gcs-image.service';
import { AntiAbuseService } from '../auth/services/anti-abuse.service';

@Controller('images')
@UseGuards(JwtAuthGuard)
export class ImagesController {
  constructor(
    private readonly gcsImageService: GcsImageService,
    private readonly antiAbuseService: AntiAbuseService,
  ) {}

  @Post('upload-build-images')
  @SkipThrottle()
  @Throttle({ 
    short: { limit: 3, ttl: 1000 },    // 2 image uploads per second
    medium: { limit: 10, ttl: 10000 }, // 10 image uploads per 10 seconds
    long: { limit: 15, ttl: 60000 }    // 5150 image uploads per minute
  })
  @UseInterceptors(FilesInterceptor('images', 1, {
    limits: {
      fileSize: 5 * 1024 * 1024, // 5MB per file
    },
    fileFilter: (req, file, callback) => {
      const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
      if (allowedTypes.includes(file.mimetype)) {
        callback(null, true);
      } else {
        callback(new BadRequestException('Only JPEG, PNG, and WebP images are allowed'), false);
      }
    },
  }))
  async uploadBuildImages(
    @UploadedFiles() files: Express.Multer.File[],
    @Request() req: any,
  ): Promise<{ urls: string[] }> {
    if (!files || files.length === 0) {
      throw new BadRequestException('No images provided');
    }

    if (files.length > 1) {
      throw new BadRequestException('Only one image allowed per upload');
    }

    const userId = req.user.userId;
    
    // Check rate limits before processing
    if (!this.antiAbuseService.checkImageUpload(userId, req)) {
      throw new ForbiddenException('Rate limit exceeded. You have been temporarily banned from uploading images.');
    }
    
    // Upload images one by one to enable proper cleanup on failure
    const urls: string[] = [];
    
    try {
      for (const file of files) {
        const url = await this.gcsImageService.uploadBuildImage(file, userId);
        urls.push(url);
      }
      
      // Record successful upload
      this.antiAbuseService.recordImageUpload(userId, req, files.length);
      
      return { urls };
    } catch (error) {
      // Clean up any successfully uploaded images
      const cleanupPromises = urls.map(url => 
        this.gcsImageService.deleteBuildImage(url)
      );
      
      // Don't await cleanup - just fire and forget to avoid blocking the error response
      Promise.all(cleanupPromises).catch(cleanupError => {
        console.warn('Failed to cleanup images after upload failure:', cleanupError);
      });
      
      throw new BadRequestException(`Image upload failed: ${error.message}`);
    }
  }
}