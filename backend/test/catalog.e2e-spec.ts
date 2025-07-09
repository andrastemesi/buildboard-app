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
  });

  afterAll(async () => {
    await app.close();
  });

  describe('/cases (GET)', () => {
    it('should return a list of cases', () => {
      return request(app.getHttpServer())
        .get('/cases')
        .expect(200)
        .expect((res) => {
          expect(res.body).toHaveLength(3);
          expect(res.body[0].name).toBe('Tofu60');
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
          expect(res.body[0].name).toBe('Bakeneko60');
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

  describe('/plates (GET)', () => {
    it('should return a list of plates', () => {
      return request(app.getHttpServer())
        .get('/plates')
        .expect(200)
        .expect((res) => {
          expect(res.body).toHaveLength(3);
          expect(res.body[0].name).toBe('DZ60 Plate');
        });
    });

    it('should filter plates by name', () => {
      return request(app.getHttpServer())
        .get('/plates?search=DZ60')
        .expect(200)
        .expect((res) => {
          expect(res.body).toHaveLength(1);
          expect(res.body[0].name).toBe('DZ60 Plate');
        });
    });

    it('should filter multiple plates by prefix', () => {
      return request(app.getHttpServer())
        .get('/plates?search=KBD')
        .expect(200)
        .expect((res) => {
          expect(res.body).toHaveLength(1);
          expect(res.body[0].name).toBe('KBD67 Lite Plate');
        });
    });

    it('should paginate results with limit', () => {
      return request(app.getHttpServer())
        .get('/plates?limit=1')
        .expect(200)
        .expect((res) => {
          expect(res.body).toHaveLength(1);
        });
    });

    it('should paginate results with skip', () => {
      return request(app.getHttpServer())
        .get('/plates?skip=1&limit=1')
        .expect(200)
        .expect((res) => {
          expect(res.body).toHaveLength(1);
          expect(res.body[0].name).toBe('KBD67 Lite Plate');
        });
    });

    it('should return an empty array for a search with no matches', () => {
      return request(app.getHttpServer())
        .get('/plates?search=nonexistent')
        .expect(200)
        .expect((res) => {
          expect(res.body).toHaveLength(0);
        });
    });
  });

  describe('/stabilizers (GET)', () => {
    it('should return a list of stabilizers', () => {
      return request(app.getHttpServer())
        .get('/stabilizers')
        .expect(200)
        .expect((res) => {
          expect(res.body).toHaveLength(3);
          expect(res.body[0].name).toBe('Durock V2');
        });
    });

    it('should filter stabilizers by name', () => {
      return request(app.getHttpServer())
        .get('/stabilizers?search=Durock')
        .expect(200)
        .expect((res) => {
          expect(res.body).toHaveLength(1);
          expect(res.body[0].name).toBe('Durock V2');
        });
    });

    it('should filter multiple stabilizers by prefix', () => {
      return request(app.getHttpServer())
        .get('/stabilizers?search=G')
        .expect(200)
        .expect((res) => {
          expect(res.body).toHaveLength(1);
          expect(res.body[0].name).toBe('GMK');
        });
    });

    it('should paginate results with limit', () => {
      return request(app.getHttpServer())
        .get('/stabilizers?limit=1')
        .expect(200)
        .expect((res) => {
          expect(res.body).toHaveLength(1);
        });
    });

    it('should paginate results with skip', () => {
      return request(app.getHttpServer())
        .get('/stabilizers?skip=1&limit=1')
        .expect(200)
        .expect((res) => {
          expect(res.body).toHaveLength(1);
          expect(res.body[0].name).toBe('GMK');
        });
    });

    it('should return an empty array for a search with no matches', () => {
      return request(app.getHttpServer())
        .get('/stabilizers?search=nonexistent')
        .expect(200)
        .expect((res) => {
          expect(res.body).toHaveLength(0);
        });
    });
  });

  describe('/switches (GET)', () => {
    it('should return a list of switches', () => {
      return request(app.getHttpServer())
        .get('/switches')
        .expect(200)
        .expect((res) => {
          expect(res.body).toHaveLength(3);
          expect(res.body[0].name).toBe('Gateron Ink Black');
        });
    });

    it('should filter switches by name', () => {
      return request(app.getHttpServer())
        .get('/switches?search=Gateron')
        .expect(200)
        .expect((res) => {
          expect(res.body).toHaveLength(1);
          expect(res.body[0].name).toBe('Gateron Ink Black');
        });
    });

    it('should filter multiple switches by prefix', () => {
      return request(app.getHttpServer())
        .get('/switches?search=K')
        .expect(200)
        .expect((res) => {
          expect(res.body).toHaveLength(1);
          expect(res.body[0].name).toBe('Kailh Box Jade');
        });
    });

    it('should paginate results with limit', () => {
      return request(app.getHttpServer())
        .get('/switches?limit=1')
        .expect(200)
        .expect((res) => {
          expect(res.body).toHaveLength(1);
        });
    });

    it('should paginate results with skip', () => {
      return request(app.getHttpServer())
        .get('/switches?skip=1&limit=1')
        .expect(200)
        .expect((res) => {
          expect(res.body).toHaveLength(1);
          expect(res.body[0].name).toBe('Holy Panda');
        });
    });

    it('should return an empty array for a search with no matches', () => {
      return request(app.getHttpServer())
        .get('/switches?search=nonexistent')
        .expect(200)
        .expect((res) => {
          expect(res.body).toHaveLength(0);
        });
    });
  });

  describe('/keycaps (GET)', () => {
    it('should return a list of keycaps', () => {
      return request(app.getHttpServer())
        .get('/keycaps')
        .expect(200)
        .expect((res) => {
          expect(res.body).toHaveLength(2);
          expect(res.body[0].name).toBe('GMK Oblivion');
        });
    });

    it('should filter keycaps by name', () => {
      return request(app.getHttpServer())
        .get('/keycaps?search=GMK')
        .expect(200)
        .expect((res) => {
          expect(res.body).toHaveLength(1);
          expect(res.body[0].name).toBe('GMK Oblivion');
        });
    });

    it('should filter multiple keycaps by prefix', () => {
      return request(app.getHttpServer())
        .get('/keycaps?search=ePBT')
        .expect(200)
        .expect((res) => {
          expect(res.body).toHaveLength(1);
          expect(res.body[0].name).toBe('ePBT Kuro Shiro');
        });
    });

    it('should paginate results with limit', () => {
      return request(app.getHttpServer())
        .get('/keycaps?limit=1')
        .expect(200)
        .expect((res) => {
          expect(res.body).toHaveLength(1);
        });
    });

    it('should paginate results with skip', () => {
      return request(app.getHttpServer())
        .get('/keycaps?skip=1&limit=1')
        .expect(200)
        .expect((res) => {
          expect(res.body).toHaveLength(1);
          expect(res.body[0].name).toBe('ePBT Kuro Shiro');
        });
    });

    it('should return an empty array for a search with no matches', () => {
      return request(app.getHttpServer())
        .get('/keycaps?search=nonexistent')
        .expect(200)
        .expect((res) => {
          expect(res.body).toHaveLength(0);
        });
    });
  });
});
