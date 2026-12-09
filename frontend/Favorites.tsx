import { useMemo, useState } from 'react';
import { Heart, Search } from 'lucide-react';
import { movies } from '@/data/movies';
import { MovieCard } from '@/components/MovieCard';
import { EmptyState } from '@/components/ui';
import { useFavorites } from '@/hooks/useFavorites';

export function FavoritesPage() {
  const { ids, toggle } = useFavorites();
  const [query, setQuery] = useState('');

  const favorites = useMemo(() => {
    const list = movies.filter((m) => ids.includes(m.id));
    const q = query.trim().toLowerCase();
    return q ? list.filter((m) => m.title.toLowerCase().includes(q)) : list;
  }, [ids, query]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 pb-24 sm:px-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">Favorites</h1>
          <p className="mt-1 text-sm text-zinc-500">
            {ids.length === 0 ? 'Nothing saved yet' : `${ids.length} saved title${ids.length === 1 ? '' : 's'}`}
          </p>
        </div>
        {ids.length > 5 && (
          <div className="relative sm:w-64">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter favorites..."
              className="w-full rounded-xl border border-white/10 bg-ink-800/80 py-2.5 pl-10 pr-4 text-sm text-zinc-100 placeholder:text-zinc-500 outline-none transition focus:border-gold-500/50"
            />
          </div>
        )}
      </div>

      {favorites.length === 0 ? (
        <EmptyState
          icon={<Heart className="h-7 w-7" />}
          title={ids.length === 0 ? 'Your list is empty' : 'No matches here'}
          subtitle={ids.length === 0 ? 'Tap the heart on any movie poster to keep it here for later.' : 'No favorite matches that filter.'}
        />
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {favorites.map((m) => (
            <MovieCard key={m.id} movie={m} isFavorite onToggleFavorite={toggle} />
          ))}
        </div>
      )}
    </div>
  );
}
