import { MovieRepository } from '../../domain/repositories/MovieRepository';
import { MovieEntity } from '../../domain/entities/MovieEntity';
import { MovieDetailEntity } from '../../domain/entities/MovieDetailEntity';
import { MovieProvider } from '../providers/MovieProvider';

export class MovieRepositoryImpl implements MovieRepository {
  private movieProvider: MovieProvider;

  constructor(movieProvider: MovieProvider) {
    this.movieProvider = movieProvider;
  }

  async getMovies(page: number): Promise<MovieEntity[]> {
    return await this.movieProvider.getMovies(page);
  }

  async getMovieDetail(movieId: number): Promise<MovieDetailEntity> {
    return await this.movieProvider.getMovieDetail(movieId);
  }
}
