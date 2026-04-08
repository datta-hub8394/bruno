import { useRef } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import MovieCard from './MovieCard';

export default function MovieRow({ title, movies = [], link, loading }) {
  const rowRef = useRef(null);

  const scroll = (dir) => {
    if (rowRef.current) {
      rowRef.current.scrollBy({ left: dir === 'left' ? -600 : 600, behavior: 'smooth' });
    }
  };

  return (
    <div className="mb-10">
      <div className="flex items-center justify-between mb-4 px-4 sm:px-6 lg:px-8">
        <h2 className="text-white text-xl font-bold">{title}</h2>
        <div className="flex items-center gap-3">
          {link && (
            <Link to={link} className="text-accent-red text-sm font-medium flex items-center gap-1 hover:text-red-400 transition-colors">
              See all <ArrowRight size={14} />
            </Link>
          )}
          <div className="hidden sm:flex items-center gap-1">
            <button
              onClick={() => scroll('left')}
              className="w-8 h-8 rounded-full bg-dark-600 hover:bg-dark-500 text-white flex items-center justify-center transition-colors"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={() => scroll('right')}
              className="w-8 h-8 rounded-full bg-dark-600 hover:bg-dark-500 text-white flex items-center justify-center transition-colors"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={rowRef}
        className="flex gap-4 overflow-x-auto pb-3 px-4 sm:px-6 lg:px-8 scrollbar-hide"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {loading
          ? Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="w-44 flex-shrink-0">
                <div className="skeleton w-full aspect-[2/3] rounded-xl" />
                <div className="skeleton h-3 w-3/4 mt-2 rounded" />
                <div className="skeleton h-2 w-1/3 mt-1.5 rounded" />
              </div>
            ))
          : movies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
      </div>
    </div>
  );
}
