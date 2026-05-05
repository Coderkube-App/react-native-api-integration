import { apiClient } from '../../core/network/apiClient';
import { ApiEndpoints } from '../../core/network/ApiEndpoints';
import { MovieModel, MovieModelMapper } from '../models/MovieModel';
import { MovieDetailModel, MovieDetailModelMapper } from '../models/MovieDetailModel';

export class MovieProvider {
  async getMovies(page: number): Promise<MovieModel[]> {
    try {
      const response = await apiClient.get(ApiEndpoints.discoverMovies(page));
      const results = response.data.results as any[];
      return results.map(json => MovieModelMapper.fromJson(json));
    } catch (error) {
      throw error;
    }
  }

  async getMovieDetail(movieId: number): Promise<MovieDetailModel> {
    try {
      const response = await apiClient.get(ApiEndpoints.movieDetail(movieId));
      return MovieDetailModelMapper.fromJson(response.data);
    } catch (error) {
      throw error;
    }
  }
}
