import { useMemo, useState } from 'react';
import { Plus, Pencil, Trash2, Search, Link2, Upload, Globe, EyeOff, Clapperboard, Type } from 'lucide-react';
import { useAdmin } from '@/admin/adminData';
import { SectionHeader, Modal, Field, inputClass, Badge } from '@/admin/ui';
import { poster } from '@/data/movies';
import type { AdminMovie } from '@/admin/adminData';

const LANG_OPTIONS = ['Uzbek', 'Russian', 'English', 'Karakalpak', 'Tajik', 'Kazakh'];

const emptyDraft = {
  title: '',
  year: new Date().getFullYear(),
  genres: [] as string[],
  rating: 7.0,
  duration: 100,
  age: '12+',
  country: '',
  director: '',
  cast: [] as string[],
  description: '',
  posterPath: '/photos/4159238/pexels-photo-4159238.jpeg',
  code: '',
  videoUrl: '',
  trailerUrl: '',
  contentType: 'Movie' as AdminMovie['contentType'],
  audioLangs: ['Uzbek'] as string[],
  subtitleLangs: ['Uzbek'] as string[],
  published: true,
};

function PosterPicker({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div className="flex items-start gap-4">
      <img src={poster(value, 120, 180)} alt="Poster preview" className="h-28 w-[76px] shrink-0 rounded-lg object-cover ring-1 ring-white/10" />
      <div className="flex-1 space-y-2">
        <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-gold-500/40 bg-gold-500/5 px-4 py-3 text-sm font-semibold text-gold-300 transition hover:bg-gold-500/10">
          <Upload className="h-4 w-4" /> Upload poster image
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (!file) return;
              const reader = new FileReader();
              reader.onload = () => onChange(String(reader.result));
              reader.readAsDataURL(file);
            }}
          />
        </label>
        <input className={inputClass} value={value} onChange={(e) => onChange(e.target.value)} placeholder="...or paste a poster URL" />
      </div>
    </div>
  );
}

function LangPicker({ label, options, value, onChange }: { label: string; options: string[]; value: string[]; onChange: (v: string[]) => void }) {
  return (
    <Field label={label}>
      <div className="flex flex-wrap gap-2">
        {options.map((l) => (
          <button
            key={l}
            type="button"
            onClick={() => onChange(value.includes(l) ? value.filter((x) => x !== l) : [...value, l])}
            className={'rounded-full px-3 py-1 text-xs font-semibold transition ' + (value.includes(l) ? 'bg-gold-500 text-ink-950' : 'border border-white/10 bg-white/5 text-zinc-400')}
          >
            {l}
          </button>
        ))}
      </div>
    </Field>
  );
}

export function AdminMovies() {
  const { movies, genres, updateMovie, removeMovie, addMovie, addLog } = useAdmin();
  const [query, setQuery] = useState('');
  const [genreFilter, setGenreFilter] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<'all' | 'published' | 'draft'>('all');
  const [editing, setEditing] = useState<AdminMovie | null>(null);
  const [creating, setCreating] = useState(false);
  const [draft, setDraft] = useState(emptyDraft);
  const [confirmDelete, setConfirmDelete] = useState<AdminMovie | null>(null);

  const filtered = useMemo(() => {
    let list = movies;
    const q = query.trim().toLowerCase();
    if (q) list = list.filter((m) => m.title.toLowerCase().includes(q) || m.code.toLowerCase().includes(q) || m.director.toLowerCase().includes(q));
    if (genreFilter) list = list.filter((m) => m.genres.includes(genreFilter));
    if (statusFilter === 'published') list = list.filter((m) => m.published);
    if (statusFilter === 'draft') list = list.filter((m) => !m.published);
    return list;
  }, [movies, query, genreFilter, statusFilter]);

  const toggleIn = (arr: string[], v: string) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

  const form = creating ? draft : editing;
  const setForm = (patch: Partial<AdminMovie>) =>
    creating ? setDraft({ ...draft, ...patch }) : setEditing({ ...editing!, ...patch });

  const submit = () => {
    if (!form || !form.title.trim()) return;
    if (creating) {
      const id = movies.length ? Math.max(...movies.map((m) => m.id)) + 1 : 1;
      addMovie({ ...form, id, title: form.title.trim(), code: form.code.trim() || 'YC-' + String(id).padStart(3, '0'), genres: form.genres.length ? form.genres : ['Drama'] });
      addLog('Movie added', form.title.trim() + ' (' + (form.code.trim() || 'YC-' + String(id).padStart(3, '0')) + ') added', 'content');
      setCreating(false);
    } else {
      updateMovie(editing!.id, editing!);
      addLog('Movie updated', editing!.title.trim() + ' (' + editing!.code + ') details changed', 'content');
      setEditing(null);
    }
  };

  return (
    <div>
      <SectionHeader
        title="Movies"
        subtitle={movies.length + ' titles · demo data stored in this browser'}
        action={
          <button
            onClick={() => {
              setDraft({ ...emptyDraft, code: 'YC-' + String((movies.length ? Math.max(...movies.map((m) => m.id)) : 0) + 1).padStart(3, '0') });
              setCreating(true);
            }}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-gold-400 to-gold-600 px-5 py-2.5 text-sm font-bold text-ink-950 transition hover:brightness-110 active:scale-95"
          >
            <Plus className="h-4 w-4" /> Add movie
          </button>
        }
      />

      <div className="mb-5 flex flex-col gap-3 lg:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by title, code, or director..." className={inputClass + ' pl-10'} />
        </div>
        <div className="no-scrollbar flex gap-2 overflow-x-auto">
          <select value={genreFilter ?? ''} onChange={(e) => setGenreFilter(e.target.value || null)} className={inputClass + ' shrink-0'}>
            <option value="">All genres</option>
            {genres.map((g) => <option key={g} value={g}>{g}</option>)}
          </select>
          <div className="flex shrink-0 gap-1 rounded-xl border border-white/10 bg-ink-800/80 p-1">
            {(['all', 'published', 'draft'] as const).map((s) => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={'rounded-lg px-3 py-1.5 text-xs font-semibold capitalize transition ' + (statusFilter === s ? 'bg-gold-500 text-ink-950' : 'text-zinc-400 hover:text-zinc-200')}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-white/5 bg-ink-900/60">
        <table className="hidden w-full text-left lg:table">
          <thead>
            <tr className="border-b border-white/5 text-[11px] uppercase tracking-wider text-zinc-500">
              <th className="px-5 py-3 font-semibold">Movie</th>
              <th className="px-3 py-3 font-semibold">Code</th>
              <th className="px-3 py-3 font-semibold">Genres</th>
              <th className="px-3 py-3 font-semibold">Type</th>
              <th className="px-3 py-3 font-semibold">Audio / Subs</th>
              <th className="px-3 py-3 font-semibold">Status</th>
              <th className="px-5 py-3 text-right font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((m) => (
              <tr key={m.id} className="border-b border-white/5 transition last:border-0 hover:bg-white/[0.03]">
                <td className="px-5 py-3">
                  <div className="flex items-center gap-3">
                    <img src={poster(m.posterPath, 60, 90)} alt="" loading="lazy" className="h-12 w-8 rounded-md object-cover" />
                    <div>
                      <p className="text-sm font-semibold text-zinc-100">{m.title}</p>
                      <p className="text-[11px] text-zinc-500">{m.year} · {m.director}</p>
                    </div>
                  </div>
                </td>
                <td className="px-3 py-3 font-mono text-xs text-gold-300">{m.code}</td>
                <td className="px-3 py-3 text-xs text-zinc-400">{m.genres.join(', ')}</td>
                <td className="px-3 py-3 text-[11px] text-zinc-500">
                  {(m.audioLangs ?? []).slice(0, 2).join(', ')}<br />
                  <span className="text-zinc-600">sub: {(m.subtitleLangs ?? []).slice(0, 2).join(', ')}</span>
                </td>
                <td className="px-3 py-3">
                  <Badge tone="gold">{m.contentType ?? 'Movie'}</Badge>
                </td>
                <td className="px-3 py-3">
                  {m.published ? <Badge tone="green"><Globe className="h-3 w-3" /> Published</Badge> : <Badge tone="neutral"><EyeOff className="h-3 w-3" /> Draft</Badge>}
                </td>
                <td className="px-5 py-3">
                  <div className="flex justify-end gap-1.5">
                    <button onClick={() => setEditing({ ...m, audioLangs: m.audioLangs ?? [], subtitleLangs: m.subtitleLangs ?? [] })} aria-label={'Edit ' + m.title} className="flex h-8 w-8 items-center justify-center rounded-full bg-white/5 text-zinc-400 transition hover:bg-gold-500/20 hover:text-gold-300">
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button onClick={() => setConfirmDelete(m)} aria-label={'Delete ' + m.title} className="flex h-8 w-8 items-center justify-center rounded-full bg-white/5 text-zinc-400 transition hover:bg-red-500/20 hover:text-red-300">
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Mobile cards */}
        <div className="space-y-3 p-4 lg:hidden">
          {filtered.map((m) => (
            <div key={m.id} className="flex gap-3 rounded-xl border border-white/5 bg-ink-800/60 p-3">
              <img src={poster(m.posterPath, 60, 90)} alt="" loading="lazy" className="h-16 w-11 rounded-lg object-cover" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-zinc-100">{m.title}</p>
                <p className="text-[11px] text-zinc-500">{m.code} · {m.year}</p>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {m.published ? <Badge tone="green">Published</Badge> : <Badge tone="neutral">Draft</Badge>}
                  <Badge tone="gold">{m.rating.toFixed(1)}</Badge>
                </div>
              </div>
              <div className="flex flex-col justify-center gap-1.5">
                <button onClick={() => setEditing({ ...m, audioLangs: m.audioLangs ?? [], subtitleLangs: m.subtitleLangs ?? [] })} aria-label={'Edit ' + m.title} className="flex h-8 w-8 items-center justify-center rounded-full bg-white/5 text-zinc-400 transition hover:bg-gold-500/20 hover:text-gold-300">
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                <button onClick={() => setConfirmDelete(m)} aria-label={'Delete ' + m.title} className="flex h-8 w-8 items-center justify-center rounded-full bg-white/5 text-zinc-400 transition hover:bg-red-500/20 hover:text-red-300">
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && <p className="py-12 text-center text-sm text-zinc-600">No movies match the current filters</p>}
      </div>

      {(creating || editing) && form && (
        <Modal title={creating ? 'Add movie' : 'Edit — ' + editing!.title} onClose={() => { setCreating(false); setEditing(null); }} wide>
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Title"><input className={inputClass} value={form.title} onChange={(e) => setForm({ title: e.target.value })} /></Field>
              <Field label="Unique movie code"><input className={inputClass} value={form.code} onChange={(e) => setForm({ code: e.target.value })} placeholder="YC-021" /></Field>
              <Field label="Release year"><input type="number" className={inputClass} value={form.year} onChange={(e) => setForm({ year: Number(e.target.value) })} /></Field>
              <Field label="Country"><input className={inputClass} value={form.country} onChange={(e) => setForm({ country: e.target.value })} /></Field>
              <Field label="Director"><input className={inputClass} value={form.director} onChange={(e) => setForm({ director: e.target.value })} /></Field>
              <Field label="Cast (comma separated)"><input className={inputClass} value={form.cast.join(', ')} onChange={(e) => setForm({ cast: e.target.value.split(',').map((c) => c.trim()) })} /></Field>
              <Field label="Rating (0-10)"><input type="number" step="0.1" min="0" max="10" className={inputClass} value={form.rating} onChange={(e) => setForm({ rating: Number(e.target.value) })} /></Field>
              <Field label="Duration (minutes)"><input type="number" className={inputClass} value={form.duration} onChange={(e) => setForm({ duration: Number(e.target.value) })} /></Field>
            </div>

            <Field label="Poster"><PosterPicker value={form.posterPath} onChange={(v) => setForm({ posterPath: v })} /></Field>

            <Field label="Authorized watch URL">
              <div className="relative">
                <Link2 className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-600" />
                <input className={inputClass + ' pl-10'} value={form.videoUrl} onChange={(e) => setForm({ videoUrl: e.target.value })} placeholder="https://cdn.example.com/video/master.m3u8" />
              </div>
            </Field>

            <Field label="Trailer URL">
              <div className="relative">
                <Link2 className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-600" />
                <input className={inputClass + ' pl-10'} value={form.trailerUrl ?? ''} onChange={(e) => setForm({ trailerUrl: e.target.value })} placeholder="https://cdn.example.com/trailer.mp4" />
              </div>
            </Field>

            <Field label="Content type">
              <div className="flex flex-wrap gap-2">
                {(['Movie', 'Documentary', 'Short film', 'Concert'] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setForm({ contentType: t })}
                    className={'rounded-full px-4 py-1.5 text-xs font-semibold transition ' + (form.contentType === t ? 'bg-gold-500 text-ink-950' : 'border border-white/10 bg-white/5 text-zinc-400 hover:border-gold-500/40')}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </Field>

            <Field label="Genres">
              <div className="flex flex-wrap gap-2">
                {genres.map((g) => (
                  <button key={g} type="button" onClick={() => setForm({ genres: toggleIn(form.genres, g) })} className={'rounded-full px-3 py-1 text-xs font-semibold transition ' + (form.genres.includes(g) ? 'bg-gold-500 text-ink-950' : 'border border-white/10 bg-white/5 text-zinc-400')}>
                    {g}
                  </button>
                ))}
              </div>
            </Field>

            <Field label="Language (audio)">
              <select className={inputClass} value={form.audioLangs[0] ?? 'Uzbek'} onChange={(e) => setForm({ audioLangs: [e.target.value] })}>
                {LANG_OPTIONS.map((l) => <option key={l} value={l}>{l}</option>)}
              </select>
            </Field>
            <LangPicker label="Additional audio languages" options={LANG_OPTIONS} value={form.audioLangs.slice(1)} onChange={(v) => setForm({ audioLangs: [form.audioLangs[0] ?? 'Uzbek', ...v] })} />
            <LangPicker label="Subtitle languages" options={LANG_OPTIONS} value={form.subtitleLangs} onChange={(v) => setForm({ subtitleLangs: v })} />

            <label className="flex cursor-pointer items-center gap-2.5">
              <input type="checkbox" checked={form.published} onChange={(e) => setForm({ published: e.target.checked })} className="h-4 w-4 accent-gold-500" />
              <span className="text-sm text-zinc-300">Published (visible to viewers)</span>
            </label>

            <Field label="Description"><textarea rows={3} className={inputClass} value={form.description} onChange={(e) => setForm({ description: e.target.value })} /></Field>

            <div className="flex justify-end gap-3 pt-2">
              <button onClick={() => { setCreating(false); setEditing(null); }} className="rounded-full border border-white/10 px-5 py-2.5 text-sm font-semibold text-zinc-300 transition hover:bg-white/5">Cancel</button>
              <button onClick={submit} disabled={!form.title.trim()} className="rounded-full bg-gradient-to-r from-gold-400 to-gold-600 px-6 py-2.5 text-sm font-bold text-ink-950 transition hover:brightness-110 disabled:opacity-40">
                {creating ? 'Add movie' : 'Save changes'}
              </button>
            </div>
          </div>
        </Modal>
      )}

      {confirmDelete && (
        <Modal title="Delete movie" onClose={() => setConfirmDelete(null)}>
          <p className="text-sm leading-relaxed text-zinc-400">
            Remove <span className="font-semibold text-white">{confirmDelete.title}</span> ({confirmDelete.code}) from the catalog? This action cannot be undone.
          </p>
          <div className="mt-6 flex justify-end gap-3">
            <button onClick={() => setConfirmDelete(null)} className="rounded-full border border-white/10 px-5 py-2.5 text-sm font-semibold text-zinc-300 transition hover:bg-white/5">Cancel</button>
            <button onClick={() => { removeMovie(confirmDelete.id); addLog('Movie deleted', confirmDelete.title + ' removed from catalog', 'content'); setConfirmDelete(null); }} className="rounded-full bg-red-600 px-6 py-2.5 text-sm font-bold text-white transition hover:bg-red-500">
              Delete
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}
