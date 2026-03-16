import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Movie } from "@/lib/tmdb";
import MovieCard from "./MovieCard";

interface MovieRowProps {
  title: string;
  movies: Movie[];
  loading?: boolean;
}

const MovieRow = ({ title, movies, loading }: MovieRowProps) => {
  const rowRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (!rowRef.current) return;
    const amount = rowRef.current.clientWidth * 0.8;
    rowRef.current.scrollBy({
      left: direction === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  if (loading) {
    return (
      <section className="px-4 md:px-12 mb-8">
        <div className="h-6 w-48 skeleton-pulse rounded mb-4" />
        <div className="flex gap-2">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="flex-shrink-0 w-[140px] md:w-[160px] aspect-[2/3] skeleton-pulse rounded-sm" />
          ))}
        </div>
      </section>
    );
  }

  if (movies.length === 0) return null;

  return (
    <section className="px-4 md:px-12 mb-8 group/row">
      <h3 className="text-lg md:text-xl font-semibold text-foreground mb-4">{title}</h3>

      <div className="relative">
        {/* Scroll buttons */}
        <button
          onClick={() => scroll("left")}
          className="absolute left-0 top-0 bottom-4 z-10 w-10 flex items-center justify-center bg-background/60 opacity-0 group-hover/row:opacity-100 transition-opacity"
        >
          <ChevronLeft size={24} className="text-foreground" />
        </button>
        <button
          onClick={() => scroll("right")}
          className="absolute right-0 top-0 bottom-4 z-10 w-10 flex items-center justify-center bg-background/60 opacity-0 group-hover/row:opacity-100 transition-opacity"
        >
          <ChevronRight size={24} className="text-foreground" />
        </button>

        <div ref={rowRef} className="row-scroll">
          {movies.map((movie, i) => (
            <MovieCard key={movie.id} movie={movie} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default MovieRow;
