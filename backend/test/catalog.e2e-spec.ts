import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from '../src/app.module';
import { PrismaService } from '../src/prisma/prisma.service';

describe('Catalog (e2e)', () => {
  let app: INestApplication;
  let prisma: PrismaService;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    prisma = app.get<PrismaService>(PrismaService);

    await app.init();

    await prisma.case.deleteMany({});
    await prisma.pcb.deleteMany({});
    await prisma.case.createMany({
      data: [
        { name: 'Tofu60', manufacturer: 'KBDFans' },
        { name: 'Bakeneko60', manufacturer: 'CannonKeys' },
        { name: 'Blade65', manufacturer: 'KBDfans' },
        { name: 'CCCCCC', manufacturer: 'EEEEEE' },
        { name: 'DDDDDD', manufacturer: 'RRRRRR' },
      ],
    });
    await prisma.pcb.createMany({
      data: [
        { name: 'DZ60RGB', manufacturer: 'KBDFans', size: '60%', hotswap: true },
        { name: 'KBD67 Rev2', manufacturer: 'KBDFans', size: '65%', hotswap: false },
        { name: 'Discipline65', manufacturer: 'CFTKB', size: '65%', hotswap: false },
      ],
    });
  });

  afterAll(async () => {
    await prisma.case.deleteMany({});
    await prisma.pcb.deleteMany({});
    await app.close();
  });

  describe('/cases (GET)', () => {
    it('should return a list of cases', () => {
      return request(app.getHttpServer())
        .get('/cases')
        .expect(200)
        .expect((res) => {
          expect(res.body).toHaveLength(5);
          expect(res.body[0].name).toBe('Tofu60');
          expect(res.body[3].name).toBe('CCCCCC');
        });
    });

    it('should filter cases by name', () => {
      return request(app.getHttpServer())
        .get('/cases?search=Tofu')
        .expect(200)
        .expect((res) => {
          expect(res.body).toHaveLength(1);
          expect(res.body[0].name).toBe('Tofu60');
        });
    });

    it('should filter multiple cases by prefix', () => {
      return request(app.getHttpServer())
        .get('/cases?search=b')
        .expect(200)
        .expect((res) => {
          expect(res.body).toHaveLength(2);
          expect(res.body[0].name).toBe('Bakeneko60');
        });
    });

    it('should paginate results with limit', () => {
      return request(app.getHttpServer())
        .get('/cases?limit=2')
        .expect(200)
        .expect((res) => {
          expect(res.body).toHaveLength(2);
        });
    });

    it('should paginate results with skip', () => {
      return request(app.getHttpServer())
        .get('/cases?skip=1&limit=2')
        .expect(200)
        .expect((res) => {
          expect(res.body).toHaveLength(2);
          expect(res.body[1].name).toBe('Blade65');
        });
    });

    it('should return an empty array for a search with no matches', () => {
      return request(app.getHttpServer())
        .get('/cases?search=nonexistent')
        .expect(200)
        .expect((res) => {
          expect(res.body).toHaveLength(0);
        });
    });
  });

  describe('/pcbs (GET)', () => {
    it('should return a list of pcbs', () => {
      return request(app.getHttpServer())
        .get('/pcbs')
        .expect(200)
        .expect((res) => {
          expect(res.body).toHaveLength(3);
          expect(res.body[0].name).toBe('DZ60RGB');
        });
    });

    it('should filter pcbs by name', () => {
      return request(app.getHttpServer())
        .get('/pcbs?search=DZ60')
        .expect(200)
        .expect((res) => {
          expect(res.body).toHaveLength(1);
          expect(res.body[0].name).toBe('DZ60RGB');
        });
    });

    it('should filter multiple pcbs by prefix', () => {
      return request(app.getHttpServer())
        .get('/pcbs?search=D')
        .expect(200)
        .expect((res) => {
          expect(res.body).toHaveLength(2);
          expect(res.body[0].name).toBe('DZ60RGB');
          expect(res.body[1].name).toBe('Discipline65');
        });
    });

    it('should paginate results with limit', () => {
      return request(app.getHttpServer())
        .get('/pcbs?limit=1')
        .expect(200)
        .expect((res) => {
          expect(res.body).toHaveLength(1);
        });
    });

    it('should paginate results with skip', () => {
      return request(app.getHttpServer())
        .get('/pcbs?skip=1&limit=1')
        .expect(200)
        .expect((res) => {
          expect(res.body).toHaveLength(1);
          expect(res.body[0].name).toBe('KBD67 Rev2');
        });
    });

    it('should return an empty array for a search with no matches', () => {
      return request(app.getHttpServer())
        .get('/pcbs?search=nonexistent')
        .expect(200)
        .expect((res) => {
          expect(res.body).toHaveLength(0);
        });
    });
  });
});
