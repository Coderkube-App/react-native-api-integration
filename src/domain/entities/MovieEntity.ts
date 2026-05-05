export interface MovieEntity {
  id: number;
  title: string;
  releaseDate: string;
  voteAverage: number;
  posterPath: string;
  overview: string;
}

export const getFullPosterPath = (posterPath: string) => `https://image.tmdb.org/t/p/w500${posterPath}`;
