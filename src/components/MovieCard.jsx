import { Link } from 'react-router-dom';
import { Star, Play, Plus } from 'lucide-react';
import { IMG_BASE } from '../api/tmdb';

export default function MovieCard({ movie, size = 'md' }) {
  const poster = movie.poster_path
    ? `${IMG_BASE}/w500${movie.poster_path}`
    : null;

  const year = movie.release_date?.slice(0, 4) || '—';
  const rating = movie.vote_average?.toFixed(1) || '—';

  const sizeClasses = {
    sm: 'w-32',
    md: 'w-44',
    lg: 'w-56',
  };

  return (
    <Link to={`/movie/${movie.id}`} className={`${sizeClasses[size]} flex-shrink-0 group card-hover cursor-pointer`}>
      <div className="relative overflow-hidden rounded-xl bg-dark-700">
        {poster ? (
          <img
            src={poster}
            alt={movie.title}
            className="w-full aspect-[2/3] object-cover"
            loading="lazy"
          />
        ) : (
          <div className="w-full aspect-[2/3] bg-dark-600 flex items-center justify-center">
            <span className="text-gray-600 text-xs text-center px-2">{movie.title}</span>
          </div>
        )}

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-all duration-300 rounded-xl flex items-center justify-center">
          <div className="opacity-0 group-hover:opacity-100 transition-all duration-300 flex gap-2">
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
              <Play size={16} className="text-dark-900 ml-0.5" fill="currentColor" />
            </div>
            <div className="w-10 h-10 bg-dark-700/80 border border-gray-500 rounded-full flex items-center justify-center">
              <Plus size={16} className="text-white" />
            </div>
          </div>
        </div>

        {/* Rating badge */}
        <div className="absolute top-2 right-2 rating-badge text-dark-900 text-xs font-bold px-1.5 py-0.5 rounded-md flex items-center gap-0.5">
          <Star size={10} fill="currentColor" />
          {rating}
        </div>
      </div>

      <div className="mt-2 px-0.5">
        <h3 className="text-white text-sm font-semibold line-clamp-2 leading-tight group-hover:text-accent-red transition-colors">
          {movie.title}
        </h3>
        <p className="text-gray-500 text-xs mt-0.5">{year}</p>
      </div>
    </Link>
  );
}
