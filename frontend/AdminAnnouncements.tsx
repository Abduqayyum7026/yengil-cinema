import { useState } from 'react';
import { Megaphone, Plus, Trash2, Pin, PinOff, Eye, Send } from 'lucide-react';
import { useAdmin, todayIso, formatDate } from '@/admin/adminData';
import { SectionHeader, Modal, Field, inputClass, Badge } from '@/admin/ui';

export function AdminAnnouncements() {
  const { announcements, addAnnouncement, removeAnnouncement, togglePinAnnouncement, addLog } = useAdmin();
  const [creating, setCreating] = useState(false);
  const [previewing, setPreviewing] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState<number | null>(null);
  const [draft, setDraft] = useState({ title: '', body: '', pinned: false });

  const sorted = [...announcements].sort((a, b) => Number(b.pinned) - Number(a.pinned) || b.date.localeCompare(a.date));

  return (
    <div>
      <SectionHeader
        title="Announcements"
        subtitle="Compose and preview messages for viewers — nothing is sent automatically"
        action={
          <button onClick={() => setCreating(true)} className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-gold-400 to-gold-600 px-5 py-2.5 text-sm font-bold text-ink-950 transition hover:brightness-110">
            <Plus className="h-4 w-4" /> New announcement
          </button>
        }
      />

      <div className="space-y-3">
        {sorted.map((a) => (
          <div key={a.id} className="rounded-2xl border border-white/5 bg-ink-900/60 p-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-display text-base font-semibold text-zinc-100">{a.title}</p>
                  {a.pinned && <Badge tone="gold"><Pin className="h-3 w-3" /> Pinned</Badge>}
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">{a.body}</p>
                <p className="mt-2 text-[11px] text-zinc-600">Posted {formatDate(a.date)}</p>
              </div>
              <div className="flex shrink-0 gap-1.5">
                <button onClick={() => { togglePinAnnouncement(a.id); addLog(a.pinned ? 'Announcement unpinned' : 'Announcement pinned', '"' + a.title + '"', 'system'); }} aria-label={a.pinned ? 'Unpin' : 'Pin'} className="flex h-8 w-8 items-center justify-center rounded-full bg-white/5 text-zinc-400 transition hover:bg-gold-500/20 hover:text-gold-300">
                  {a.pinned ? <PinOff className="h-3.5 w-3.5" /> : <Pin className="h-3.5 w-3.5" />}
                </button>
                <button onClick={() => setConfirmDelete(a.id)} aria-label="Delete announcement" className="flex h-8 w-8 items-center justify-center rounded-full bg-white/5 text-zinc-400 transition hover:bg-red-500/20 hover:text-red-300">
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
        {announcements.length === 0 && <p className="py-12 text-center text-sm text-zinc-600">No announcements yet</p>}
      </div>

      {creating && (
        <Modal title="New announcement" onClose={() => setCreating(false)} wide>
          <div className="space-y-4">
            <Field label="Title"><input className={inputClass} value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} maxLength={60} /></Field>
            <Field label="Message"><textarea rows={4} className={inputClass} value={draft.body} onChange={(e) => setDraft({ ...draft, body: e.target.value })} maxLength={300} /></Field>
            <label className="flex cursor-pointer items-center gap-2.5">
              <input type="checkbox" checked={draft.pinned} onChange={(e) => setDraft({ ...draft, pinned: e.target.checked })} className="h-4 w-4 accent-gold-500" />
              <span className="text-sm text-zinc-300">Pin to the top</span>
            </label>

            <div className="flex justify-end gap-3 pt-1">
              <button onClick={() => setCreating(false)} className="rounded-full border border-white/10 px-5 py-2.5 text-sm font-semibold text-zinc-300 transition hover:bg-white/5">Cancel</button>
              <button
                onClick={() => setPreviewing(true)}
                disabled={!draft.title.trim() || !draft.body.trim()}
                className="inline-flex items-center gap-2 rounded-full border border-gold-500/40 bg-gold-500/10 px-5 py-2.5 text-sm font-semibold text-gold-300 transition hover:bg-gold-500/20 disabled:opacity-40"
              >
                <Eye className="h-4 w-4" /> Preview
              </button>
            </div>
          </div>
        </Modal>
      )}

      {/* Preview modal — shows exactly how viewers will see it */}
      {previewing && (
        <Modal title="Preview — how viewers will see it" onClose={() => setPreviewing(false)}>
          <div className="rounded-2xl border border-gold-500/20 bg-gradient-to-b from-gold-500/[0.06] to-transparent p-5">
            <div className="flex items-center justify-between gap-2">
              <p className="font-display text-lg font-bold text-white">{draft.title}</p>
              {draft.pinned && <Badge tone="gold"><Pin className="h-3 w-3" /> Pinned</Badge>}
            </div>
            <p className="mt-2 text-sm leading-relaxed text-zinc-300">{draft.body}</p>
            <p className="mt-3 text-[11px] text-zinc-600">YENGIL CINEMA · {formatDate(todayIso())}</p>
          </div>
          <p className="mt-4 flex items-center gap-1.5 text-[11px] text-zinc-600">
            <Megaphone className="h-3 w-3" /> Demo only — posting saves it to this browser and sends nothing to Telegram.
          </p>
          <div className="mt-5 flex justify-end gap-3">
            <button onClick={() => setPreviewing(false)} className="rounded-full border border-white/10 px-5 py-2.5 text-sm font-semibold text-zinc-300 transition hover:bg-white/5">Edit</button>
            <button
              onClick={() => {
                addAnnouncement({ id: (announcements.length ? Math.max(...announcements.map((a) => a.id)) : 0) + 1, title: draft.title.trim(), body: draft.body.trim(), date: todayIso(), pinned: draft.pinned });
                addLog('Announcement posted', '"' + draft.title.trim() + '"' + (draft.pinned ? ' (pinned)' : ''), 'system');
                setDraft({ title: '', body: '', pinned: false });
                setPreviewing(false);
                setCreating(false);
              }}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-gold-400 to-gold-600 px-6 py-2.5 text-sm font-bold text-ink-950 transition hover:brightness-110"
            >
              <Send className="h-4 w-4" /> Post announcement
            </button>
          </div>
        </Modal>
      )}

      {confirmDelete !== null && (
        <Modal title="Delete announcement" onClose={() => setConfirmDelete(null)}>
          <p className="text-sm leading-relaxed text-zinc-400">Delete this announcement? Viewers will no longer see it.</p>
          <div className="mt-6 flex justify-end gap-3">
            <button onClick={() => setConfirmDelete(null)} className="rounded-full border border-white/10 px-5 py-2.5 text-sm font-semibold text-zinc-300 transition hover:bg-white/5">Cancel</button>
            <button onClick={() => { removeAnnouncement(confirmDelete); addLog('Announcement deleted', 'ID ' + confirmDelete, 'system'); setConfirmDelete(null); }} className="rounded-full bg-red-600 px-6 py-2.5 text-sm font-bold text-white transition hover:bg-red-500">
              Delete
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}
