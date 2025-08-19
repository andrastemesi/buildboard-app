import { Test, TestingModule } from '@nestjs/testing';
import { PcbsController } from './pcbs.controller';
import { PcbsService } from './pcbs.service';
import { PaginationQueryDto } from '../shared/dto/pagination-query.dto';

describe('PcbsController', () => {
  let controller: PcbsController;
  let service: PcbsService;

  const mockPcbsService = {
    findAll: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PcbsController],
      providers: [
        {
          provide: PcbsService,
          useValue: mockPcbsService,
        },
      ],
    }).compile();

    controller = module.get<PcbsController>(PcbsController);
    service = module.get<PcbsService>(PcbsService);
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
      const result = [{ id: 1, name: 'Test Pcb' }];
      mockPcbsService.findAll.mockReturnValue(result);
      const paginationQuery: PaginationQueryDto = { search: 'test' };
      expect(controller.findAll(paginationQuery)).toBe(result);
    });
  });
});
