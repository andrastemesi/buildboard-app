import { Test, TestingModule } from '@nestjs/testing';
import { SwitchesController } from './switches.controller';
import { SwitchesService } from './switches.service';
import { PaginationQueryDto } from '../shared/dto/pagination-query.dto';

describe('SwitchesController', () => {
  let controller: SwitchesController;
  let service: SwitchesService;

  const mockSwitchesService = {
    findAll: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [SwitchesController],
      providers: [
        {
          provide: SwitchesService,
          useValue: mockSwitchesService,
        },
      ],
    }).compile();

    controller = module.get<SwitchesController>(SwitchesController);
    service = module.get<SwitchesService>(SwitchesService);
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
      const result = [{ id: 1, name: 'Test Switch' }];
      mockSwitchesService.findAll.mockReturnValue(result);
      const paginationQuery: PaginationQueryDto = { search: 'test' };
      expect(controller.findAll(paginationQuery)).toBe(result);
    });
  });
});
