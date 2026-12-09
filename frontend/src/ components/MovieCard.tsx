import { Heart, Star, Play } from 'lucide-react';
import type { Movie } from '@/types';
import { poster } from '@/data/movies';
import { navigate, movieHref } from '@/hooks/useRoute';

interface Props {
  movie: Movie;
  isFavorite: boolean;
  onToggleFavorite: (id: number) => void;
}

export function MovieCard({ movie, isFavorite, onToggleFavorite }: Props) {
  return (
    <div className="group relative w-40 shrink-0 sm:w-44 md:w-48">
      <button
        onClick={() => navigate(movieHref(movie.id))}
        className="block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 rounded-2xl"
        aria-label={`Open ${movie.title}`}
      >
        <div className="relative aspect-[2/3] overflow-hidden rounded-2xl bg-ink-800 ring-1 ring-white/5 transition-all duration-300 group-hover:ring-gold-500/50 group-hover:shadow-[0_12px_40px_-12px_rgba(212,175,55,0.35)]">
          <img
            src={poster(movie.posterPath, 400, 600)}
            alt={movie.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-90 transition-opacity" />
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gold-500/90 text-ink-950 shadow-lg scale-90 group-hover:scale-100 transition-transform">
              <Play className="h-5 w-5 fill-current" />
            </span>
          </div>
          {movie.isNew && (
            <span className="absolute left-2 top-2 rounded-full bg-gold-500 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-ink-950">
              New
            </span>
          )}
          <span className="absolute bottom-2 left-2 flex items-center gap-1 rounded-full bg-black/60 px-2 py-0.5 text-xs font-semibold text-gold-200 backdrop-blur-sm">
            <Star className="h-3 w-3 fill-gold-400 text-gold-400" />
            {movie.rating.toFixed(1)}
          </span>
        </div>
      </button>
      <button
        onClick={(e) => {
          e.stopPropagation();
          onToggleFavorite(movie.id);
        }}
        aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-black/50 backdrop-blur-sm text-white/80 transition hover:bg-black/70 active:scale-90"
      >
        <Heart className={`h-4 w-4 transition-colors ${isFavorite ? 'fill-gold-400 text-gold-400' : ''}`} />
      </button>
      <div className="mt-2 px-0.5">
        <p className="truncate text-sm font-semibold text-zinc-100">{movie.title}</p>
        <p className="text-xs text-zinc-500">{movie.year} · {movie.genres[0]}</p>
      </div>
    </div>
  );
}
