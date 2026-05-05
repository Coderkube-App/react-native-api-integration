import { MovieEntity } from '../entities/MovieEntity';
import { MovieDetailEntity } from '../entities/MovieDetailEntity';

export interface MovieRepository {
  getMovies(page: number): Promise<MovieEntity[]>;
  getMovieDetail(movieId: number): Promise<MovieDetailEntity>;
}
