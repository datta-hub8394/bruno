import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { searchMovies } from '../api/tmdb';
import MovieCard from '../components/MovieCard';
import { Search as SearchIcon, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Search() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setPage(1);
    setMovies([]);
  }, [query]);

  useEffect(() => {
    if (!query) return;
    const load = async () => {
      setLoading(true);
      try {
        const data = await searchMovies(query, page);
        setMovies(data.results || []);
        setTotalPages(Math.min(data.total_pages || 1, 500));
        setTotalResults(data.total_results || 0);
      } catch (e) { console.error(e); }
      finally { setLoading(false); }
    };
    load();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [query, page]);

  return (
    <div className="min-h-screen bg-dark-900 pt-24 pb-16">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <div className="flex items-center gap-2 text-gray-400 text-sm mb-2">
            <SearchIcon size={16} />
            <span>Search results for</span>
          </div>
          <h1 className="text-3xl font-black text-white">"{query}"</h1>
          {!loading && totalResults > 0 && (
            <p className="text-gray-500 text-sm mt-1">{totalResults.toLocaleString()} results found</p>
          )}
        </div>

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
        ) : movies.length > 0 ? (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-5 fade-in">
              {movies.map((m) => <MovieCard key={m.id} movie={m} size="lg" />)}
            </div>

            {totalPages > 1 && (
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
          </>
        ) : (
          <div className="text-center py-20">
            <SearchIcon size={48} className="text-gray-600 mx-auto mb-4" />
            <p className="text-gray-400 text-lg">No results found for "{query}"</p>
            <p className="text-gray-600 text-sm mt-2">Try searching for a different movie title</p>
          </div>
        )}
      </div>
    </div>
  );
}
