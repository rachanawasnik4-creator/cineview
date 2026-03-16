import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Movie, searchMovies } from "@/lib/tmdb";
import MovieCard from "@/components/MovieCard";

const SearchPage = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!query) return;
    setLoading(true);
    searchMovies(query).then((data) => {
      setMovies(data);
      setLoading(false);
    });
  }, [query]);

  return (
    <main className="min-h-screen bg-background pt-24 px-4 md:px-12">
      <h1 className="text-3xl md:text-4xl font-black tracking-display text-foreground mb-2">
        {query ? `Results for "${query}"` : "Search"}
      </h1>
      {query && (
        <p className="text-muted-foreground text-sm mb-8">
          {loading ? "Searching..." : `${movies.length} titles found`}
        </p>
      )}

      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-3">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="aspect-[2/3] skeleton-pulse rounded-sm" />
          ))}
        </div>
      ) : movies.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-3">
          {movies.map((movie, i) => (
            <MovieCard key={movie.id} movie={movie} index={i} />
          ))}
        </div>
      ) : query ? (
        <div className="text-center py-20">
          <p className="text-muted-foreground text-lg">
            We couldn't find that title. Try a different search.
          </p>
        </div>
      ) : null}
    </main>
  );
};

export default SearchPage;
