import { useMemo, useState } from 'react';
import { Plus, Pencil, Trash2, Search, Tv } from 'lucide-react';
import { useAdmin, seriesGenreOptions } from '@/admin/adminData';
import { SectionHeader, Modal, Field, inputClass, Badge } from '@/admin/ui';
import { poster } from '@/data/movies';
import type { Series } from '@/admin/adminData';

export function AdminSeries() {
  const { series, episodes, addSeries, updateSeries, removeSeries, addLog } = useAdmin();
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'Ongoing' | 'Completed'>('all');
  const empty: Series = { id: 0, title: '', year: new Date().getFullYear(), genres: [], rating: 7.5, seasons: 1, totalEpisodes: 0, description: '', posterPath: '/photos/8108305/pexels-photo-8108305.jpeg', code: '', status: 'Ongoing' };
  const [creating, setCreating] = useState(false);
  const [editing, setEditing] = useState<Series | null>(null);
  const [draft, setDraft] = useState<Series>(empty);
  const [confirmDelete, setConfirmDelete] = useState<Series | null>(null);

  const filtered = useMemo(() => {
    let list = series;
    const q = query.trim().toLowerCase();
    if (q) list = list.filter((s) => s.title.toLowerCase().includes(q) || s.code.toLowerCase().includes(q));
    if (statusFilter !== 'all') list = list.filter((s) => s.status === statusFilter);
    return list;
  }, [series, query, statusFilter]);

  const submit = () => {
    const form = creating ? draft : editing;
    if (!form || !form.title.trim()) return;
    if (creating) {
      const id = series.length ? Math.max(...series.map((s) => s.id)) + 1 : 1;
      addSeries({ ...form, id, title: form.title.trim(), code: form.code.trim() || 'YS-' + String(id).padStart(3, '0') });
      addLog('Series added', form.title.trim() + ' added to catalog', 'content');
      setCreating(false);
    } else {
      updateSeries(editing!.id, editing!);
      addLog('Series updated', editing!.title.trim() + ' details changed', 'content');
      setEditing(null);
    }
  };

  const form = creating ? draft : editing;
  const setForm = (patch: Partial<Series>) => (creating ? setDraft({ ...draft, ...patch }) : setEditing({ ...editing!, ...patch }));

  return (
    <div>
      <SectionHeader title="Series" subtitle={series.length + ' shows · ' + episodes.length + ' episodes on record'} />

      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-sm">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search series by title or code..." className={inputClass + ' pl-10'} />
        </div>
        <div className="flex items-center gap-2">
          <div className="flex gap-1 rounded-xl border border-white/10 bg-ink-800/80 p-1">
            {(['all', 'Ongoing', 'Completed'] as const).map((s) => (
              <button key={s} onClick={() => setStatusFilter(s)} className={'rounded-lg px-3 py-1.5 text-xs font-semibold transition ' + (statusFilter === s ? 'bg-gold-500 text-ink-950' : 'text-zinc-400 hover:text-zinc-200')}>
                {s}
              </button>
            ))}
          </div>
          <button
            onClick={() => { setDraft({ ...empty, code: 'YS-' + String((series.length ? Math.max(...series.map((s) => s.id)) : 0) + 1).padStart(3, '0') }); setCreating(true); }}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-gold-400 to-gold-600 px-5 py-2.5 text-sm font-bold text-ink-950 transition hover:brightness-110"
          >
            <Plus className="h-4 w-4" /> Add series
          </button>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {filtered.map((s) => (
          <div key={s.id} className="flex gap-3 rounded-2xl border border-white/5 bg-ink-900/60 p-4">
            <img src={poster(s.posterPath, 90, 135)} alt="" loading="lazy" className="h-24 w-16 rounded-lg object-cover" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-zinc-100">{s.title}</p>
              <p className="text-[11px] text-zinc-500">{s.code} · {s.year}</p>
              <p className="mt-1 text-[11px] text-zinc-500">{s.seasons} season{s.seasons > 1 ? 's' : ''} · {s.totalEpisodes} episodes</p>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                <Badge tone="gold">{s.rating.toFixed(1)}</Badge>
                <Badge tone={s.status === 'Ongoing' ? 'green' : 'neutral'}>{s.status}</Badge>
              </div>
              <div className="mt-2 flex gap-1.5">
                <button onClick={() => setEditing({ ...s })} aria-label={'Edit ' + s.title} className="flex h-7 w-7 items-center justify-center rounded-full bg-white/5 text-zinc-400 transition hover:bg-gold-500/20 hover:text-gold-300">
                  <Pencil className="h-3 w-3" />
                </button>
                <button onClick={() => setConfirmDelete(s)} aria-label={'Delete ' + s.title} className="flex h-7 w-7 items-center justify-center rounded-full bg-white/5 text-zinc-400 transition hover:bg-red-500/20 hover:text-red-300">
                  <Trash2 className="h-3 w-3" />
                </button>
              </div>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="col-span-full py-12 text-center text-sm text-zinc-600"><Tv className="mx-auto mb-2 h-6 w-6" /> No series match the current filters</div>
        )}
      </div>

      {(creating || editing) && form && (
        <Modal title={creating ? 'Add series' : 'Edit — ' + editing!.title} onClose={() => { setCreating(false); setEditing(null); }} wide>
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Title"><input className={inputClass} value={form.title} onChange={(e) => setForm({ title: e.target.value })} /></Field>
              <Field label="Series code"><input className={inputClass} value={form.code} onChange={(e) => setForm({ code: e.target.value })} /></Field>
              <Field label="Year"><input type="number" className={inputClass} value={form.year} onChange={(e) => setForm({ year: Number(e.target.value) })} /></Field>
              <Field label="Seasons"><input type="number" min="1" className={inputClass} value={form.seasons} onChange={(e) => setForm({ seasons: Number(e.target.value) })} /></Field>
              <Field label="Total episodes"><input type="number" min="0" className={inputClass} value={form.totalEpisodes} onChange={(e) => setForm({ totalEpisodes: Number(e.target.value) })} /></Field>
              <Field label="Rating (0-10)"><input type="number" step="0.1" min="0" max="10" className={inputClass} value={form.rating} onChange={(e) => setForm({ rating: Number(e.target.value) })} /></Field>
            </div>
            <Field label="Poster">
              <div className="flex items-start gap-4">
                <img src={poster(form.posterPath, 120, 180)} alt="Preview" className="h-28 w-[76px] shrink-0 rounded-lg object-cover ring-1 ring-white/10" />
                <input className={inputClass} value={form.posterPath} onChange={(e) => setForm({ posterPath: e.target.value })} placeholder="Poster URL" />
              </div>
            </Field>
            <Field label="Status">
              <div className="flex gap-2">
                {(['Ongoing', 'Completed'] as const).map((st) => (
                  <button key={st} type="button" onClick={() => setForm({ status: st })} className={'rounded-full px-4 py-1.5 text-xs font-semibold transition ' + (form.status === st ? 'bg-gold-500 text-ink-950' : 'border border-white/10 bg-white/5 text-zinc-400')}>
                    {st}
                  </button>
                ))}
              </div>
            </Field>
            <Field label="Genres">
              <div className="flex flex-wrap gap-2">
                {seriesGenreOptions.map((g) => (
                  <button key={g} type="button" onClick={() => setForm({ genres: form.genres.includes(g) ? form.genres.filter((x) => x !== g) : [...form.genres, g] })} className={'rounded-full px-3 py-1 text-xs font-semibold transition ' + (form.genres.includes(g) ? 'bg-gold-500 text-ink-950' : 'border border-white/10 bg-white/5 text-zinc-400')}>
                    {g}
                  </button>
                ))}
              </div>
            </Field>
            <Field label="Description"><textarea rows={3} className={inputClass} value={form.description} onChange={(e) => setForm({ description: e.target.value })} /></Field>
            <div className="flex justify-end gap-3 pt-2">
              <button onClick={() => { setCreating(false); setEditing(null); }} className="rounded-full border border-white/10 px-5 py-2.5 text-sm font-semibold text-zinc-300 transition hover:bg-white/5">Cancel</button>
              <button onClick={submit} disabled={!form.title.trim()} className="rounded-full bg-gradient-to-r from-gold-400 to-gold-600 px-6 py-2.5 text-sm font-bold text-ink-950 transition hover:brightness-110 disabled:opacity-40">
                {creating ? 'Add series' : 'Save changes'}
              </button>
            </div>
          </div>
        </Modal>
      )}

      {confirmDelete && (
        <Modal title="Delete series" onClose={() => setConfirmDelete(null)}>
          <p className="text-sm leading-relaxed text-zinc-400">
            Remove <span className="font-semibold text-white">{confirmDelete.title}</span> ({confirmDelete.code}) and all its episodes? This action cannot be undone.
          </p>
          <div className="mt-6 flex justify-end gap-3">
            <button onClick={() => setConfirmDelete(null)} className="rounded-full border border-white/10 px-5 py-2.5 text-sm font-semibold text-zinc-300 transition hover:bg-white/5">Cancel</button>
            <button onClick={() => { removeSeries(confirmDelete.id); addLog('Series deleted', confirmDelete.title + ' removed', 'content'); setConfirmDelete(null); }} className="rounded-full bg-red-600 px-6 py-2.5 text-sm font-bold text-white transition hover:bg-red-500">
              Delete
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}
