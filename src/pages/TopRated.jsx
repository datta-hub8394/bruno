import { useState, useEffect } from 'react';
import { getTopRated } from '../api/tmdb';
import MovieCard from '../components/MovieCard';
import { ChevronLeft, ChevronRight, Award } from 'lucide-react';

export default function TopRated() {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const data = await getTopRated(page);
        setMovies(data.results || []);
        setTotalPages(Math.min(data.total_pages || 1, 500));
      } catch (e) { console.error(e); }
      finally { setLoading(false); }
    };
    load();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [page]);

  return (
    <div className="min-h-screen bg-dark-900 pt-24 pb-16">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 bg-accent-gold/20 rounded-xl flex items-center justify-center">
            <Award size={20} className="text-accent-gold" />
          </div>
          <div>
            <h1 className="text-3xl font-black text-white">Top Rated</h1>
            <p className="text-gray-500 text-sm">The greatest films of all time</p>
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-5">
            {Array.from({ length: 18 }).map((_, i) => (
              <div key={i}>
                <div className="skeleton w-full aspect-[2/3] rounded-xl" />
                <div className="skeleton h-3 w-3/4 mt-2 rounded" />
                <div className="skeleton h-2 w-1/3 mt-1.5 rounded" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-5 fade-in">
            {movies.map((m, i) => (
              <div key={m.id} className="relative">
                <div className="absolute -top-2 -left-2 z-10 w-7 h-7 bg-accent-gold text-dark-900 text-xs font-black rounded-full flex items-center justify-center shadow-lg">
                  {(page - 1) * 20 + i + 1}
                </div>
                <MovieCard movie={m} size="lg" />
              </div>
            ))}
          </div>
        )}

        {/* Pagination */}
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
    </div>
  );
}
