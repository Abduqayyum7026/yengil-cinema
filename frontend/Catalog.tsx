import { useMemo, useState } from 'react';
import { SlidersHorizontal, Search } from 'lucide-react';
import { movies, genres } from '@/data/movies';
import { MovieCard } from '@/components/MovieCard';
import { EmptyState } from '@/components/ui';
import { useFavorites } from '@/hooks/useFavorites';

type SortKey = 'rating' | 'newest' | 'title';

export function CatalogPage() {
  const { toggle, isFavorite } = useFavorites();
  const [genre, setGenre] = useState<string | null>(null);
  const [sort, setSort] = useState<SortKey>('rating');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    let list = movies;
    if (genre) list = list.filter((m) => m.genres.includes(genre));
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      list = list.filter((m) => m.title.toLowerCase().includes(q) || m.director.toLowerCase().includes(q));
    }
    return [...list].sort((a, b) => {
      if (sort === 'rating') return b.rating - a.rating;
      if (sort === 'newest') return b.year - a.year || b.rating - a.rating;
      return a.title.localeCompare(b.title);
    });
  }, [genre, sort, query]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 pb-24 sm:px-6">
      <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">Movies</h1>
      <p className="mt-1 text-sm text-zinc-500">{filtered.length} titles in the catalog</p>

      <div className="sticky top-[57px] z-30 -mx-4 space-y-3 bg-ink-950/90 px-4 py-3 backdrop-blur-xl sm:-mx-6 sm:px-6">
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter by title or director..."
              className="w-full rounded-xl border border-white/10 bg-ink-800/80 py-2.5 pl-10 pr-4 text-sm text-zinc-100 placeholder:text-zinc-500 outline-none transition focus:border-gold-500/50 focus:ring-1 focus:ring-gold-500/30"
            />
          </div>
          <div className="relative">
            <SlidersHorizontal className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="w-full appearance-none rounded-xl border border-white/10 bg-ink-800/80 py-2.5 pl-10 pr-8 text-sm text-zinc-100 outline-none transition focus:border-gold-500/50 sm:w-auto"
            >
              <option value="rating">Top rated</option>
              <option value="newest">Newest</option>
              <option value="title">A to Z</option>
            </select>
          </div>
        </div>
        <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 sm:-mx-6 sm:px-6">
          <button
            onClick={() => setGenre(null)}
            className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition ${
              genre === null ? 'bg-gold-500 text-ink-950' : 'border border-white/10 bg-white/5 text-zinc-300 hover:border-gold-500/40'
            }`}
          >
            All
          </button>
          {genres.map((g) => (
            <button
              key={g}
              onClick={() => setGenre(genre === g ? null : g)}
              className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                genre === g ? 'bg-gold-500 text-ink-950' : 'border border-white/10 bg-white/5 text-zinc-300 hover:border-gold-500/40'
              }`}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon={<Search className="h-7 w-7" />} title="Nothing found" subtitle="Try a different genre, title, or clear the filter." />
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {filtered.map((m) => (
            <div key={m.id} className="w-full">
              <MovieCard movie={m} isFavorite={isFavorite(m.id)} onToggleFavorite={toggle} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
