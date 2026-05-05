import { MovieDetailEntity } from '../../domain/entities/MovieDetailEntity';

export interface MovieDetailModel extends MovieDetailEntity {}

export const MovieDetailModelMapper = {
  fromJson(json: any): MovieDetailModel {
    return {
      id: json.id ?? 0,
      title: json.title ?? '',
      releaseDate: json.release_date ?? '',
      voteAverage: json.vote_average ?? 0,
      posterPath: json.poster_path ?? '',
      backdropPath: json.backdrop_path ?? '',
      overview: json.overview ?? '',
      genres: json.genres?.map((g: any) => g.name) ?? [],
      languages: json.spoken_languages?.map((l: any) => l.english_name) ?? [],
      productionCompanies: json.production_companies?.map((pc: any) => pc.name) ?? [],
    };
  },

  toJson(model: MovieDetailModel): any {
    return {
      id: model.id,
      title: model.title,
      release_date: model.releaseDate,
      vote_average: model.voteAverage,
      poster_path: model.posterPath,
      backdrop_path: model.backdropPath,
      overview: model.overview,
      genres: model.genres,
      spoken_languages: model.languages,
      production_companies: model.productionCompanies,
    };
  },
};
