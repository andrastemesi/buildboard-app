import { Test, TestingModule } from '@nestjs/testing';
import { PlatesController } from './plates.controller';
import { PlatesService } from './plates.service';
import { PaginationQueryDto } from '../shared/dto/pagination-query.dto';

describe('PlatesController', () => {
  let controller: PlatesController;
  let service: PlatesService;

  const mockPlatesService = {
    findAll: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PlatesController],
      providers: [
        {
          provide: PlatesService,
          useValue: mockPlatesService,
        },
      ],
    }).compile();

    controller = module.get<PlatesController>(PlatesController);
    service = module.get<PlatesService>(PlatesService);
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
      const result = [{ id: 1, name: 'Test Plate' }];
      mockPlatesService.findAll.mockReturnValue(result);
      const paginationQuery: PaginationQueryDto = { search: 'test' };
      expect(controller.findAll(paginationQuery)).toBe(result);
    });
  });
});
