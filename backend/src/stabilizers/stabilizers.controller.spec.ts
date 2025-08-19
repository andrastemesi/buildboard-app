import { Test, TestingModule } from '@nestjs/testing';
import { StabilizersController } from './stabilizers.controller';
import { StabilizersService } from './stabilizers.service';
import { PaginationQueryDto } from '../shared/dto/pagination-query.dto';

describe('StabilizersController', () => {
  let controller: StabilizersController;
  let service: StabilizersService;

  const mockStabilizersService = {
    findAll: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [StabilizersController],
      providers: [
        {
          provide: StabilizersService,
          useValue: mockStabilizersService,
        },
      ],
    }).compile();

    controller = module.get<StabilizersController>(StabilizersController);
    service = module.get<StabilizersService>(StabilizersService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('findAll', () => {
    it('should call the service with the correct parameters', () => {
      const paginationQuery: PaginationQueryDto = { limit: 10, search: 'test' };
      controller.findAll(paginationQuery);
      expect(service.findAll).toHaveBeenCalledWith(paginationQuery);
    });

    it('should return the result from the service', () => {
      const result = [{ id: 1, name: 'Test Stabilizer' }];
      mockStabilizersService.findAll.mockReturnValue(result);
      const paginationQuery: PaginationQueryDto = { search: 'test' };
      expect(controller.findAll(paginationQuery)).toBe(result);
    });
  });
});
