import { Test, TestingModule } from '@nestjs/testing';
import { NotebooksController } from './notebooks.controller';
import { NotebooksService } from './notebooks.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Notebook } from './entities/notebook.entity';
import { Repository } from 'typeorm';
import { CreateNotebookDto } from './dto/create-notebook.dto';

describe('NotebooksController (Unit)', () => {
  let controller: NotebooksController;
  let service: NotebooksService;
  let repo: Repository<Notebook>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [NotebooksController],
      providers: [
        NotebooksService,
        {
          provide: getRepositoryToken(Notebook),
          useValue: {
            find: jest.fn(),
            create: jest.fn(),
            save: jest.fn(),
          },
        },
      ],
    }).compile();

    controller = module.get<NotebooksController>(NotebooksController);
    service = module.get<NotebooksService>(NotebooksService);
    repo = module.get<Repository<Notebook>>(getRepositoryToken(Notebook));
  });

  it('Controller should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('findAll should return an array of notebooks', async () => {
    const mockNotebooks = [{ id: 1, title: 'Test', content: 'Content' }];
    jest.spyOn(service, 'findAll').mockResolvedValueOnce(mockNotebooks);

    const result = await controller.findAll();
    expect(result).toEqual(mockNotebooks);
    expect(service.findAll).toHaveBeenCalled();
  });

  it('create should return a notebook', async () => {
    const dto: CreateNotebookDto = { title: 'New', content: 'Content' };
    const mockNotebook = { id: 2, ...dto };
    jest.spyOn(service, 'create').mockResolvedValueOnce(mockNotebook);

    const result = await controller.create(dto);
    expect(result).toEqual(mockNotebook);
    expect(service.create).toHaveBeenCalledWith(dto);
  });
});