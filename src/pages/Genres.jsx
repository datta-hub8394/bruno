import { useState, useEffect } from 'react';
import { getGenres, getMoviesByGenre } from '../api/tmdb';
import MovieCard from '../components/MovieCard';
import { ChevronLeft, ChevronRight, Tag } from 'lucide-react';

const GENRE_COLORS = [
  'from-red-900/40 to-red-800/20',
  'from-blue-900/40 to-blue-800/20',
  'from-purple-900/40 to-purple-800/20',
  'from-green-900/40 to-green-800/20',
  'from-yellow-900/40 to-yellow-800/20',
  'from-pink-900/40 to-pink-800/20',
  'from-orange-900/40 to-orange-800/20',
  'from-teal-900/40 to-teal-800/20',
];

export default function Genres() {
  const [genres, setGenres] = useState([]);
  const [selected, setSelected] = useState(null);
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [loadingGenres, setLoadingGenres] = useState(true);

  useEffect(() => {
    getGenres().then((d) => {
      setGenres(d.genres || []);
      setLoadingGenres(false);
    });
  }, []);

  useEffect(() => {
    if (!selected) return;
    const load = async () => {
      setLoading(true);
      try {
        const data = await getMoviesByGenre(selected.id, page);
        setMovies(data.results || []);
        setTotalPages(Math.min(data.total_pages || 1, 500));
      } catch (e) { console.error(e); }
      finally { setLoading(false); }
    };
    load();
    window.scrollTo({ top: 200, behavior: 'smooth' });
  }, [selected, page]);

  const handleGenre = (genre) => {
    setSelected(genre);
    setPage(1);
    setMovies([]);
  };

  return (
    <div className="min-h-screen bg-dark-900 pt-24 pb-16">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 bg-accent-red/20 rounded-xl flex items-center justify-center">
            <Tag size={20} className="text-accent-red" />
          </div>
          <div>
            <h1 className="text-3xl font-black text-white">Browse by Genre</h1>
            <p className="text-gray-500 text-sm">Find movies by category</p>
          </div>
        </div>

        {/* Genre grid */}
        {loadingGenres ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 mb-10">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="skeleton h-14 rounded-xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 mb-10">
            {genres.map((genre, i) => (
              <button
                key={genre.id}
                onClick={() => handleGenre(genre)}
                className={`relative overflow-hidden h-14 rounded-xl bg-gradient-to-br ${GENRE_COLORS[i % GENRE_COLORS.length]} border transition-all duration-200 text-sm font-semibold ${
                  selected?.id === genre.id
                    ? 'border-accent-red text-white shadow-lg shadow-red-900/30 scale-105'
                    : 'border-dark-500 text-gray-300 hover:text-white hover:border-gray-500 hover:scale-102'
                }`}
              >
                {genre.name}
                {selected?.id === genre.id && (
                  <div className="absolute inset-0 bg-accent-red/10 pointer-events-none" />
                )}
              </button>
            ))}
          </div>
        )}

        {/* Movies */}
        {selected && (
          <div>
            <h2 className="text-xl font-bold text-white mb-6">
              {selected.name} Movies
              <span className="ml-2 text-gray-500 text-sm font-normal">({totalPages * 20}+ titles)</span>
            </h2>

            {loading ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-5">
                {Array.from({ length: 12 }).map((_, i) => (
                  <div key={i}>
                    <div className="skeleton w-full aspect-[2/3] rounded-xl" />
                    <div className="skeleton h-3 w-3/4 mt-2 rounded" />
                    <div className="skeleton h-2 w-1/3 mt-1.5 rounded" />
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-5 fade-in">
                {movies.map((m) => <MovieCard key={m.id} movie={m} size="lg" />)}
              </div>
            )}

            {!loading && totalPages > 1 && (
              <div className="flex items-center justify-center gap-3 mt-12">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-dark-700 text-white text-sm font-medium disabled:opacity-40 hover:bg-dark-600 transition-colors"
                >
                  <ChevronLeft size={16} /> Prev
                </button>
                <div className="flex items-center gap-1">
                  {Array.from({ length: Math.min(5, totalPages) }).map((_, i) => {
                    const actual = page <= 3 ? i + 1 : page + i - 2;
                    if (actual < 1 || actual > totalPages) return null;
                    return (
                      <button
                        key={actual}
                        onClick={() => setPage(actual)}
                        className={`w-9 h-9 rounded-lg text-sm font-medium transition-colors ${
                          actual === page ? 'bg-accent-red text-white' : 'bg-dark-700 text-gray-400 hover:bg-dark-600 hover:text-white'
                        }`}
                      >
                        {actual}
                      </button>
                    );
                  })}
                </div>
                <button
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-dark-700 text-white text-sm font-medium disabled:opacity-40 hover:bg-dark-600 transition-colors"
                >
                  Next <ChevronRight size={16} />
                </button>
              </div>
            )}
          </div>
        )}

        {!selected && !loadingGenres && (
          <div className="text-center py-20 text-gray-500">
            <Tag size={48} className="mx-auto mb-4 opacity-30" />
            <p className="text-lg">Select a genre to browse movies</p>
          </div>
        )}
      </div>
    </div>
  );
}
