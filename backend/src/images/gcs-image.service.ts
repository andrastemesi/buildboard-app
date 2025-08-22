import { Injectable, BadRequestException, Logger } from '@nestjs/common';
import { Storage } from '@google-cloud/storage';
import * as sharp from 'sharp';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class GcsImageService {
  private readonly logger = new Logger(GcsImageService.name);
  private storage = new Storage();
  private bucket = this.storage.bucket(this.getBucketName());

  constructor() {
    // Validate environment on startup
    this.validateEnvironment();
  }

  private getBucketName(): string {
    const bucketName = process.env.GCS_BUCKET_NAME;
    if (!bucketName) {
      throw new Error('GCS_BUCKET_NAME environment variable is required');
    }
    return bucketName;
  }

  private validateEnvironment(): void {
    const requiredEnvVars = [
      'GCS_BUCKET_NAME',
      'GOOGLE_CLOUD_PROJECT_ID'
    ];

    const missingVars = requiredEnvVars.filter(varName => !process.env[varName]);
    
    if (missingVars.length > 0) {
      throw new Error(
        `Missing required environment variables: ${missingVars.join(', ')}`
      );
    }
  }

  async uploadBuildImage(
    file: Express.Multer.File,
    userId: number
  ): Promise<string> {
    // Validate file
    this.validateImageFile(file);

    // Process and validate dimensions
    const processedBuffer = await this.processImage(file.buffer);

    // Generate unique filename
    const fileName = `builds/${userId}/${uuidv4()}.webp`;
    const gcsFile = this.bucket.file(fileName);

    // Upload to GCS
    await gcsFile.save(processedBuffer, {
      metadata: {
        contentType: 'image/webp',
        cacheControl: 'public, max-age=31536000', // 1 year cache
      },
    });

    // Make file publicly readable
    await gcsFile.makePublic();

    // Return public URL
    return `https://storage.googleapis.com/${this.bucket.name}/${fileName}`;
  }

  async deleteBuildImage(imageUrl: string): Promise<void> {
    try {
      // Extract filename from URL
      const fileName = imageUrl.split('/').slice(-3).join('/'); // gets "builds/userId/filename.webp"
      const file = this.bucket.file(fileName);
      await file.delete();
    } catch (error) {
      this.logger.warn('Failed to delete image from GCS', {
        imageUrl,
        error: error.message,
        stack: error.stack,
      });
      // Don't throw - deletion failure shouldn't break the build deletion
    }
  }

  private validateImageFile(file: Express.Multer.File): void {
    // Check file type
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    if (!allowedTypes.includes(file.mimetype)) {
      throw new BadRequestException('Only JPEG, PNG, and WebP images are allowed');
    }

    // Check file size (5MB max)
    const maxSize = 5 * 1024 * 1024; // 5MB
    if (file.size > maxSize) {
      throw new BadRequestException('Image must be smaller than 5MB');
    }
  }

  private async processImage(buffer: Buffer): Promise<Buffer> {
    try {
      const image = sharp(buffer);
      const metadata = await image.metadata();

      // Validate dimensions exist
      if (!metadata.width || !metadata.height) {
        throw new BadRequestException('Unable to read image dimensions');
      }

      // Calculate aspect ratio with tolerance
      const aspectRatio = metadata.width / metadata.height;
      const targetRatio = 4 / 3;
      const tolerance = 0.05; // 5% tolerance

      if (Math.abs(aspectRatio - targetRatio) > tolerance) {
        throw new BadRequestException(
          `Image must have 4:3 aspect ratio. Current ratio: ${aspectRatio.toFixed(2)}, expected: ${targetRatio.toFixed(2)}`
        );
      }

      // Resize to standard size (4000x3000) and convert to WebP for efficiency
      const processedBuffer = await image
        .resize(4000, 3000, {
          fit: 'cover', // Maintain aspect ratio, crop if needed
          position: 'center',
          withoutEnlargement: true // Never upscale small images
        })
        .webp({ quality: 95 })
        .toBuffer();

      return processedBuffer;
    } catch (error) {
      if (error instanceof BadRequestException) {
        throw error;
      }
      throw new BadRequestException('Invalid image format or corrupted file');
    }
  }
}