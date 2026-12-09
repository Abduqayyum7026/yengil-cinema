import { Star, Play, ChevronRight, Flame, Sparkles, Clock, TrendingUp } from 'lucide-react';
import { movies, featured, poster, backdrop } from '@/data/movies';
import { MovieCard } from '@/components/MovieCard';
import { SectionTitle } from '@/components/ui';
import { useFavorites } from '@/hooks/useFavorites';
import { navigate, movieHref } from '@/hooks/useRoute';

export function HomePage() {
  const { ids, toggle, isFavorite } = useFavorites();
  const newReleases = movies.filter((m) => m.isNew);
  const trending = movies.filter((m) => m.trending).sort((a, b) => (a.trending ?? 99) - (b.trending ?? 99));
  const topRated = [...movies].sort((a, b) => b.rating - a.rating).slice(0, 10);

  return (
    <div className="pb-8">
      <section className="relative min-h-[70vh] overflow-hidden sm:min-h-[78vh]">
        <img
          src={backdrop(featured.posterPath, 1600, 1000)}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/60 to-ink-950/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-950/90 via-transparent to-transparent" />
        <div className="relative flex min-h-[70vh] flex-col justify-end px-4 pb-10 pt-32 sm:min-h-[78vh] sm:px-6 sm:pb-16">
          <div className="mx-auto w-full max-w-7xl animate-fade-up">
            <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-gold-500/15 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-gold-300 ring-1 ring-gold-500/30">
              <Sparkles className="h-3.5 w-3.5" /> Featured premiere
            </span>
            <h1 className="max-w-2xl font-display text-4xl font-bold leading-tight text-white sm:text-6xl">
              {featured.title}
            </h1>
            <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-zinc-300">
              <span className="inline-flex items-center gap-1 font-semibold text-gold-300">
                <Star className="h-4 w-4 fill-gold-400 text-gold-400" /> {featured.rating.toFixed(1)}
              </span>
              <span>{featured.year}</span>
              <span className="h-1 w-1 rounded-full bg-zinc-600" />
              <span>{featured.genres.join(' · ')}</span>
              <span className="h-1 w-1 rounded-full bg-zinc-600" />
              <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> 2h 12m</span>
            </div>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
              {featured.description}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                onClick={() => navigate(movieHref(featured.id))}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-gold-400 to-gold-600 px-6 py-3 text-sm font-bold text-ink-950 shadow-[0_8px_30px_-6px_rgba(212,175,55,0.5)] transition hover:brightness-110 active:scale-95"
              >
                <Play className="h-4 w-4 fill-current" /> Watch now
              </button>
              <button
                onClick={() => navigate('/movies')}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-zinc-100 backdrop-blur-sm transition hover:border-gold-500/50 hover:text-gold-200 active:scale-95"
              >
                Browse catalog
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-10 px-4 pt-10 sm:px-6">
        <section className="animate-fade-up">
          <SectionTitle
            action={
              <button onClick={() => navigate('/movies')} className="inline-flex items-center gap-1 text-sm font-medium text-gold-400 transition hover:text-gold-300">
                See all <ChevronRight className="h-4 w-4" />
              </button>
            }
          >
            <span className="inline-flex items-center gap-2"><Flame className="h-5 w-5 text-gold-400" /> Trending now</span>
          </SectionTitle>
          <div className="no-scrollbar -mx-4 flex gap-4 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:px-6">
            {trending.map((m) => (
              <MovieCard key={m.id} movie={m} isFavorite={isFavorite(m.id)} onToggleFavorite={toggle} />
            ))}
          </div>
        </section>

        <section className="animate-fade-up">
          <SectionTitle>
            <span className="inline-flex items-center gap-2"><Sparkles className="h-5 w-5 text-gold-400" /> New releases</span>
          </SectionTitle>
          <div className="no-scrollbar -mx-4 flex gap-4 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:px-6">
            {newReleases.map((m) => (
              <MovieCard key={m.id} movie={m} isFavorite={isFavorite(m.id)} onToggleFavorite={toggle} />
            ))}
          </div>
        </section>

        <section className="animate-fade-up">
          <SectionTitle>
            <span className="inline-flex items-center gap-2"><TrendingUp className="h-5 w-5 text-gold-400" /> Top rated</span>
          </SectionTitle>
          <div className="overflow-hidden rounded-2xl border border-white/5 bg-ink-900/60">
            {topRated.map((m, i) => (
              <button
                key={m.id}
                onClick={() => navigate(movieHref(m.id))}
                className="flex w-full items-center gap-4 border-b border-white/5 px-4 py-3 text-left transition last:border-0 hover:bg-white/5"
              >
                <span className={`w-6 text-center font-display text-lg font-bold ${i < 3 ? 'text-gold-400' : 'text-zinc-600'}`}>
                  {i + 1}
                </span>
                <img src={poster(m.posterPath, 80, 120)} alt="" loading="lazy" className="h-16 w-11 rounded-lg object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-zinc-100">{m.title}</p>
                  <p className="text-xs text-zinc-500">{m.year} · {m.genres.join(', ')}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-gold-300">
                  <Star className="h-3.5 w-3.5 fill-gold-400 text-gold-400" /> {m.rating.toFixed(1)}
                </span>
              </button>
            ))}
          </div>
        </section>

        {ids.length > 0 && (
          <section className="animate-fade-up">
            <SectionTitle
              action={
                <button onClick={() => navigate('/favorites')} className="inline-flex items-center gap-1 text-sm font-medium text-gold-400 transition hover:text-gold-300">
                  See all <ChevronRight className="h-4 w-4" />
                </button>
              }
            >
              Your favorites
            </SectionTitle>
            <div className="no-scrollbar -mx-4 flex gap-4 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:px-6">
              {movies.filter((m) => ids.includes(m.id)).map((m) => (
                <MovieCard key={m.id} movie={m} isFavorite onToggleFavorite={toggle} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
