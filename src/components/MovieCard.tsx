import { useNavigate } from "react-router-dom";
import { Star } from "lucide-react";
import { Movie, getImageUrl } from "@/lib/tmdb";
import { useState } from "react";

interface MovieCardProps {
  movie: Movie;
  index?: number;
}

const MovieCard = ({ movie, index = 0 }: MovieCardProps) => {
  const navigate = useNavigate();
  const [imgLoaded, setImgLoaded] = useState(false);
  const poster = getImageUrl(movie.poster_path, "w342");
  const year = (movie.release_date || movie.first_air_date || "").split("-")[0];

  return (
    <div
      onClick={() => navigate(`/movie/${movie.id}`)}
      className="relative flex-shrink-0 w-[140px] md:w-[160px] cursor-pointer card-hover group rounded-sm overflow-hidden"
      style={{ animationDelay: `${index * 0.05}s` }}
    >
      {/* Poster */}
      <div className="aspect-[2/3] bg-muted overflow-hidden relative">
        {!imgLoaded && <div className="absolute inset-0 skeleton-pulse" />}
        {poster && (
          <img
            src={poster}
            alt={movie.title || movie.name}
            loading="lazy"
            onLoad={() => setImgLoaded(true)}
            className={`w-full h-full object-cover transition-all duration-300 group-hover:brightness-110 ${
              imgLoaded ? "opacity-100" : "opacity-0"
            }`}
          />
        )}

        {/* Rating badge */}
        <div className="absolute top-2 right-2 flex items-center gap-0.5 bg-background/80 text-foreground text-[10px] font-semibold px-1.5 py-0.5 rounded-sm tabular-nums">
          <Star size={10} className="text-primary fill-primary" />
          {movie.vote_average.toFixed(1)}
        </div>

        {/* Hover overlay */}
        <div className="absolute inset-0 gradient-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3">
          <p className="text-foreground text-xs font-semibold line-clamp-2">
            {movie.title || movie.name}
          </p>
          {year && (
            <p className="text-muted-foreground text-[10px] tabular-nums mt-1">{year}</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
