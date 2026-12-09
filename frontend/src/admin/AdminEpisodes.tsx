import { useMemo, useState } from 'react';
import { Plus, Pencil, Trash2, Link2, ListVideo } from 'lucide-react';
import { useAdmin } from '@/admin/adminData';
import { SectionHeader, Modal, Field, inputClass, Badge } from '@/admin/ui';
import type { Episode } from '@/admin/adminData';

export function AdminEpisodes() {
  const { series, episodes, addEpisode, updateEpisode, removeEpisode, addLog } = useAdmin();
  const [selectedSeries, setSelectedSeries] = useState<number | null>(series[0]?.id ?? null);
  const [seasonFilter, setSeasonFilter] = useState<number | null>(null);
  const [creating, setCreating] = useState(false);
  const [editing, setEditing] = useState<Episode | null>(null);
  const emptyEp = { season: 1, number: 1, title: '', duration: 45, videoUrl: '' };
  const [draft, setDraft] = useState(emptyEp);

  const list = useMemo(
    () =>
      episodes
        .filter((e) => e.seriesId === selectedSeries)
        .filter((e) => (seasonFilter === null ? true : e.season === seasonFilter))
        .sort((a, b) => a.season - b.season || a.number - b.number),
    [episodes, selectedSeries, seasonFilter],
  );
  const current = series.find((s) => s.id === selectedSeries);
  const seasons = current ? Array.from({ length: current.seasons }, (_, i) => i + 1) : [];

  return (
    <div>
      <SectionHeader title="Episodes" subtitle="Manage seasons and episodes per series" />

      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <select value={selectedSeries ?? ''} onChange={(e) => { setSelectedSeries(Number(e.target.value)); setSeasonFilter(null); }} className={inputClass + ' sm:max-w-xs'}>
          {series.map((s) => (
            <option key={s.id} value={s.id}>{s.title} ({s.code})</option>
          ))}
        </select>
        <div className="flex items-center gap-2">
          {seasons.length > 1 && (
            <div className="flex gap-1 rounded-xl border border-white/10 bg-ink-800/80 p-1">
              <button onClick={() => setSeasonFilter(null)} className={'rounded-lg px-3 py-1.5 text-xs font-semibold transition ' + (seasonFilter === null ? 'bg-gold-500 text-ink-950' : 'text-zinc-400')}>
                All
              </button>
              {seasons.map((sn) => (
                <button key={sn} onClick={() => setSeasonFilter(sn)} className={'rounded-lg px-3 py-1.5 text-xs font-semibold transition ' + (seasonFilter === sn ? 'bg-gold-500 text-ink-950' : 'text-zinc-400')}>
                  S{sn}
                </button>
              ))}
            </div>
          )}
          <button
            onClick={() => {
              if (selectedSeries === null) return;
              const nums = episodes.filter((e) => e.seriesId === selectedSeries && (seasonFilter === null || e.season === seasonFilter)).map((e) => e.number);
              setDraft({ ...emptyEp, number: nums.length ? Math.max(...nums) + 1 : 1, season: seasonFilter ?? 1 });
              setCreating(true);
            }}
            disabled={selectedSeries === null}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-gold-400 to-gold-600 px-5 py-2.5 text-sm font-bold text-ink-950 transition hover:brightness-110 disabled:opacity-40"
          >
            <Plus className="h-4 w-4" /> Add episode
          </button>
        </div>
      </div>

      {current && (
        <div className="overflow-hidden rounded-2xl border border-white/5 bg-ink-900/60">
          {list.map((ep, i) => (
            <div key={ep.id} className={'flex items-center gap-4 px-5 py-3.5 ' + (i < list.length - 1 ? 'border-b border-white/5' : '')}>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gold-500/10 text-[10px] font-bold text-gold-300 ring-1 ring-gold-500/25">
                S{ep.season}E{ep.number}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-zinc-100">{ep.title}</p>
                <p className="text-[11px] text-zinc-500">{ep.duration} min</p>
              </div>
              {ep.videoUrl ? <Badge tone="green">Video linked</Badge> : <Badge tone="red">No video</Badge>}
              <div className="flex gap-1.5">
                <button onClick={() => setEditing({ ...ep })} aria-label={'Edit ' + ep.title} className="flex h-8 w-8 items-center justify-center rounded-full bg-white/5 text-zinc-400 transition hover:bg-gold-500/20 hover:text-gold-300">
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                <button onClick={() => { removeEpisode(ep.id); addLog('Episode deleted', ep.title + ' removed from ' + current.title, 'content'); }} aria-label={'Delete ' + ep.title} className="flex h-8 w-8 items-center justify-center rounded-full bg-white/5 text-zinc-400 transition hover:bg-red-500/20 hover:text-red-300">
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
          {list.length === 0 && (
            <p className="py-10 text-center text-sm text-zinc-600"><ListVideo className="mx-auto mb-2 h-6 w-6" /> No episodes in this view yet</p>
          )}
        </div>
      )}

      {(creating || editing) && (
        <Modal title={creating ? 'Add episode' : 'Edit episode'} onClose={() => { setCreating(false); setEditing(null); }}>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Field label="Season"><input type="number" min="1" className={inputClass} value={creating ? draft.season : editing!.season} onChange={(e) => (creating ? setDraft({ ...draft, season: Number(e.target.value) }) : setEditing({ ...editing!, season: Number(e.target.value) }))} /></Field>
              <Field label="Episode #"><input type="number" min="1" className={inputClass} value={creating ? draft.number : editing!.number} onChange={(e) => (creating ? setDraft({ ...draft, number: Number(e.target.value) }) : setEditing({ ...editing!, number: Number(e.target.value) }))} /></Field>
            </div>
            <Field label="Title"><input className={inputClass} value={creating ? draft.title : editing!.title} onChange={(e) => (creating ? setDraft({ ...draft, title: e.target.value }) : setEditing({ ...editing!, title: e.target.value }))} /></Field>
            <Field label="Duration (minutes)"><input type="number" className={inputClass} value={creating ? draft.duration : editing!.duration} onChange={(e) => (creating ? setDraft({ ...draft, duration: Number(e.target.value) }) : setEditing({ ...editing!, duration: Number(e.target.value) }))} /></Field>
            <Field label="Video URL">
              <div className="relative">
                <Link2 className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-600" />
                <input className={inputClass + ' pl-10'} value={creating ? draft.videoUrl : editing!.videoUrl} onChange={(e) => (creating ? setDraft({ ...draft, videoUrl: e.target.value }) : setEditing({ ...editing!, videoUrl: e.target.value }))} />
              </div>
            </Field>
            <div className="flex justify-end gap-3 pt-2">
              <button onClick={() => { setCreating(false); setEditing(null); }} className="rounded-full border border-white/10 px-5 py-2.5 text-sm font-semibold text-zinc-300 transition hover:bg-white/5">Cancel</button>
              <button
                onClick={() => {
                  const form = creating ? draft : editing!;
                  if (!form.title.trim()) return;
                  if (creating) {
                    addEpisode({ ...form, id: (episodes.length ? Math.max(...episodes.map((e) => e.id)) : 0) + 1, seriesId: selectedSeries!, title: form.title.trim() });
                    addLog('Episode added', form.title.trim() + ' added to ' + (current?.title ?? ''), 'content');
                    setCreating(false);
                  } else {
                    updateEpisode(editing!.id, editing!);
                    addLog('Episode updated', editing!.title + ' details changed', 'content');
                    setEditing(null);
                  }
                }}
                disabled={!(creating ? draft.title.trim() : editing!.title.trim())}
                className="rounded-full bg-gradient-to-r from-gold-400 to-gold-600 px-6 py-2.5 text-sm font-bold text-ink-950 transition hover:brightness-110 disabled:opacity-40"
              >
                {creating ? 'Add episode' : 'Save'}
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
