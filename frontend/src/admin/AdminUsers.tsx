import { useMemo, useState } from 'react';
import { Search, Ban, CheckCircle, Crown, ShieldOff, ShieldCheck, Eye, Activity } from 'lucide-react';
import { useAdmin, formatDate, daysLeft } from '@/admin/adminData';
import { SectionHeader, Badge, Modal, inputClass } from '@/admin/ui';
import type { AdminUser } from '@/admin/adminData';

export function AdminUsers() {
  const { users, updateUser, addLog } = useAdmin();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<'all' | 'premium' | 'free' | 'blocked'>('all');
  const [confirmBlock, setConfirmBlock] = useState<AdminUser | null>(null);
  const [detail, setDetail] = useState<AdminUser | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = users;
    if (filter === 'premium') list = list.filter((u) => u.premium);
    if (filter === 'free') list = list.filter((u) => !u.premium);
    if (filter === 'blocked') list = list.filter((u) => u.blocked);
    if (q) {
      list = list.filter((u) => u.name.toLowerCase().includes(q) || u.telegramId.includes(q) || u.username.toLowerCase().includes(q));
    }
    return list;
  }, [users, query, filter]);

  const toggleBlock = (u: AdminUser) => {
    updateUser(u.id, { blocked: !u.blocked });
    addLog(u.blocked ? 'User unblocked' : 'User blocked', u.username + ' (' + u.telegramId + ')', 'users');
    setConfirmBlock(null);
  };

  return (
    <div>
      <SectionHeader title="Users" subtitle={users.length + ' registered users · demo data'} />

      <div className="mb-5 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1 sm:max-w-sm">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by name, Telegram ID, or username..." className={inputClass + ' pl-10'} />
        </div>
        <div className="no-scrollbar flex gap-2 overflow-x-auto">
          {(['all', 'premium', 'free', 'blocked'] as const).map((f) => (
            <button key={f} onClick={() => setFilter(f)} className={'shrink-0 rounded-full px-4 py-2 text-xs font-semibold capitalize transition ' + (filter === f ? 'bg-gold-500 text-ink-950' : 'border border-white/10 bg-white/5 text-zinc-400 hover:border-gold-500/40')}>
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-white/5 bg-ink-900/60">
        <table className="hidden w-full text-left lg:table">
          <thead>
            <tr className="border-b border-white/5 text-[11px] uppercase tracking-wider text-zinc-500">
              <th className="px-5 py-3 font-semibold">User</th>
              <th className="px-3 py-3 font-semibold">Telegram ID</th>
              <th className="px-3 py-3 font-semibold">Joined</th>
              <th className="px-3 py-3 font-semibold">Subscription</th>
              <th className="px-3 py-3 font-semibold">Last active</th>
              <th className="px-5 py-3 text-right font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((u) => (
              <tr key={u.id} className="border-b border-white/5 transition last:border-0 hover:bg-white/[0.03]">
                <td className="px-5 py-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-gold-500/30 to-gold-800/30 text-xs font-bold text-gold-300 ring-1 ring-gold-500/30">
                      {u.name.split(' ').map((n) => n[0]).join('')}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-zinc-100">{u.name}</p>
                      <p className="text-[11px] text-zinc-500">{u.username}</p>
                    </div>
                  </div>
                </td>
                <td className="px-3 py-3 font-mono text-xs text-gold-300">{u.telegramId}</td>
                <td className="px-3 py-3 text-xs text-zinc-400">{formatDate(u.joined)}</td>
                <td className="px-3 py-3">
                  <div className="flex flex-wrap gap-1.5">
                    {u.blocked ? (
                      <Badge tone="red"><ShieldOff className="h-3 w-3" /> Blocked</Badge>
                    ) : u.premium ? (
                      <>
                        <Badge tone="gold"><Crown className="h-3 w-3" /> {u.planMonths} mo</Badge>
                        <Badge tone={daysLeft(u.expiresAt) !== null && daysLeft(u.expiresAt)! < 14 ? 'red' : 'green'}>{formatDate(u.expiresAt)}</Badge>
                      </>
                    ) : (
                      <Badge tone="neutral">Free</Badge>
                    )}
                  </div>
                </td>
                <td className="px-3 py-3 text-xs text-zinc-400">{formatDate(u.lastActive)}</td>
                <td className="px-5 py-3">
                  <div className="flex justify-end gap-1.5">
                    <button onClick={() => setDetail(u)} aria-label={'View ' + u.name} className="flex h-8 w-8 items-center justify-center rounded-full bg-white/5 text-zinc-400 transition hover:bg-gold-500/20 hover:text-gold-300">
                      <Eye className="h-3.5 w-3.5" />
                    </button>
                    {u.blocked ? (
                      <button onClick={() => toggleBlock(u)} className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-300 transition hover:bg-emerald-500/20">
                        <CheckCircle className="h-3.5 w-3.5" /> Unblock
                      </button>
                    ) : (
                      <button onClick={() => setConfirmBlock(u)} className="inline-flex items-center gap-1.5 rounded-full border border-red-500/30 bg-red-500/10 px-3.5 py-1.5 text-xs font-semibold text-red-300 transition hover:bg-red-500/20">
                        <Ban className="h-3.5 w-3.5" /> Block
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Mobile cards */}
        <div className="space-y-3 p-4 lg:hidden">
          {filtered.map((u) => (
            <div key={u.id} className="rounded-xl border border-white/5 bg-ink-800/60 p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-gold-500/30 to-gold-800/30 text-xs font-bold text-gold-300 ring-1 ring-gold-500/30">
                    {u.name.split(' ').map((n) => n[0]).join('')}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-zinc-100">{u.name}</p>
                    <p className="text-[11px] text-zinc-500">{u.username} · joined {formatDate(u.joined)}</p>
                  </div>
                </div>
                {u.blocked ? <Badge tone="red"><ShieldOff className="h-3 w-3" /> Blocked</Badge> : u.premium ? <Badge tone="gold"><Crown className="h-3 w-3" /> Premium</Badge> : <Badge tone="neutral">Free</Badge>}
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-white/5 pt-3">
                <div>
                  <p className="text-[11px] text-zinc-500">Telegram ID</p>
                  <p className="font-mono text-xs text-gold-300">{u.telegramId}</p>
                </div>
                <div className="flex items-center gap-1.5">
                  <button onClick={() => setDetail(u)} aria-label={'View ' + u.name} className="flex h-8 w-8 items-center justify-center rounded-full bg-white/5 text-zinc-400 transition hover:bg-gold-500/20 hover:text-gold-300">
                    <Eye className="h-3.5 w-3.5" />
                  </button>
                  {u.blocked ? (
                    <button onClick={() => toggleBlock(u)} className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-300">
                      <ShieldCheck className="h-3.5 w-3.5" /> Unblock
                    </button>
                  ) : (
                    <button onClick={() => setConfirmBlock(u)} className="inline-flex items-center gap-1.5 rounded-full border border-red-500/30 bg-red-500/10 px-3.5 py-1.5 text-xs font-semibold text-red-300">
                      <Ban className="h-3.5 w-3.5" /> Block
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && <p className="py-12 text-center text-sm text-zinc-600">No users match the current filter</p>}
      </div>

      {/* Block confirmation */}
      {confirmBlock && (
        <Modal title={confirmBlock.blocked ? 'Unblock user' : 'Block user'} onClose={() => setConfirmBlock(null)}>
          <p className="text-sm leading-relaxed text-zinc-400">
            {confirmBlock.blocked ? 'Restore access for ' : 'Block '}
            <span className="font-semibold text-white">{confirmBlock.name}</span> ({confirmBlock.username}, Telegram ID {confirmBlock.telegramId})?
            {confirmBlock.blocked ? '' : ' They will no longer be able to sign in or watch anything.'}
          </p>
          <div className="mt-6 flex justify-end gap-3">
            <button onClick={() => setConfirmBlock(null)} className="rounded-full border border-white/10 px-5 py-2.5 text-sm font-semibold text-zinc-300 transition hover:bg-white/5">Cancel</button>
            <button onClick={() => toggleBlock(confirmBlock)} className={'rounded-full px-6 py-2.5 text-sm font-bold text-white transition ' + (confirmBlock.blocked ? 'bg-emerald-600 hover:bg-emerald-500' : 'bg-red-600 hover:bg-red-500')}>
              {confirmBlock.blocked ? 'Unblock' : 'Block'}
            </button>
          </div>
        </Modal>
      )}

      {/* Profile detail */}
      {detail && (
        <Modal title="User profile" onClose={() => setDetail(null)}>
          <div className="flex items-center gap-4">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-gold-500/30 to-gold-800/30 text-sm font-bold text-gold-300 ring-1 ring-gold-500/30">
              {detail.name.split(' ').map((n) => n[0]).join('')}
            </span>
            <div>
              <p className="font-display text-lg font-bold text-white">{detail.name}</p>
              <p className="text-xs text-zinc-500">{detail.username}</p>
            </div>
          </div>
          <div className="mt-5 space-y-2 text-sm">
            {[
              { label: 'Telegram ID', value: <span className="font-mono text-gold-300">{detail.telegramId}</span> },
              { label: 'Joined', value: <span className="font-semibold text-zinc-200">{formatDate(detail.joined)}</span> },
              {
                label: 'Status',
                value: detail.blocked ? <Badge tone="red"><ShieldOff className="h-3 w-3" /> Blocked</Badge> : detail.premium ? <Badge tone="gold"><Crown className="h-3 w-3" /> Premium</Badge> : <Badge tone="neutral">Free</Badge>,
              },
              ...(detail.premium
                ? [
                    { label: 'Subscription start', value: <span className="font-semibold text-zinc-200">{formatDate(detail.subscriptionStart)}</span> },
                    { label: 'Expires', value: <span className="font-semibold text-gold-300">{formatDate(detail.expiresAt)}</span> },
                  ]
                : []),
              { label: 'Last active', value: <span className="font-semibold text-zinc-200">{formatDate(detail.lastActive)}</span> },
              { label: 'Titles watched', value: <span className="font-semibold text-zinc-200">{detail.watched}</span> },
            ].map((row) => (
              <div key={row.label} className="flex items-center justify-between rounded-xl bg-white/[0.03] px-4 py-2.5">
                <span className="text-zinc-500">{row.label}</span>
                {row.value}
              </div>
            ))}
          </div>
          <div className="mt-4 rounded-xl bg-gold-500/5 px-4 py-3 ring-1 ring-gold-500/20">
            <p className="flex items-center gap-2 text-xs font-semibold text-gold-300"><Activity className="h-3.5 w-3.5" /> Recent activity (demo)</p>
            <p className="mt-1.5 text-xs leading-relaxed text-zinc-500">
              Watched {detail.watched} titles · last opened the app {formatDate(detail.lastActive)}. Full per-session tracking arrives with the backend.
            </p>
          </div>
        </Modal>
      )}
    </div>
  );
}
