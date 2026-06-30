import axios, { type AxiosResponse } from "axios";
import type { Movie } from "../types/movie";

interface TMDBResponse {
  page: number;
  results: Movie[];
  total_pages: number;
  total_results: number;
}

export const fetchMovies = async (query: string): Promise<Movie[]> => {
  if (!query.trim()) return [];

  const token = import.meta.env.VITE_TMDB_TOKEN;

  const response: AxiosResponse<TMDBResponse> = await axios.get(
    "https://api.themoviedb.org/3/search/movie",
    {
      params: {
        query: query,
        include_adult: false,
        language: "uk-UA",
      },
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );

  return response.data.results;
};
