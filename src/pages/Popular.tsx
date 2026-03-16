import { useState, useEffect } from "react";
import { Movie, getPopular } from "@/lib/tmdb";
import MovieCard from "@/components/MovieCard";

const Popular = () => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPopular().then((r) => {
      setMovies(r.results);
      setLoading(false);
    });
  }, []);

  return (
    <main className="min-h-screen bg-background pt-24 px-4 md:px-12">
      <h1 className="text-3xl md:text-4xl font-black tracking-display text-foreground mb-8">
        Popular Movies
      </h1>
      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-3">
          {Array.from({ length: 20 }).map((_, i) => (
            <div key={i} className="aspect-[2/3] skeleton-pulse rounded-sm" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-3">
          {movies.map((movie, i) => (
            <MovieCard key={movie.id} movie={movie} index={i} />
          ))}
        </div>
      )}
    </main>
  );
};

export default Popular;
