const API_KEY = '4e44d9029b1270a757cddc766a1bcb63';
const BASE_URL = 'https://api.themoviedb.org/3';
export const IMG_BASE = 'https://image.tmdb.org/t/p';

const get = async (path, params = {}) => {
  const url = new URL(`${BASE_URL}${path}`);
  url.searchParams.set('api_key', API_KEY);
  Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));
  const res = await fetch(url.toString());
  if (!res.ok) throw new Error(`TMDB error: ${res.status}`);
  return res.json();
};

export const getTrending = () => get('/trending/movie/week');
export const getNowPlaying = () => get('/movie/now_playing');
export const getPopular = (page = 1) => get('/movie/popular', { page });
export const getTopRated = (page = 1) => get('/movie/top_rated', { page });
export const getUpcoming = () => get('/movie/upcoming');
export const getMovieDetails = (id) => get(`/movie/${id}`, { append_to_response: 'credits,videos,similar,images' });
export const searchMovies = (query, page = 1) => get('/search/movie', { query, page });
export const getGenres = () => get('/genre/movie/list');
export const getMoviesByGenre = (genreId, page = 1) => get('/discover/movie', { with_genres: genreId, sort_by: 'popularity.desc', page });
export const getMoviesByYear = (year, page = 1) => get('/discover/movie', { primary_release_year: year, sort_by: 'popularity.desc', page });
