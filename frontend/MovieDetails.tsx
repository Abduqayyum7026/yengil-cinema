import { ArrowLeft, Star, Clock, Play, Share2, Heart, Users, Globe, Calendar, Clapperboard } from 'lucide-react';
import { movies, poster, backdrop } from '@/data/movies';
import { MovieCard } from '@/components/MovieCard';
import { Pill, RatingBadge, SectionTitle, EmptyState } from '@/components/ui';
import { useFavorites } from '@/hooks/useFavorites';
import { useRoute, navigate, movieHref } from '@/hooks/useRoute';

export function MovieDetailsPage() {
  const route = useRoute();
  const id = Number(route.split('/')[2]);
  const movie = movies.find((m) => m.id === id);
  const { toggle, isFavorite } = useFavorites();

  if (!movie) {
    return (
      <div className="mx-auto max-w-3xl px-4">
        <EmptyState icon={<Clapperboard className="h-7 w-7" />} title="Movie not found" subtitle="This title may have been removed from the catalog." />
      </div>
    );
  }

  const similar = movies
    .filter((m) => m.id !== movie.id && m.genres.some((g) => movie.genres.includes(g)))
    .slice(0, 8);

  return (
    <div className="pb-10">
      <div className="relative h-[45vh] min-h-72 sm:h-[55vh]">
        <img src={backdrop(movie.posterPath, 1600, 900)} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/50 to-ink-950/30" />
        <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4">
          <button
            onClick={() => window.history.back()}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm transition hover:bg-black/70"
            aria-label="Go back"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div className="flex gap-2">
            <button
              onClick={() => {
                void navigator.clipboard?.writeText(window.location.href).catch(() => undefined);
              }}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm transition hover:bg-black/70"
              aria-label="Share"
            >
              <Share2 className="h-4 w-4" />
            </button>
            <button
              onClick={() => toggle(movie.id)}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-black/50 backdrop-blur-sm transition hover:bg-black/70"
              aria-label={isFavorite(movie.id) ? 'Remove from favorites' : 'Add to favorites'}
            >
              <Heart className={`h-5 w-5 transition-colors ${isFavorite(movie.id) ? 'fill-gold-400 text-gold-400' : 'text-white'}`} />
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="-mt-24 flex flex-col gap-6 sm:-mt-28 sm:flex-row sm:items-end">
          <img
            src={poster(movie.posterPath, 400, 600)}
            alt={movie.title}
            className="mx-auto aspect-[2/3] w-44 rounded-2xl object-cover shadow-2xl ring-1 ring-gold-500/30 sm:mx-0 sm:w-56"
          />
          <div className="flex-1 animate-fade-up pb-1 text-center sm:text-left">
            <div className="flex flex-wrap justify-center gap-2 sm:justify-start">
              {movie.isNew && (
                <span className="rounded-full bg-gold-500 px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-ink-950">New</span>
              )}
              <RatingBadge rating={movie.rating} />
            </div>
            <h1 className="mt-3 font-display text-3xl font-bold text-white sm:text-5xl">{movie.title}</h1>
            <div className="mt-3 flex flex-wrap items-center justify-center gap-3 text-sm text-zinc-400 sm:justify-start">
              <span className="inline-flex items-center gap-1.5"><Calendar className="h-4 w-4 text-gold-500/80" /> {movie.year}</span>
              <span className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4 text-gold-500/80" /> {Math.floor(movie.duration / 60)}h {movie.duration % 60}m</span>
              <span className="rounded border border-white/15 px-1.5 py-0.5 text-xs font-semibold">{movie.age}</span>
            </div>
            <div className="mt-4 flex flex-wrap justify-center gap-2 sm:justify-start">
              <button className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-gold-400 to-gold-600 px-7 py-3 text-sm font-bold text-ink-950 shadow-[0_8px_30px_-6px_rgba(212,175,55,0.5)] transition hover:brightness-110 active:scale-95">
                <Play className="h-4 w-4 fill-current" /> Watch trailer
              </button>
              <button
                onClick={() => toggle(movie.id)}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-zinc-100 transition hover:border-gold-500/50 hover:text-gold-200 active:scale-95"
              >
                <Heart className={`h-4 w-4 ${isFavorite(movie.id) ? 'fill-gold-400 text-gold-400' : ''}`} />
                {isFavorite(movie.id) ? 'In favorites' : 'Add to favorites'}
              </button>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <section>
              <h2 className="font-display text-xl font-semibold text-zinc-100">Storyline</h2>
              <p className="mt-3 leading-relaxed text-zinc-400">{movie.description}</p>
            </section>
            <section>
              <h2 className="font-display text-xl font-semibold text-zinc-100">Genres</h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {movie.genres.map((g) => <Pill key={g}>{g}</Pill>)}
              </div>
            </section>
          </div>
          <aside className="space-y-4 rounded-2xl border border-white/5 bg-ink-900/60 p-6">
            <div className="flex items-start gap-3">
              <Clapperboard className="mt-0.5 h-4 w-4 shrink-0 text-gold-500/80" />
              <div>
                <p className="text-xs uppercase tracking-wider text-zinc-500">Director</p>
                <p className="text-sm font-semibold text-zinc-100">{movie.director}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Users className="mt-0.5 h-4 w-4 shrink-0 text-gold-500/80" />
              <div>
                <p className="text-xs uppercase tracking-wider text-zinc-500">Starring</p>
                <p className="text-sm font-semibold text-zinc-100">{movie.cast.join(', ')}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Globe className="mt-0.5 h-4 w-4 shrink-0 text-gold-500/80" />
              <div>
                <p className="text-xs uppercase tracking-wider text-zinc-500">Country</p>
                <p className="text-sm font-semibold text-zinc-100">{movie.country}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Star className="mt-0.5 h-4 w-4 shrink-0 text-gold-500/80" />
              <div>
                <p className="text-xs uppercase tracking-wider text-zinc-500">Audience score</p>
                <p className="text-sm font-semibold text-gold-300">{movie.rating.toFixed(1)} / 10</p>
              </div>
            </div>
          </aside>
        </div>

        {similar.length > 0 && (
          <section className="mt-12">
            <SectionTitle>More like this</SectionTitle>
            <div className="no-scrollbar -mx-4 flex gap-4 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:px-6">
              {similar.map((m) => (
                <div key={m.id} onClick={() => navigate(movieHref(m.id))}>
                  <MovieCard movie={m} isFavorite={isFavorite(m.id)} onToggleFavorite={toggle} />
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
