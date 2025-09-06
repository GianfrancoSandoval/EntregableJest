import { Test, TestingModule } from '@nestjs/testing';
import { NotebooksService } from './notebooks.service';
import { Notebook } from './entities/notebook.entity';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateNotebookDto } from './dto/create-notebook.dto';

describe('NotebooksService (Unit)', () => {
  let service: NotebooksService;
  let repo: Repository<Notebook>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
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

    service = module.get<NotebooksService>(NotebooksService);
    repo = module.get<Repository<Notebook>>(getRepositoryToken(Notebook));
  });

  it('Service should be defined', () => {
    expect(service).toBeDefined();
  });

  it('findAll should return notebooks', async () => {
    const mockNotebooks = [{ id: 1, title: 'Test', content: 'Content' }];
    jest.spyOn(repo, 'find').mockResolvedValueOnce(mockNotebooks);

    const result = await service.findAll();
    expect(result).toEqual(mockNotebooks);
    expect(repo.find).toHaveBeenCalled();
  });

  it('create should save a notebook', async () => {
    const dto: CreateNotebookDto = { title: 'New', content: 'Content' };
    const mockNotebook = { id: 2, ...dto };

    jest.spyOn(repo, 'create').mockReturnValueOnce(mockNotebook);
    jest.spyOn(repo, 'save').mockResolvedValueOnce(mockNotebook);

    const result = await service.create(dto);
    expect(result).toEqual(mockNotebook);
    expect(repo.create).toHaveBeenCalledWith(dto);
    expect(repo.save).toHaveBeenCalledWith(mockNotebook);
  });
});