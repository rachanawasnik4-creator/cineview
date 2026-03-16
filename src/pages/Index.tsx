import { useState, useEffect } from "react";
import { Movie, getTrending, getPopular, getTopRated, getNowPlaying, getMoviesByGenre, GENRE_ROWS } from "@/lib/tmdb";
import HeroBanner from "@/components/HeroBanner";
import MovieRow from "@/components/MovieRow";

const Index = () => {
  const [trending, setTrending] = useState<Movie[]>([]);
  const [popular, setPopular] = useState<Movie[]>([]);
  const [topRated, setTopRated] = useState<Movie[]>([]);
  const [nowPlaying, setNowPlaying] = useState<Movie[]>([]);
  const [genreMovies, setGenreMovies] = useState<Record<number, Movie[]>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const [t, p, tr, np] = await Promise.all([
        getTrending(),
        getPopular().then((r) => r.results),
        getTopRated(),
        getNowPlaying(),
      ]);
      setTrending(t);
      setPopular(p);
      setTopRated(tr);
      setNowPlaying(np);
      setLoading(false);

      // Load genre rows lazily
      const genreResults: Record<number, Movie[]> = {};
      for (const genre of GENRE_ROWS) {
        const movies = await getMoviesByGenre(genre.id);
        genreResults[genre.id] = movies;
        setGenreMovies((prev) => ({ ...prev, [genre.id]: movies }));
      }
    };
    load();
  }, []);

  return (
    <main className="min-h-screen bg-background">
      <HeroBanner />

      <div className="-mt-16 relative z-10">
        <MovieRow title="Trending Now" movies={trending} loading={loading} />
        <MovieRow title="Popular on NXTFLIX" movies={popular} loading={loading} />
        <MovieRow title="Top Rated" movies={topRated} loading={loading} />
        <MovieRow title="Now Playing" movies={nowPlaying} loading={loading} />

        {GENRE_ROWS.map((genre) => (
          <MovieRow
            key={genre.id}
            title={genre.name}
            movies={genreMovies[genre.id] || []}
            loading={!genreMovies[genre.id]}
          />
        ))}
      </div>
    </main>
  );
};

export default Index;
