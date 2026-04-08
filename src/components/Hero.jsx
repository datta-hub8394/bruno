import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Play, Info, Star, Calendar, ChevronLeft, ChevronRight } from 'lucide-react';
import { IMG_BASE } from '../api/tmdb';

export default function Hero({ movies = [] }) {
  const [index, setIndex] = useState(0);
  const [fade, setFade] = useState(true);

  const featured = movies.slice(0, 5);

  useEffect(() => {
    if (!featured.length) return;
    const t = setTimeout(() => {
      setFade(false);
      setTimeout(() => {
        setIndex((i) => (i + 1) % featured.length);
        setFade(true);
      }, 300);
    }, 6000);
    return () => clearTimeout(t);
  }, [index, featured.length]);

  const go = (dir) => {
    setFade(false);
    setTimeout(() => {
      setIndex((i) => (i + dir + featured.length) % featured.length);
      setFade(true);
    }, 200);
  };

  const movie = featured[index];
  if (!movie) return <div className="h-[85vh] bg-dark-800 skeleton" />;

  const backdrop = movie.backdrop_path
    ? `${IMG_BASE}/original${movie.backdrop_path}`
    : null;

  return (
    <div className="relative h-[85vh] min-h-[500px] overflow-hidden">
      {/* Background */}
      <div
        className={`absolute inset-0 transition-opacity duration-500 ${fade ? 'opacity-100' : 'opacity-0'}`}
        style={{
          backgroundImage: backdrop ? `url(${backdrop})` : undefined,
          backgroundSize: 'cover',
          backgroundPosition: 'center top',
          backgroundColor: '#111118',
        }}
      />

      {/* Gradients */}
      <div className="hero-gradient absolute inset-0" />
      <div className="bottom-gradient absolute bottom-0 left-0 right-0 h-48" />

      {/* Content */}
      <div className={`relative z-10 h-full flex flex-col justify-center px-4 sm:px-6 lg:px-8 max-w-screen-2xl mx-auto transition-all duration-500 ${fade ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}>
        <div className="max-w-xl">
          {/* Badge */}
          <div className="flex items-center gap-2 mb-4">
            <span className="bg-accent-red text-white text-xs font-bold px-2.5 py-1 rounded-md uppercase tracking-wide">
              Trending
            </span>
            <div className="flex items-center gap-1 text-accent-gold text-sm font-semibold">
              <Star size={14} fill="currentColor" />
              {movie.vote_average?.toFixed(1)}
            </div>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-3 drop-shadow-2xl">
            {movie.title}
          </h1>

          <div className="flex items-center gap-3 text-gray-400 text-sm mb-4">
            <div className="flex items-center gap-1.5">
              <Calendar size={13} />
              {movie.release_date?.slice(0, 4)}
            </div>
            {movie.original_language && (
              <span className="px-2 py-0.5 bg-dark-700/70 rounded text-xs uppercase font-medium">
                {movie.original_language}
              </span>
            )}
          </div>

          <p className="text-gray-300 text-sm leading-relaxed line-clamp-3 mb-6 max-w-md">
            {movie.overview}
          </p>

          <div className="flex items-center gap-3">
            <Link
              to={`/movie/${movie.id}`}
              className="flex items-center gap-2 bg-white text-dark-900 font-bold px-6 py-3 rounded-xl hover:bg-gray-100 transition-colors text-sm"
            >
              <Play size={16} fill="currentColor" />
              Watch Now
            </Link>
            <Link
              to={`/movie/${movie.id}`}
              className="flex items-center gap-2 bg-dark-700/70 border border-dark-500 text-white font-medium px-6 py-3 rounded-xl hover:bg-dark-600/70 transition-colors text-sm backdrop-blur-sm"
            >
              <Info size={16} />
              More Info
            </Link>
          </div>
        </div>
      </div>

      {/* Nav arrows */}
      <button
        onClick={() => go(-1)}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-dark-700/60 border border-dark-500 rounded-full flex items-center justify-center text-white hover:bg-dark-600 transition-colors backdrop-blur-sm"
      >
        <ChevronLeft size={20} />
      </button>
      <button
        onClick={() => go(1)}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-dark-700/60 border border-dark-500 rounded-full flex items-center justify-center text-white hover:bg-dark-600 transition-colors backdrop-blur-sm"
      >
        <ChevronRight size={20} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-16 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
        {featured.map((_, i) => (
          <button
            key={i}
            onClick={() => { setFade(false); setTimeout(() => { setIndex(i); setFade(true); }, 200); }}
            className={`rounded-full transition-all duration-300 ${i === index ? 'w-6 h-2 bg-accent-red' : 'w-2 h-2 bg-gray-600 hover:bg-gray-400'}`}
          />
        ))}
      </div>
    </div>
  );
}
