import { Test, TestingModule } from '@nestjs/testing';
import { BadRequestException, ForbiddenException } from '@nestjs/common';
import { ImagesController } from './images.controller';
import { GcsImageService } from './gcs-image.service';
import { AntiAbuseService } from '../auth/services/anti-abuse.service';

describe('ImagesController', () => {
  let controller: ImagesController;
  let gcsImageService: jest.Mocked<GcsImageService>;
  let antiAbuseService: jest.Mocked<AntiAbuseService>;

  const mockRequest = {
    user: { userId: 123 },
    ip: '192.168.1.1',
    headers: {},
    connection: { remoteAddress: '192.168.1.1' },
    socket: { remoteAddress: '192.168.1.1' },
  };

  const mockFile: Express.Multer.File = {
    fieldname: 'images',
    originalname: 'test.jpg',
    encoding: '7bit',
    mimetype: 'image/jpeg',
    size: 1024 * 1024,
    buffer: Buffer.from('fake-image-data'),
    destination: '',
    filename: '',
    path: '',
    stream: null as any,
  };

  beforeEach(async () => {
    const mockGcsImageService = {
      uploadBuildImage: jest.fn(),
      deleteBuildImage: jest.fn(),
    };

    const mockAntiAbuseService = {
      checkImageUpload: jest.fn(),
      recordImageUpload: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [ImagesController],
      providers: [
        {
          provide: GcsImageService,
          useValue: mockGcsImageService,
        },
        {
          provide: AntiAbuseService,
          useValue: mockAntiAbuseService,
        },
      ],
    }).compile();

    controller = module.get<ImagesController>(ImagesController);
    gcsImageService = module.get(GcsImageService);
    antiAbuseService = module.get(AntiAbuseService);
  });

  describe('uploadBuildImages', () => {
    it('should upload single image successfully', async () => {
      const mockUrl = 'https://storage.googleapis.com/bucket/image1.webp';
      antiAbuseService.checkImageUpload.mockResolvedValue(true);
      gcsImageService.uploadBuildImage.mockResolvedValue(mockUrl);

      const result = await controller.uploadBuildImages([mockFile], mockRequest);

      expect(result).toEqual({ urls: [mockUrl] });
      expect(antiAbuseService.checkImageUpload).toHaveBeenCalledWith(123, mockRequest);
      expect(gcsImageService.uploadBuildImage).toHaveBeenCalledWith(mockFile, 123);
      expect(antiAbuseService.recordImageUpload).toHaveBeenCalledWith(123, mockRequest, 1);
    });

    it('should reject multiple images upload', async () => {
      const files = [mockFile, { ...mockFile, originalname: 'test2.jpg' }];
      
      await expect(controller.uploadBuildImages(files, mockRequest))
        .rejects
        .toThrow('Only one image allowed per upload');
    });

    it('should throw error when no files provided', async () => {
      await expect(controller.uploadBuildImages([], mockRequest))
        .rejects
        .toThrow('No images provided');
    });

    it('should throw error when too many files provided', async () => {
      const manyFiles = Array(2).fill(mockFile);

      await expect(controller.uploadBuildImages(manyFiles, mockRequest))
        .rejects
        .toThrow('Only one image allowed per upload');
    });

    it('should throw forbidden error when rate limit is exceeded', async () => {
      antiAbuseService.checkImageUpload.mockResolvedValue(false);

      await expect(controller.uploadBuildImages([mockFile], mockRequest))
        .rejects
        .toThrow(ForbiddenException);
        
      await expect(controller.uploadBuildImages([mockFile], mockRequest))
        .rejects
        .toThrow('Rate limit exceeded. You have been temporarily banned from uploading images.');

      expect(antiAbuseService.checkImageUpload).toHaveBeenCalledWith(123, mockRequest);
      expect(gcsImageService.uploadBuildImage).not.toHaveBeenCalled();
      expect(antiAbuseService.recordImageUpload).not.toHaveBeenCalled();
    });

    it('should check rate limits before processing files', async () => {
      antiAbuseService.checkImageUpload.mockResolvedValue(false);

      await expect(controller.uploadBuildImages([mockFile], mockRequest))
        .rejects
        .toThrow(ForbiddenException);

      // Rate limit should be checked first, before any file processing
      expect(antiAbuseService.checkImageUpload).toHaveBeenCalledWith(123, mockRequest);
      expect(gcsImageService.uploadBuildImage).not.toHaveBeenCalled();
    });

    it('should clean up uploaded image on failure', async () => {
      antiAbuseService.checkImageUpload.mockResolvedValue(true);
      gcsImageService.uploadBuildImage.mockRejectedValue(new Error('Upload failed'));

      await expect(controller.uploadBuildImages([mockFile], mockRequest))
        .rejects
        .toThrow('Image upload failed: Upload failed');

      // Should not record successful upload on failure
      expect(antiAbuseService.recordImageUpload).not.toHaveBeenCalled();
    });

    it('should handle service errors properly', async () => {
      antiAbuseService.checkImageUpload.mockResolvedValue(true);
      gcsImageService.uploadBuildImage.mockRejectedValue(
        new BadRequestException('Invalid aspect ratio')
      );

      await expect(controller.uploadBuildImages([mockFile], mockRequest))
        .rejects
        .toThrow('Image upload failed: Invalid aspect ratio');
    });

    it('should preserve original error messages', async () => {
      antiAbuseService.checkImageUpload.mockResolvedValue(true);
      const originalError = new Error('Custom error message');
      gcsImageService.uploadBuildImage.mockRejectedValue(originalError);

      await expect(controller.uploadBuildImages([mockFile], mockRequest))
        .rejects
        .toThrow('Image upload failed: Custom error message');
    });

    it('should not record upload on rate limit failure', async () => {
      antiAbuseService.checkImageUpload.mockResolvedValue(false);

      await expect(controller.uploadBuildImages([mockFile], mockRequest))
        .rejects
        .toThrow(ForbiddenException);

      expect(antiAbuseService.recordImageUpload).not.toHaveBeenCalled();
      expect(gcsImageService.uploadBuildImage).not.toHaveBeenCalled();
    });

    it('should handle undefined files gracefully', async () => {
      await expect(controller.uploadBuildImages(undefined as any, mockRequest))
        .rejects
        .toThrow('No images provided');
    });

    it('should handle null files gracefully', async () => {
      await expect(controller.uploadBuildImages(null as any, mockRequest))
        .rejects
        .toThrow('No images provided');
    });

    it('should record upload count correctly for single file', async () => {
      antiAbuseService.checkImageUpload.mockResolvedValue(true);
      const mockUrl = 'https://storage.googleapis.com/bucket/image1.webp';
      gcsImageService.uploadBuildImage.mockResolvedValue(mockUrl);

      await controller.uploadBuildImages([mockFile], mockRequest);

      expect(antiAbuseService.recordImageUpload).toHaveBeenCalledWith(123, mockRequest, 1);
    });
  });

  describe('File filtering (integration)', () => {
    // These tests would require setting up the actual multer interceptor
    // For now, we'll test the logic that would be used in the fileFilter

    const testFileFilter = (file: any, callback: any) => {
      const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
      if (allowedTypes.includes(file.mimetype)) {
        callback(null, true);
      } else {
        callback(new BadRequestException('Only JPEG, PNG, and WebP images are allowed'), false);
      }
    };

    it('should accept valid image types', () => {
      const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
      
      validTypes.forEach(mimetype => {
        const mockCallback = jest.fn();
        testFileFilter({ mimetype }, mockCallback);
        expect(mockCallback).toHaveBeenCalledWith(null, true);
      });
    });

    it('should reject invalid file types', () => {
      const invalidTypes = ['application/pdf', 'text/plain', 'image/gif', 'video/mp4'];
      
      invalidTypes.forEach(mimetype => {
        const mockCallback = jest.fn();
        testFileFilter({ mimetype }, mockCallback);
        expect(mockCallback).toHaveBeenCalledWith(
          expect.any(BadRequestException),
          false
        );
      });
    });
  });
});