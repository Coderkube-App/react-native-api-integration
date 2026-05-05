export interface MovieDetailEntity {
  id: number;
  title: string;
  releaseDate: string;
  voteAverage: number;
  posterPath: string;
  backdropPath: string;
  overview: string;
  genres: string[];
  languages: string[];
  productionCompanies: string[];
}

export const getFullPosterPath = (posterPath: string) => `https://image.tmdb.org/t/p/w500${posterPath}`;
export const getFullBackdropPath = (backdropPath: string) => `https://image.tmdb.org/t/p/original${backdropPath}`;
