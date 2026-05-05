export class ApiEndpoints {
  static readonly baseUrl = 'https://api.themoviedb.org/3';
  static readonly apiKey = 'YOUR_API_KEY_HERE';

  static discoverMovies(page: number): string {
    return `/discover/movie?api_key=${this.apiKey}&page=${page}`;
  }

  static movieDetail(movieId: number): string {
    return `/movie/${movieId}?api_key=${this.apiKey}`;
  }
}
