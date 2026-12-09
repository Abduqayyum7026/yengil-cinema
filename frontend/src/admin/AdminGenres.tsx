import { useState } from 'react';
import { Plus, Trash2, Tags } from 'lucide-react';
import { useAdmin } from '@/admin/adminData';
import { SectionHeader, Badge, inputClass } from '@/admin/ui';

export function AdminGenres() {
  const { genres, addGenre, removeGenre, addLog, movies, series } = useAdmin();
  const [newGenre, setNewGenre] = useState('');
  const [error, setError] = useState('');

  return (
    <div>
      <SectionHeader title="Genres" subtitle={genres.length + ' genres — used by movies and series'} />

      <div className="mb-5 flex flex-col gap-3 sm:flex-row">
        <input
          value={newGenre}
          onChange={(e) => { setNewGenre(e.target.value); setError(''); }}
          placeholder="New genre name..."
          className={inputClass + ' flex-1'}
          maxLength={24}
        />
        <button
          onClick={() => {
            const name = newGenre.trim();
            if (!name) return;
            if (genres.some((g) => g.toLowerCase() === name.toLowerCase())) {
              setError('"' + name + '" already exists');
              return;
            }
            addGenre(name);
            addLog('Genre added', '"' + name + '" added to genre list', 'content');
            setNewGenre('');
          }}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-gold-400 to-gold-600 px-5 py-2.5 text-sm font-bold text-ink-950 transition hover:brightness-110"
        >
          <Plus className="h-4 w-4" /> Add genre
        </button>
      </div>

      {error && <p className="mb-4 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-sm text-red-300">{error}</p>}

      <div className="rounded-2xl border border-white/5 bg-ink-900/60 p-5">
        <div className="flex flex-wrap gap-2">
          {genres.map((g) => {
            const movieCount = movies.filter((m) => m.genres.includes(g)).length;
            const seriesCount = series.filter((s) => s.genres.includes(g)).length;
            const inUse = movieCount + seriesCount > 0;
            return (
              <span key={g} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-zinc-200">
                {g}
                {inUse && <Badge tone="neutral">{movieCount} film{movieCount === 1 ? '' : 's'} · {seriesCount} series</Badge>}
                <button onClick={() => { removeGenre(g); addLog('Genre removed', '"' + g + '" removed', 'content'); }} aria-label={'Remove ' + g} className="text-zinc-500 transition hover:text-red-400">
                  <Trash2 className="h-3 w-3" />
                </button>
              </span>
            );
          })}
          {genres.length === 0 && (
            <p className="py-6 text-center text-sm text-zinc-600"><Tags className="mx-auto mb-2 h-5 w-5" /> No genres defined</p>
          )}
        </div>
        <p className="mt-4 text-xs text-zinc-600">Removing a genre does not delete it from existing movies or series.</p>
      </div>
    </div>
  );
}
