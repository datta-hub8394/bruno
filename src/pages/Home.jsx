import { useState, useEffect } from 'react';
import Hero from '../components/Hero';
import MovieRow from '../components/MovieRow';
import { getTrending, getNowPlaying, getTopRated, getUpcoming } from '../api/tmdb';

export default function Home() {
  const [trending, setTrending] = useState([]);
  const [nowPlaying, setNowPlaying] = useState([]);
  const [topRated, setTopRated] = useState([]);
  const [upcoming, setUpcoming] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [t, n, r, u] = await Promise.all([
          getTrending(),
          getNowPlaying(),
          getTopRated(),
          getUpcoming(),
        ]);
        setTrending(t.results || []);
        setNowPlaying(n.results || []);
        setTopRated(r.results || []);
        setUpcoming(u.results || []);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <div className="min-h-screen bg-dark-900">
      <Hero movies={trending} />

      <div className="pt-4 pb-16">
        <MovieRow title="Now Playing" movies={nowPlaying} link="/movies?tab=now_playing" loading={loading} />
        <MovieRow title="Trending This Week" movies={trending} link="/movies" loading={loading} />
        <MovieRow title="Top Rated All Time" movies={topRated} link="/top-rated" loading={loading} />
        <MovieRow title="Coming Soon" movies={upcoming} loading={loading} />
      </div>
    </div>
  );
}
