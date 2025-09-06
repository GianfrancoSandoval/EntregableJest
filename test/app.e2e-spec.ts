import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';  
import { AppModule } from './../src/app.module';

describe('NotebooksController (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('GET /notebooks (should return an empty array initially)', async () => {
    return request(app.getHttpServer())
      .get('/notebooks')
      .expect(200)
      .expect([]);
  });

  it('POST /notebooks (should create a notebook)', async () => {
    const notebookDto = { title: 'My Notebook', content: 'Some content' };

    return request(app.getHttpServer())
      .post('/notebooks')
      .send(notebookDto)
      .expect(201)
      .then((response) => {
        expect(response.body).toHaveProperty('id');
        expect(response.body.title).toBe(notebookDto.title);
        expect(response.body.content).toBe(notebookDto.content);
      });
  });

  it('GET /notebooks (should return created notebooks)', async () => {
    return request(app.getHttpServer())
      .get('/notebooks')
      .expect(200)
      .then((response) => {
        expect(Array.isArray(response.body)).toBe(true);
        expect(response.body.length).toBeGreaterThan(0);
      });
  });
});