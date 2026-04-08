import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getPopular, getNowPlaying, getUpcoming } from '../api/tmdb';
import MovieCard from '../components/MovieCard';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const TABS = [
  { id: 'popular', label: 'Popular' },
  { id: 'now_playing', label: 'Now Playing' },
  { id: 'upcoming', label: 'Upcoming' },
];

export default function Movies() {
  const [searchParams, setSearchParams] = useSearchParams();
  const tab = searchParams.get('tab') || 'popular';
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setMovies([]);
    setPage(1);
  }, [tab]);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        let data;
        if (tab === 'popular') data = await getPopular(page);
        else if (tab === 'now_playing') data = await getNowPlaying(page);
        else data = await getUpcoming(page);
        setMovies(data.results || []);
        setTotalPages(Math.min(data.total_pages || 1, 500));
      } catch (e) { console.error(e); }
      finally { setLoading(false); }
    };
    load();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [tab, page]);

  return (
    <div className="min-h-screen bg-dark-900 pt-24 pb-16">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-black text-white mb-6">Movies</h1>

        {/* Tabs */}
        <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-1">
          {TABS.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => setSearchParams({ tab: id })}
              className={`genre-pill flex-shrink-0 px-5 py-2 rounded-full text-sm font-medium border transition-all ${
                tab === id
                  ? 'active border-accent-red text-white'
                  : 'border-dark-500 text-gray-400 bg-dark-700 hover:text-white'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Grid */}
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
            {movies.map((m) => <MovieCard key={m.id} movie={m} size="lg" />)}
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
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                const p = Math.max(1, Math.min(page - 2 + i, totalPages - 4 + i));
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
