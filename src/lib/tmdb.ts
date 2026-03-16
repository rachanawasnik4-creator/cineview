const API_KEY = "2dca580c2a14b55200e784d157207b4d";
const BASE_URL = "https://api.themoviedb.org/3";
const IMG_BASE = "https://image.tmdb.org/t/p";

export const getImageUrl = (path: string | null, size: string = "w500") =>
  path ? `${IMG_BASE}/${size}${path}` : null;

export const getBackdropUrl = (path: string | null) =>
  getImageUrl(path, "original");

export interface Movie {
  id: number;
  title: string;
  name?: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  vote_average: number;
  release_date?: string;
  first_air_date?: string;
  genre_ids: number[];
  media_type?: string;
}

export interface MovieDetails extends Movie {
  runtime: number;
  genres: { id: number; name: string }[];
  tagline: string;
  status: string;
  revenue: number;
  budget: number;
  production_companies: { id: number; name: string; logo_path: string | null }[];
}

export interface Video {
  id: string;
  key: string;
  name: string;
  site: string;
  type: string;
}

const fetchTMDB = async <T>(endpoint: string, params: Record<string, string> = {}): Promise<T> => {
  const url = new URL(`${BASE_URL}${endpoint}`);
  url.searchParams.set("api_key", API_KEY);
  url.searchParams.set("language", "en-US");
  Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));

  const res = await fetch(url.toString());
  if (!res.ok) throw new Error(`TMDB API error: ${res.status}`);
  return res.json();
};

export const getTrending = () =>
  fetchTMDB<{ results: Movie[] }>("/trending/movie/week").then((r) => r.results);

export const getPopular = (page = "1") =>
  fetchTMDB<{ results: Movie[]; total_pages: number }>("/movie/popular", { page });

export const getTopRated = (page = "1") =>
  fetchTMDB<{ results: Movie[] }>("/movie/top_rated", { page }).then((r) => r.results);

export const getNowPlaying = () =>
  fetchTMDB<{ results: Movie[] }>("/movie/now_playing").then((r) => r.results);

export const getUpcoming = () =>
  fetchTMDB<{ results: Movie[] }>("/movie/upcoming").then((r) => r.results);

export const getMoviesByGenre = (genreId: number) =>
  fetchTMDB<{ results: Movie[] }>("/discover/movie", {
    with_genres: genreId.toString(),
    sort_by: "popularity.desc",
  }).then((r) => r.results);

export const getMovieDetails = (id: number) =>
  fetchTMDB<MovieDetails>(`/movie/${id}`);

export const getMovieVideos = (id: number) =>
  fetchTMDB<{ results: Video[] }>(`/movie/${id}/videos`).then((r) => r.results);

export const getSimilarMovies = (id: number) =>
  fetchTMDB<{ results: Movie[] }>(`/movie/${id}/similar`).then((r) => r.results);

export const searchMovies = (query: string) =>
  fetchTMDB<{ results: Movie[] }>("/search/movie", { query }).then((r) => r.results);

export const GENRES: Record<number, string> = {
  28: "Action",
  12: "Adventure",
  16: "Animation",
  35: "Comedy",
  80: "Crime",
  99: "Documentary",
  18: "Drama",
  10751: "Family",
  14: "Fantasy",
  36: "History",
  27: "Horror",
  10402: "Music",
  9648: "Mystery",
  10749: "Romance",
  878: "Science Fiction",
  10770: "TV Movie",
  53: "Thriller",
  10752: "War",
  37: "Western",
};

export const GENRE_ROWS = [
  { id: 28, name: "Action Movies" },
  { id: 35, name: "Comedy Movies" },
  { id: 27, name: "Horror Movies" },
  { id: 878, name: "Sci-Fi Movies" },
  { id: 10749, name: "Romance Movies" },
  { id: 99, name: "Documentaries" },
];
