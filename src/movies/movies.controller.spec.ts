import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { MoviesController } from './movies.controller';
import { MoviesService } from './movies.service';
import { Movie } from './entities/movie.entity';

const mockMovie: Movie = { id: 1, title: 'Coco' } as Movie;

const mockMovieRepository = {
  find: jest.fn().mockResolvedValue([mockMovie]),
};

describe('MoviesController', () => {
  let controller: MoviesController;
  let service: MoviesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [MoviesController],
      providers: [
        MoviesService,
        {
          provide: getRepositoryToken(Movie),
          useValue: mockMovieRepository,
        },
      ],
    }).compile();

    controller = module.get<MoviesController>(MoviesController);
    service = module.get<MoviesService>(MoviesService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('getMovies should call listMovies and return an array', async () => {
    const spy = jest.spyOn(service, 'listMovies');
    const result = await controller.getMovies();

    expect(spy).toHaveBeenCalled();
    expect(Array.isArray(result)).toBe(true);
    expect(result).toEqual([mockMovie]);
  });
});
