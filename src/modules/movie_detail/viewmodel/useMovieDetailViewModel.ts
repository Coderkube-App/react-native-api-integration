import { useState, useEffect, useCallback } from 'react';
import { MovieDetailEntity } from '../../../domain/entities/MovieDetailEntity';
import { MovieProvider } from '../../../data/providers/MovieProvider';
import { MovieRepositoryImpl } from '../../../data/repositories/MovieRepositoryImpl';

const movieProvider = new MovieProvider();
const movieRepository = new MovieRepositoryImpl(movieProvider);

export const useMovieDetailViewModel = (movieId?: number) => {
  const [movieDetail, setMovieDetail] = useState<MovieDetailEntity | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const fetchMovieDetail = useCallback(async (id: number) => {
    try {
      setIsLoading(true);
      const detail = await movieRepository.getMovieDetail(id);
      setMovieDetail(detail);
    } catch (error) {
      console.error('Error fetching movie details:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (movieId) {
      fetchMovieDetail(movieId);
    }
  }, [movieId, fetchMovieDetail]);

  return {
    movieDetail,
    isLoading,
  };
};
