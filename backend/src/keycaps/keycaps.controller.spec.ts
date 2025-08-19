import { Test, TestingModule } from '@nestjs/testing';
import { KeycapsController } from './keycaps.controller';
import { KeycapsService } from './keycaps.service';
import { PaginationQueryDto } from '../shared/dto/pagination-query.dto';

describe('KeycapsController', () => {
  let controller: KeycapsController;
  let service: KeycapsService;

  const mockKeycapsService = {
    findAll: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [KeycapsController],
      providers: [
        {
          provide: KeycapsService,
          useValue: mockKeycapsService,
        },
      ],
    }).compile();

    controller = module.get<KeycapsController>(KeycapsController);
    service = module.get<KeycapsService>(KeycapsService);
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
      const result = [{ id: 1, name: 'Test Keycap' }];
      mockKeycapsService.findAll.mockReturnValue(result);
      const paginationQuery: PaginationQueryDto = { search: 'test' };
      expect(controller.findAll(paginationQuery)).toBe(result);
    });
  });
});
