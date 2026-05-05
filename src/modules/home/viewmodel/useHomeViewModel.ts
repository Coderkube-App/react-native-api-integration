import { useState, useEffect, useCallback } from 'react';
import { MovieEntity } from '../../../domain/entities/MovieEntity';
import { MovieRepository } from '../../../domain/repositories/MovieRepository';
import { MovieRepositoryImpl } from '../../../data/repositories/MovieRepositoryImpl';
import { MovieProvider } from '../../../data/providers/MovieProvider';

// In a real app, you might use a DI container or Context
const movieProvider = new MovieProvider();
const movieRepository = new MovieRepositoryImpl(movieProvider);

export const useHomeViewModel = () => {
  const [movies, setMovies] = useState<MovieEntity[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isMoreLoading, setIsMoreLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [canLoadMore, setCanLoadMore] = useState(true);

  const fetchMovies = useCallback(async (isLoadMore = false) => {
    if (isLoadMore) {
      if (isMoreLoading || !canLoadMore) return;
      setIsMoreLoading(true);
    } else {
      if (isLoading) return;
      setIsLoading(true);
      setErrorMessage('');
      setCurrentPage(1);
      setCanLoadMore(true);
    }

    try {
      const pageToFetch = isLoadMore ? currentPage + 1 : 1;
      const movieList = await movieRepository.getMovies(pageToFetch);
      
      if (isLoadMore) {
        setMovies(prev => [...prev, ...movieList]);
      } else {
        setMovies(movieList);
      }

      if (movieList.length === 0) {
        setCanLoadMore(false);
      } else {
        setCurrentPage(pageToFetch);
      }
    } catch (error: any) {
      if (!isLoadMore) {
        setErrorMessage(`Failed to fetch movies: ${error.message}`);
      }
      console.error('Error fetching movies:', error);
    } finally {
      setIsLoading(false);
      setIsMoreLoading(false);
    }
  }, [currentPage, isLoading, isMoreLoading, canLoadMore]);

  const loadMore = () => {
    fetchMovies(true);
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  return {
    movies,
    isLoading,
    isMoreLoading,
    errorMessage,
    fetchMovies,
    loadMore,
  };
};
