import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Play, Info } from "lucide-react";
import { Movie, getBackdropUrl, getTrending } from "@/lib/tmdb";

const HeroBanner = () => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [current, setCurrent] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    getTrending().then((data) => {
      setMovies(data.slice(0, 5));
      setLoaded(true);
    });
  }, []);

  useEffect(() => {
    if (movies.length === 0) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % movies.length);
    }, 8000);
    return () => clearInterval(timer);
  }, [movies.length]);

  if (!loaded || movies.length === 0) {
    return <div className="w-full h-[70vh] skeleton-pulse" />;
  }

  const movie = movies[current];
  const backdrop = getBackdropUrl(movie.backdrop_path);
  const year = (movie.release_date || movie.first_air_date || "").split("-")[0];

  return (
    <section className="relative w-full h-[75vh] md:h-[85vh] overflow-hidden">
      {/* Background */}
      {backdrop && (
        <img
          src={backdrop}
          alt=""
          className="absolute inset-0 w-full h-full object-cover transition-opacity duration-1000"
          key={movie.id}
        />
      )}
      <div className="gradient-overlay-hero absolute inset-0" />
      <div className="gradient-overlay-right absolute inset-0" />

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12 pb-16 md:pb-24 max-w-2xl">
        <h2
          className="text-4xl md:text-6xl font-black tracking-display text-balance text-foreground animate-slide-up mb-4"
          key={`title-${movie.id}`}
        >
          {movie.title || movie.name}
        </h2>

        <div className="flex items-center gap-3 text-sm text-muted-foreground mb-4 tabular-nums animate-slide-up" style={{ animationDelay: "0.1s" }}>
          <span className="text-primary font-semibold">{movie.vote_average.toFixed(1)} ★</span>
          {year && <span>{year}</span>}
        </div>

        <p
          className="text-sm md:text-base text-foreground/80 line-clamp-3 mb-6 animate-slide-up"
          style={{ animationDelay: "0.2s" }}
        >
          {movie.overview}
        </p>

        <div className="flex items-center gap-3 animate-slide-up" style={{ animationDelay: "0.3s" }}>
          <button
            onClick={() => navigate(`/movie/${movie.id}`)}
            className="flex items-center gap-2 bg-foreground text-background px-6 py-2.5 rounded-sm font-semibold text-sm hover:bg-foreground/80 transition-colors"
          >
            <Play size={18} fill="currentColor" /> Play
          </button>
          <button
            onClick={() => navigate(`/movie/${movie.id}`)}
            className="flex items-center gap-2 bg-secondary/60 text-foreground px-6 py-2.5 rounded-sm font-semibold text-sm hover:bg-secondary transition-colors"
          >
            <Info size={18} /> More Info
          </button>
        </div>
      </div>

      {/* Indicators */}
      <div className="absolute bottom-6 right-6 md:right-12 flex gap-1.5">
        {movies.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-3 h-1 rounded-full transition-all duration-300 ${
              i === current ? "bg-foreground w-6" : "bg-foreground/30"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroBanner;
