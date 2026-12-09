import { useMemo, useState } from 'react';
import { ScrollText, Film, Users, Crown, Settings } from 'lucide-react';
import { useAdmin } from '@/admin/adminData';
import { SectionHeader, Badge } from '@/admin/ui';
import type { LogCategory } from '@/admin/adminData';

const catMeta: Record<LogCategory, { label: string; icon: typeof Film; tone: 'gold' | 'green' | 'red' | 'neutral' }> = {
  content: { label: 'Content', icon: Film, tone: 'gold' },
  users: { label: 'Users', icon: Users, tone: 'green' },
  subscription: { label: 'Subscription', icon: Crown, tone: 'gold' },
  system: { label: 'System', icon: Settings, tone: 'neutral' },
};

export function AdminLogs() {
  const { logs } = useAdmin();
  const [cat, setCat] = useState<LogCategory | 'all'>('all');

  const filtered = useMemo(() => (cat === 'all' ? logs : logs.filter((l) => l.category === cat)), [logs, cat]);

  return (
    <div>
      <SectionHeader title="Activity Logs" subtitle="Every admin action from this browser session" />

      <div className="no-scrollbar mb-5 flex gap-2 overflow-x-auto">
        {(['all', 'content', 'users', 'subscription', 'system'] as const).map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={'shrink-0 rounded-full px-4 py-2 text-xs font-semibold capitalize transition ' + (cat === c ? 'bg-gold-500 text-ink-950' : 'border border-white/10 bg-white/5 text-zinc-400 hover:border-gold-500/40')}
          >
            {c === 'all' ? 'All' : catMeta[c].label}
          </button>
        ))}
      </div>

      <div className="overflow-hidden rounded-2xl border border-white/5 bg-ink-900/60">
        {filtered.length === 0 && (
          <p className="py-12 text-center text-sm text-zinc-600"><ScrollText className="mx-auto mb-2 h-6 w-6" /> No entries in this category</p>
        )}
        {filtered.map((l, i) => {
          const meta = catMeta[l.category];
          return (
            <div key={l.id} className={'flex flex-col gap-1.5 px-5 py-4 sm:flex-row sm:items-center sm:justify-between ' + (i < filtered.length - 1 ? 'border-b border-white/5' : '')}>
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/5 text-gold-400">
                  <meta.icon className="h-3.5 w-3.5" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-zinc-100">{l.action}</p>
                  <p className="text-xs text-zinc-500">{l.detail}</p>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-2 pl-11 sm:pl-0">
                <Badge tone={meta.tone}>{meta.label}</Badge>
                <p className="text-[11px] text-zinc-600">{l.time}</p>
              </div>
            </div>
          );
        })}
      </div>
      <p className="mt-3 px-1 text-[11px] text-zinc-600">Logs persist in this browser only and are not sent anywhere.</p>
    </div>
  );
}
