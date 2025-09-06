import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppModule } from '../../src/app.module';
import { Notebook } from '../../src/notebooks/entities/notebook.entity';

describe('Notebooks Integration', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const module: TestingModule = await Test.createTestingModule({
      imports: [
        TypeOrmModule.forRoot({
          type: 'sqlite',
          database: ':memory:',
          entities: [Notebook],
          synchronize: true,
        }),
        AppModule,
      ],
    }).compile();

    app = module.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('POST /notebooks should create a notebook', async () => {
    const dto = { title: 'Integration', content: 'Test' };
    const res = await request(app.getHttpServer())
      .post('/notebooks')
      .send(dto)
      .expect(201);

    expect(res.body).toMatchObject(dto);
    expect(res.body.id).toBeDefined();
  });

  it('GET /notebooks should return notebooks', async () => {
    const res = await request(app.getHttpServer())
      .get('/notebooks')
      .expect(200);

    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
  });
});