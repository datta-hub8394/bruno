import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getMovieDetails, IMG_BASE } from '../api/tmdb';
import { Star, Calendar, Clock, Globe, Play, ArrowLeft, ExternalLink } from 'lucide-react';
import MovieCard from '../components/MovieCard';

export default function MovieDetail() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [trailerKey, setTrailerKey] = useState(null);
  const [showTrailer, setShowTrailer] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    setLoading(true);
    getMovieDetails(id)
      .then((data) => {
        setMovie(data);
        const trailer = data.videos?.results?.find(
          (v) => v.type === 'Trailer' && v.site === 'YouTube'
        );
        if (trailer) setTrailerKey(trailer.key);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-dark-900 pt-16">
        <div className="skeleton w-full h-96" />
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="skeleton h-10 w-64 rounded-xl mb-4" />
          <div className="skeleton h-4 w-full rounded mb-2" />
          <div className="skeleton h-4 w-5/6 rounded mb-2" />
          <div className="skeleton h-4 w-4/6 rounded" />
        </div>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="min-h-screen bg-dark-900 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-400 text-xl">Movie not found</p>
          <Link to="/" className="text-accent-red mt-4 inline-block">Go home</Link>
        </div>
      </div>
    );
  }

  const backdrop = movie.backdrop_path ? `${IMG_BASE}/original${movie.backdrop_path}` : null;
  const poster = movie.poster_path ? `${IMG_BASE}/w500${movie.poster_path}` : null;
  const runtime = movie.runtime ? `${Math.floor(movie.runtime / 60)}h ${movie.runtime % 60}m` : null;
  const cast = movie.credits?.cast?.slice(0, 10) || [];
  const similar = movie.similar?.results?.slice(0, 12) || [];
  const director = movie.credits?.crew?.find((c) => c.job === 'Director');

  return (
    <div className="min-h-screen bg-dark-900">
      {/* Backdrop */}
      <div className="relative h-[60vh] min-h-[400px] overflow-hidden">
        {backdrop ? (
          <img src={backdrop} alt="" className="w-full h-full object-cover object-top" />
        ) : (
          <div className="w-full h-full bg-dark-800" />
        )}
        <div className="hero-gradient absolute inset-0" />
        <div className="bottom-gradient absolute bottom-0 left-0 right-0 h-40" />

        {/* Back button */}
        <Link
          to="/"
          className="absolute top-20 left-4 sm:left-6 lg:left-8 z-10 flex items-center gap-2 text-gray-300 hover:text-white bg-dark-800/60 backdrop-blur-sm px-3 py-2 rounded-lg text-sm transition-colors"
        >
          <ArrowLeft size={16} /> Back
        </Link>
      </div>

      {/* Content */}
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 -mt-32 relative z-10 pb-16">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Poster */}
          {poster && (
            <div className="flex-shrink-0 w-44 sm:w-52 mx-auto md:mx-0">
              <img
                src={poster}
                alt={movie.title}
                className="w-full rounded-2xl shadow-2xl ring-1 ring-dark-500"
              />
            </div>
          )}

          {/* Info */}
          <div className="flex-1 min-w-0">
            {/* Genres */}
            <div className="flex flex-wrap gap-2 mb-3">
              {movie.genres?.map((g) => (
                <Link
                  key={g.id}
                  to={`/genres`}
                  className="px-3 py-1 bg-dark-600 border border-dark-500 text-gray-300 text-xs rounded-full hover:border-accent-red hover:text-white transition-colors"
                >
                  {g.name}
                </Link>
              ))}
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-2 leading-tight">
              {movie.title}
            </h1>

            {movie.tagline && (
              <p className="text-gray-400 text-sm italic mb-4">"{movie.tagline}"</p>
            )}

            {/* Meta */}
            <div className="flex flex-wrap items-center gap-4 mb-6 text-sm text-gray-400">
              <div className="flex items-center gap-1.5 rating-badge text-dark-900 font-bold px-2.5 py-1 rounded-lg">
                <Star size={13} fill="currentColor" />
                {movie.vote_average?.toFixed(1)}
                <span className="font-normal text-dark-700">/ 10</span>
              </div>
              {movie.release_date && (
                <div className="flex items-center gap-1.5">
                  <Calendar size={14} />
                  {new Date(movie.release_date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                </div>
              )}
              {runtime && (
                <div className="flex items-center gap-1.5">
                  <Clock size={14} />
                  {runtime}
                </div>
              )}
              {movie.original_language && (
                <div className="flex items-center gap-1.5">
                  <Globe size={14} />
                  {movie.original_language.toUpperCase()}
                </div>
              )}
            </div>

            <p className="text-gray-300 text-sm leading-relaxed mb-6 max-w-2xl">
              {movie.overview}
            </p>

            {/* CTA */}
            <div className="flex flex-wrap items-center gap-3 mb-6">
              {trailerKey && (
                <button
                  onClick={() => setShowTrailer(true)}
                  className="flex items-center gap-2 bg-accent-red hover:bg-red-700 text-white font-bold px-6 py-3 rounded-xl transition-colors text-sm"
                >
                  <Play size={16} fill="currentColor" />
                  Watch Trailer
                </button>
              )}
              {movie.homepage && (
                <a
                  href={movie.homepage}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-dark-700 border border-dark-500 text-white font-medium px-5 py-3 rounded-xl hover:bg-dark-600 transition-colors text-sm"
                >
                  <ExternalLink size={15} />
                  Official Site
                </a>
              )}
            </div>

            {/* Director */}
            {director && (
              <p className="text-sm text-gray-400">
                <span className="text-gray-600">Directed by</span>{' '}
                <span className="text-white font-medium">{director.name}</span>
              </p>
            )}
          </div>
        </div>

        {/* Cast */}
        {cast.length > 0 && (
          <div className="mt-12">
            <h2 className="text-xl font-bold text-white mb-5">Cast</h2>
            <div className="flex gap-4 overflow-x-auto pb-2" style={{ scrollbarWidth: 'none' }}>
              {cast.map((person) => (
                <div key={person.id} className="flex-shrink-0 w-24 text-center">
                  <div className="w-24 h-24 rounded-2xl overflow-hidden bg-dark-700 mb-2">
                    {person.profile_path ? (
                      <img
                        src={`${IMG_BASE}/w185${person.profile_path}`}
                        alt={person.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-2xl text-gray-600">
                        {person.name[0]}
                      </div>
                    )}
                  </div>
                  <p className="text-white text-xs font-semibold leading-tight line-clamp-2">{person.name}</p>
                  <p className="text-gray-500 text-xs mt-0.5 line-clamp-1">{person.character}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Similar */}
        {similar.length > 0 && (
          <div className="mt-12">
            <h2 className="text-xl font-bold text-white mb-5">Similar Movies</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-5">
              {similar.map((m) => <MovieCard key={m.id} movie={m} size="lg" />)}
            </div>
          </div>
        )}
      </div>

      {/* Trailer modal */}
      {showTrailer && trailerKey && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setShowTrailer(false)}
        >
          <div className="w-full max-w-4xl aspect-video" onClick={(e) => e.stopPropagation()}>
            <iframe
              src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1`}
              className="w-full h-full rounded-2xl"
              allow="autoplay; fullscreen"
              allowFullScreen
            />
          </div>
          <button
            onClick={() => setShowTrailer(false)}
            className="absolute top-4 right-4 text-white bg-dark-700 rounded-full p-2 hover:bg-dark-600"
          >
            ✕
          </button>
        </div>
      )}
    </div>
  );
}
