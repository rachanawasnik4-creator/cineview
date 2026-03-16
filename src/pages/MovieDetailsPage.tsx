import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Play, ArrowLeft, Star, Clock, Calendar } from "lucide-react";
import {
  MovieDetails,
  Movie,
  Video,
  getMovieDetails,
  getMovieVideos,
  getSimilarMovies,
  getBackdropUrl,
  getImageUrl,
} from "@/lib/tmdb";
import MovieRow from "@/components/MovieRow";
import TrailerModal from "@/components/TrailerModal";

const MovieDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState<MovieDetails | null>(null);
  const [videos, setVideos] = useState<Video[]>([]);
  const [similar, setSimilar] = useState<Movie[]>([]);
  const [showTrailer, setShowTrailer] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    const movieId = parseInt(id);
    setLoading(true);
    Promise.all([
      getMovieDetails(movieId),
      getMovieVideos(movieId),
      getSimilarMovies(movieId),
    ]).then(([details, vids, sim]) => {
      setMovie(details);
      setVideos(vids);
      setSimilar(sim);
      setLoading(false);
      window.scrollTo(0, 0);
    });
  }, [id]);

  const trailer = videos.find(
    (v) => v.site === "YouTube" && (v.type === "Trailer" || v.type === "Teaser")
  );

  if (loading) {
    return (
      <main className="min-h-screen bg-background">
        <div className="w-full h-[70vh] skeleton-pulse" />
      </main>
    );
  }

  if (!movie) return null;

  const backdrop = getBackdropUrl(movie.backdrop_path);
  const poster = getImageUrl(movie.poster_path, "w500");
  const year = (movie.release_date || "").split("-")[0];
  const hours = Math.floor(movie.runtime / 60);
  const mins = movie.runtime % 60;

  return (
    <main className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative w-full h-[70vh] md:h-[80vh] overflow-hidden">
        {backdrop && (
          <img src={backdrop} alt="" className="absolute inset-0 w-full h-full object-cover" />
        )}
        <div className="gradient-overlay-hero absolute inset-0" />
        <div className="gradient-overlay-right absolute inset-0" />

        {/* Back button */}
        <button
          onClick={() => navigate(-1)}
          className="absolute top-20 left-4 md:left-12 z-10 flex items-center gap-2 text-foreground/70 hover:text-foreground transition-colors text-sm"
        >
          <ArrowLeft size={18} /> Back
        </button>

        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12 pb-12 flex gap-8 items-end">
          {/* Poster */}
          {poster && (
            <img
              src={poster}
              alt={movie.title}
              className="hidden md:block w-48 rounded-sm shadow-2xl"
            />
          )}

          <div className="max-w-2xl">
            {movie.tagline && (
              <p className="text-primary text-sm font-medium mb-2">{movie.tagline}</p>
            )}
            <h1 className="text-4xl md:text-5xl font-black tracking-display text-balance text-foreground mb-4">
              {movie.title}
            </h1>

            <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground mb-4 tabular-nums">
              <span className="flex items-center gap-1 text-primary font-semibold">
                <Star size={14} className="fill-primary" /> {movie.vote_average.toFixed(1)}
              </span>
              {year && (
                <span className="flex items-center gap-1">
                  <Calendar size={14} /> {year}
                </span>
              )}
              {movie.runtime > 0 && (
                <span className="flex items-center gap-1">
                  <Clock size={14} /> {hours}h {mins}m
                </span>
              )}
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              {movie.genres.map((g) => (
                <span
                  key={g.id}
                  className="text-xs px-2.5 py-1 bg-secondary/60 text-foreground/80 rounded-sm"
                >
                  {g.name}
                </span>
              ))}
            </div>

            <p className="text-sm md:text-base text-foreground/80 line-clamp-4 mb-6">
              {movie.overview}
            </p>

            <div className="flex items-center gap-3">
              {trailer && (
                <button
                  onClick={() => setShowTrailer(true)}
                  className="flex items-center gap-2 bg-primary text-primary-foreground px-6 py-2.5 rounded-sm font-semibold text-sm hover:bg-primary/80 transition-colors"
                >
                  <Play size={18} fill="currentColor" /> Play Trailer
                </button>
              )}
              <button
                onClick={() => navigate(-1)}
                className="flex items-center gap-2 bg-secondary/60 text-foreground px-6 py-2.5 rounded-sm font-semibold text-sm hover:bg-secondary transition-colors"
              >
                Back
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Similar Movies */}
      <div className="mt-8">
        <MovieRow title="More Like This" movies={similar} />
      </div>

      {/* Trailer Modal */}
      {showTrailer && trailer && (
        <TrailerModal videoKey={trailer.key} onClose={() => setShowTrailer(false)} />
      )}
    </main>
  );
};

export default MovieDetailsPage;
