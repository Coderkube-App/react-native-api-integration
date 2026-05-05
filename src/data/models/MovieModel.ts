import { MovieEntity } from '../../domain/entities/MovieEntity';

export interface MovieModel extends MovieEntity {}

export const MovieModelMapper = {
  fromJson(json: any): MovieModel {
    return {
      id: json.id ?? 0,
      title: json.title ?? '',
      releaseDate: json.release_date ?? '',
      voteAverage: json.vote_average ?? 0,
      posterPath: json.poster_path ?? '',
      overview: json.overview ?? '',
    };
  },

  toJson(model: MovieModel): any {
    return {
      id: model.id,
      title: model.title,
      release_date: model.releaseDate,
      vote_average: model.voteAverage,
      poster_path: model.posterPath,
      overview: model.overview,
    };
  },
};
