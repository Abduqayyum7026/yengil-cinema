import { useState } from 'react';
import { User, Crown, Heart, Bookmark, Settings, LogOut, Pencil, Film, Check, ShieldCheck } from 'lucide-react';
import { movies, poster } from '@/data/movies';
import { useFavorites } from '@/hooks/useFavorites';
import { navigate } from '@/hooks/useRoute';

export function ProfilePage() {
  const { ids, toggle } = useFavorites();
  const [name, setName] = useState('Guest Viewer');
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(name);
  const [notifications, setNotifications] = useState(true);
  const [autoplay, setAutoplay] = useState(true);

  const watched = Math.min(ids.length * 3 + 7, movies.length);
  const isPremium = false;

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 pb-24 sm:px-6">
      <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">Profile</h1>

      <div className="mt-6 overflow-hidden rounded-2xl border border-white/5 bg-ink-900/60">
        <div className="h-24 bg-gradient-to-r from-gold-900/60 via-ink-800 to-ink-800" />
        <div className="-mt-10 flex flex-col gap-4 px-6 pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex items-end gap-4">
            <div className="flex h-20 w-20 items-center justify-center rounded-full border-4 border-ink-900 bg-gradient-to-br from-gold-400 to-gold-700 text-ink-950 shadow-xl">
              <User className="h-9 w-9" />
            </div>
            <div className="pb-1">
              {editing ? (
                <div className="flex items-center gap-2">
                  <input
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    maxLength={30}
                    className="w-44 rounded-lg border border-gold-500/40 bg-ink-800 px-3 py-1.5 text-sm text-zinc-100 outline-none focus:border-gold-500"
                  />
                  <button
                    onClick={() => {
                      setName(draft.trim() || 'Guest Viewer');
                      setEditing(false);
                    }}
                    aria-label="Save name"
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-gold-500 text-ink-950 transition hover:brightness-110"
                  >
                    <Check className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <h2 className="font-display text-2xl font-bold text-white">{name}</h2>
                  <button
                    onClick={() => {
                      setDraft(name);
                      setEditing(true);
                    }}
                    aria-label="Edit name"
                    className="flex h-7 w-7 items-center justify-center rounded-full bg-white/5 text-zinc-400 transition hover:bg-white/10 hover:text-gold-300"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
              <p className="text-sm text-zinc-500">
                {isPremium ? 'Premium member' : 'Free plan'} · Watching since 2026
              </p>
            </div>
          </div>
          <button
            onClick={() => navigate('/premium')}
            className="inline-flex w-fit items-center gap-2 rounded-full border border-gold-500/50 bg-gold-500/10 px-5 py-2 text-sm font-semibold text-gold-300 transition hover:bg-gold-500/20"
          >
            <Crown className="h-4 w-4" /> Go Premium
          </button>
        </div>

        <div className="grid grid-cols-3 divide-x divide-white/5 border-t border-white/5">
          {[
            { icon: Film, label: 'Watched', value: watched },
            { icon: Heart, label: 'Favorites', value: ids.length },
            { icon: Bookmark, label: 'Watchlist', value: 0 },
          ].map((s) => (
            <div key={s.label} className="flex flex-col items-center gap-0.5 py-4">
              <s.icon className="h-4 w-4 text-gold-500/70" />
              <span className="font-display text-xl font-bold text-zinc-100">{s.value}</span>
              <span className="text-xs text-zinc-500">{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {ids.length > 0 && (
        <div className="mt-6">
          <div className="mb-3 flex items-center justify-between px-1">
            <h3 className="font-display text-lg font-semibold text-zinc-100">Your favorites</h3>
            <button onClick={() => navigate('/favorites')} className="text-sm font-medium text-gold-400 transition hover:text-gold-300">
              Manage all
            </button>
          </div>
          <div className="no-scrollbar -mx-4 flex gap-3 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:px-6">
            {movies.filter((m) => ids.includes(m.id)).slice(0, 8).map((m) => (
              <button key={m.id} onClick={() => toggle(m.id)} className="group relative w-24 shrink-0" aria-label={`Remove ${m.title} from favorites`}>
                <img src={poster(m.posterPath, 200, 300)} alt={m.title} loading="lazy" className="aspect-[2/3] w-full rounded-xl object-cover ring-1 ring-white/10 transition group-hover:ring-gold-500/50" />
                <span className="absolute inset-0 flex items-center justify-center rounded-xl bg-black/60 text-xs font-semibold text-gold-300 opacity-0 transition group-hover:opacity-100">
                  Remove
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="mt-6 space-y-2">
        <h3 className="px-1 font-display text-lg font-semibold text-zinc-100">Settings</h3>
        {[
          { label: 'New release notifications', desc: 'Tell me when a new premiere lands', value: notifications, set: setNotifications },
          { label: 'Autoplay next episode', desc: 'Continue playing automatically', value: autoplay, set: setAutoplay },
        ].map((item) => (
          <div key={item.label} className="flex items-center justify-between rounded-2xl border border-white/5 bg-ink-900/60 px-5 py-4">
            <div className="flex items-center gap-3">
              <Settings className="h-4 w-4 text-gold-500/70" />
              <div>
                <p className="text-sm font-semibold text-zinc-100">{item.label}</p>
                <p className="text-xs text-zinc-500">{item.desc}</p>
              </div>
            </div>
            <button
              onClick={() => item.set(!item.value)}
              role="switch"
              aria-checked={item.value}
              aria-label={item.label}
              className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${item.value ? 'bg-gold-500' : 'bg-ink-600'}`}
            >
              <span
                className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${item.value ? 'translate-x-[22px]' : 'translate-x-0.5'}`}
              />
            </button>
          </div>
        ))}

        <div className="flex items-center justify-between rounded-2xl border border-white/5 bg-ink-900/60 px-5 py-4">
          <div className="flex items-center gap-3">
            <ShieldCheck className="h-4 w-4 text-gold-500/70" />
            <div>
              <p className="text-sm font-semibold text-zinc-100">Demo mode</p>
              <p className="text-xs text-zinc-500">Payments are disabled in this demo</p>
            </div>
          </div>
          <span className="rounded-full bg-ink-600 px-3 py-1 text-xs font-semibold text-zinc-400">Info only</span>
        </div>
      </div>

      <button className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl border border-white/5 bg-ink-900/40 py-4 text-sm font-semibold text-zinc-500 transition hover:border-red-900/50 hover:text-red-400">
        <LogOut className="h-4 w-4" /> Sign out (demo)
      </button>
    </div>
  );
}
