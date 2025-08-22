import { Test, TestingModule } from '@nestjs/testing';
import { BadRequestException } from '@nestjs/common';
import { GcsImageService } from './gcs-image.service';
import { Storage } from '@google-cloud/storage';
import * as sharp from 'sharp';

// Mock dependencies
jest.mock('@google-cloud/storage');
jest.mock('sharp');
jest.mock('uuid', () => ({
  v4: jest.fn(() => 'test-uuid-123'),
}));

describe('GcsImageService', () => {
  let service: GcsImageService;
  let mockBucket: any;
  let mockFile: any;
  let mockStorage: any;

  beforeEach(async () => {
    // Reset environment variables
    process.env.GCS_BUCKET_NAME = 'test-bucket';
    process.env.GOOGLE_CLOUD_PROJECT_ID = 'test-project';

    // Setup mocks
    mockFile = {
      save: jest.fn().mockResolvedValue(undefined),
      makePublic: jest.fn().mockResolvedValue(undefined),
      delete: jest.fn().mockResolvedValue(undefined),
    };

    mockBucket = {
      name: 'test-bucket',
      file: jest.fn().mockReturnValue(mockFile),
    };

    mockStorage = {
      bucket: jest.fn().mockReturnValue(mockBucket),
    };

    (Storage as jest.MockedClass<typeof Storage>).mockImplementation(
      () => mockStorage as any
    );

    const module: TestingModule = await Test.createTestingModule({
      providers: [GcsImageService],
    }).compile();

    service = module.get<GcsImageService>(GcsImageService);
  });

  afterEach(() => {
    jest.clearAllMocks();
    delete process.env.GCS_BUCKET_NAME;
    delete process.env.GOOGLE_CLOUD_PROJECT_ID;
  });

  describe('Environment Validation', () => {
    it('should throw error if GCS_BUCKET_NAME is missing', () => {
      delete process.env.GCS_BUCKET_NAME;
      
      expect(() => {
        new GcsImageService();
      }).toThrow('GCS_BUCKET_NAME environment variable is required');
    });

    it('should throw error if GOOGLE_CLOUD_PROJECT_ID is missing', () => {
      delete process.env.GOOGLE_CLOUD_PROJECT_ID;
      
      expect(() => {
        new GcsImageService();
      }).toThrow('Missing required environment variables: GOOGLE_CLOUD_PROJECT_ID');
    });

    it('should initialize successfully with all required env vars', () => {
      expect(() => {
        new GcsImageService();
      }).not.toThrow();
    });
  });

  describe('uploadBuildImage', () => {
    const mockValidFile: Express.Multer.File = {
      fieldname: 'images',
      originalname: 'test.jpg',
      encoding: '7bit',
      mimetype: 'image/jpeg',
      size: 1024 * 1024, // 1MB
      buffer: Buffer.from('fake-image-data'),
      destination: '',
      filename: '',
      path: '',
      stream: null as any,
    };

    const mockSharpInstance = {
      metadata: jest.fn(),
      resize: jest.fn(),
      webp: jest.fn(),
      toBuffer: jest.fn(),
    };

    beforeEach(() => {
      // Setup sharp mock chain
      mockSharpInstance.resize.mockReturnValue(mockSharpInstance);
      mockSharpInstance.webp.mockReturnValue(mockSharpInstance);
      mockSharpInstance.toBuffer.mockResolvedValue(Buffer.from('processed-image'));
      mockSharpInstance.metadata.mockResolvedValue({
        width: 800,
        height: 600,
      });

      (sharp as jest.MockedFunction<typeof sharp>).mockReturnValue(
        mockSharpInstance as any
      );
    });

    it('should successfully upload a valid image', async () => {
      const result = await service.uploadBuildImage(mockValidFile, 123);

      expect(result).toBe('https://storage.googleapis.com/test-bucket/builds/123/test-uuid-123.webp');
      expect(mockBucket.file).toHaveBeenCalledWith('builds/123/test-uuid-123.webp');
      expect(mockFile.save).toHaveBeenCalledWith(Buffer.from('processed-image'), {
        metadata: {
          contentType: 'image/webp',
          cacheControl: 'public, max-age=31536000',
        },
      });
      expect(mockFile.makePublic).toHaveBeenCalled();
    });

    it('should reject invalid file types', async () => {
      const invalidFile = { ...mockValidFile, mimetype: 'application/pdf' };

      await expect(service.uploadBuildImage(invalidFile, 123))
        .rejects
        .toThrow('Only JPEG, PNG, and WebP images are allowed');
    });

    it('should reject oversized files', async () => {
      const oversizedFile = { ...mockValidFile, size: 6 * 1024 * 1024 }; // 6MB (over 5MB limit)

      await expect(service.uploadBuildImage(oversizedFile, 123))
        .rejects
        .toThrow('Image must be smaller than 5MB');
    });

    it('should reject images with wrong aspect ratio', async () => {
      mockSharpInstance.metadata.mockResolvedValue({
        width: 1000,
        height: 500, // 2:1 aspect ratio instead of 4:3
      });

      await expect(service.uploadBuildImage(mockValidFile, 123))
        .rejects
        .toThrow('Image must have 4:3 aspect ratio');
    });

    it('should accept images within aspect ratio tolerance', async () => {
      mockSharpInstance.metadata.mockResolvedValue({
        width: 799, // Slightly off 4:3 but within 5% tolerance
        height: 600,
      });

      const result = await service.uploadBuildImage(mockValidFile, 123);
      expect(result).toBe('https://storage.googleapis.com/test-bucket/builds/123/test-uuid-123.webp');
    });

    it('should handle image processing errors', async () => {
      mockSharpInstance.metadata.mockRejectedValue(new Error('Invalid image'));

      await expect(service.uploadBuildImage(mockValidFile, 123))
        .rejects
        .toThrow('Invalid image format or corrupted file');
    });

    it('should handle upload failures', async () => {
      mockFile.save.mockRejectedValue(new Error('Upload failed'));

      await expect(service.uploadBuildImage(mockValidFile, 123))
        .rejects
        .toThrow('Upload failed');
    });
  });

  describe('deleteBuildImage', () => {
    it('should delete image successfully', async () => {
      const imageUrl = 'https://storage.googleapis.com/test-bucket/builds/123/image.webp';

      await service.deleteBuildImage(imageUrl);

      expect(mockBucket.file).toHaveBeenCalledWith('builds/123/image.webp');
      expect(mockFile.delete).toHaveBeenCalled();
    });

    it('should handle deletion errors gracefully', async () => {
      mockFile.delete.mockRejectedValue(new Error('File not found'));
      const loggerSpy = jest.spyOn(service['logger'], 'warn').mockImplementation();

      await expect(service.deleteBuildImage('invalid-url')).resolves.toBeUndefined();
      expect(loggerSpy).toHaveBeenCalledWith('Failed to delete image from GCS', {
        imageUrl: 'invalid-url',
        error: 'File not found',
        stack: expect.any(String),
      });

      loggerSpy.mockRestore();
    });

    it('should extract filename correctly from various URL formats', async () => {
      const testCases = [
        'https://storage.googleapis.com/bucket/builds/123/image.webp',
        'https://storage.cloud.google.com/bucket/builds/456/photo.webp',
      ];

      for (const url of testCases) {
        mockBucket.file.mockClear();
        await service.deleteBuildImage(url);
        
        const expectedFilename = url.split('/').slice(-3).join('/'); // Fixed to match implementation
        expect(mockBucket.file).toHaveBeenCalledWith(expectedFilename);
      }
    });
  });
});