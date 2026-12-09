import { useMemo, useState } from 'react';
import { Search, X, Compass } from 'lucide-react';
import { movies, genres } from '@/data/movies';
import { MovieCard } from '@/components/MovieCard';
import { EmptyState } from '@/components/ui';
import { useFavorites } from '@/hooks/useFavorites';
import { navigate } from '@/hooks/useRoute';

export function SearchPage() {
  const { toggle, isFavorite } = useFavorites();
  const [query, setQuery] = useState('');
  const [activeGenre, setActiveGenre] = useState<string | null>(null);

  const results = useMemo(() => {
    let list = movies;
    if (activeGenre) list = list.filter((m) => m.genres.includes(activeGenre));
    const q = query.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (m) =>
          m.title.toLowerCase().includes(q) ||
          m.director.toLowerCase().includes(q) ||
          m.cast.some((c) => c.toLowerCase().includes(q)) ||
          m.genres.some((g) => g.toLowerCase().includes(q)),
      );
    }
    return list.sort((a, b) => b.rating - a.rating);
  }, [query, activeGenre]);

  const hasQuery = query.trim().length > 0 || activeGenre !== null;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 pb-24 sm:px-6">
      <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">Search</h1>
      <p className="mt-1 text-sm text-zinc-500">Find movies by title, actor, director, or genre</p>

      <div className="relative mt-6">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-500" />
        <input
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search the catalog..."
          className="w-full rounded-2xl border border-white/10 bg-ink-800/80 py-4 pl-12 pr-12 text-base text-zinc-100 placeholder:text-zinc-500 outline-none transition focus:border-gold-500/50 focus:ring-2 focus:ring-gold-500/20"
        />
        {query && (
          <button
            onClick={() => setQuery('')}
            aria-label="Clear search"
            className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500 transition hover:text-zinc-300"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      <div className="no-scrollbar mt-4 -mx-4 flex gap-2 overflow-x-auto px-4 sm:-mx-6 sm:px-6">
        {genres.map((g) => (
          <button
            key={g}
            onClick={() => setActiveGenre(activeGenre === g ? null : g)}
            className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition ${
              activeGenre === g ? 'bg-gold-500 text-ink-950' : 'border border-white/10 bg-white/5 text-zinc-300 hover:border-gold-500/40'
            }`}
          >
            {g}
          </button>
        ))}
      </div>

      {!hasQuery ? (
        <div className="mt-12">
          <div className="flex flex-col items-center justify-center gap-3 py-10 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-ink-800 text-gold-500/70 ring-1 ring-gold-500/20">
              <Compass className="h-7 w-7" />
            </div>
            <p className="font-display text-lg font-semibold text-zinc-200">Discover something great</p>
            <p className="max-w-xs text-sm text-zinc-500">Start typing above or pick a genre. Here are the highest-rated titles right now.</p>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {[...movies].sort((a, b) => b.rating - a.rating).slice(0, 10).map((m) => (
              <MovieCard key={m.id} movie={m} isFavorite={isFavorite(m.id)} onToggleFavorite={toggle} />
            ))}
          </div>
        </div>
      ) : results.length === 0 ? (
        <EmptyState icon={<Search className="h-7 w-7" />} title="No matches" subtitle={`Nothing matched "${query || activeGenre}". Try fewer letters or another genre.`} />
      ) : (
        <div className="mt-8">
          <p className="mb-4 text-sm text-zinc-500">{results.length} result{results.length === 1 ? '' : 's'}</p>
          <div className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {results.map((m) => (
              <MovieCard key={m.id} movie={m} isFavorite={isFavorite(m.id)} onToggleFavorite={toggle} />
            ))}
          </div>
        </div>
      )}

      <div className="mt-8 text-center">
        <button onClick={() => navigate('/movies')} className="text-sm font-medium text-gold-400 transition hover:text-gold-300">
          Browse the full catalog instead
        </button>
      </div>
    </div>
  );
}
