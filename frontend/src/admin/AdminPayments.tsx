import { useMemo, useState } from 'react';
import { CreditCard, Search, CheckCircle, Clock } from 'lucide-react';
import { useAdmin, formatDate, formatUZS, planPrice } from '@/admin/adminData';
import { SectionHeader, Badge, Modal, inputClass } from '@/admin/ui';
import type { Payment } from '@/admin/adminData';

export function AdminPayments() {
  const { payments, users, addLog, addPayment, updateUser } = useAdmin();
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'Confirmed' | 'Pending'>('all');
  const [confirm, setConfirm] = useState<Payment | null>(null);

  const filtered = useMemo(() => {
    let list = payments;
    const q = query.trim().toLowerCase();
    if (q) list = list.filter((p) => p.userName.toLowerCase().includes(q) || p.telegramId.includes(q));
    if (statusFilter !== 'all') list = list.filter((p) => p.status === statusFilter);
    return list;
  }, [payments, query, statusFilter]);

  const totalConfirmed = payments.filter((p) => p.status === 'Confirmed').reduce((s, p) => s + p.amount, 0);
  const pending = payments.filter((p) => p.status === 'Pending');

  const confirmPayment = (p: Payment) => {
    const target = users.find((u) => u.telegramId === p.telegramId);
    if (target) {
      const base = target.premium && target.expiresAt && target.expiresAt > new Date().toISOString().slice(0, 10) ? target.expiresAt : p.date;
      const d = new Date(base);
      d.setMonth(d.getMonth() + p.planMonths);
      updateUser(target.id, { premium: true, planMonths: p.planMonths, expiresAt: d.toISOString().slice(0, 10) });
    }
    addLog('Payment confirmed', formatUZS(p.amount) + ' from ' + p.userName + ' (' + p.telegramId + ') — Premium activated', 'subscription');
    setConfirm(null);
  };

  return (
    <div>
      <SectionHeader title="Payments" subtitle="Demo history — no real transactions exist" />

      <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border border-white/5 bg-ink-900/60 p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">Confirmed total</p>
          <p className="mt-1 font-display text-xl font-bold text-gold-300 sm:text-2xl">{formatUZS(totalConfirmed)}</p>
          <p className="mt-0.5 text-[11px] text-zinc-600">demo only — not real revenue</p>
        </div>
        <div className="rounded-2xl border border-white/5 bg-ink-900/60 p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">Pending</p>
          <p className="mt-1 font-display text-xl font-bold text-zinc-100 sm:text-2xl">{pending.length}</p>
          <p className="mt-0.5 text-[11px] text-zinc-600">awaiting manual confirmation</p>
        </div>
        <div className="col-span-2 rounded-2xl border border-gold-500/20 bg-gold-500/[0.04] p-4 sm:col-span-1">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-gold-400">Reminder</p>
          <p className="mt-1 text-xs leading-relaxed text-zinc-400">Payments are recorded manually by the admin. No gateway is connected and nothing is charged automatically.</p>
        </div>
      </div>

      <div className="mb-5 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1 sm:max-w-sm">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by user or Telegram ID..." className={inputClass + ' pl-10'} />
        </div>
        <div className="flex gap-1 rounded-xl border border-white/10 bg-ink-800/80 p-1">
          {(['all', 'Confirmed', 'Pending'] as const).map((s) => (
            <button key={s} onClick={() => setStatusFilter(s)} className={'rounded-lg px-3 py-1.5 text-xs font-semibold transition ' + (statusFilter === s ? 'bg-gold-500 text-ink-950' : 'text-zinc-400 hover:text-zinc-200')}>
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-white/5 bg-ink-900/60">
        {filtered.length === 0 && <p className="py-12 text-center text-sm text-zinc-600"><CreditCard className="mx-auto mb-2 h-6 w-6" /> No payment records found</p>}
        {filtered.map((p, i) => (
          <div key={p.id} className={'flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-center sm:justify-between ' + (i < filtered.length - 1 ? 'border-b border-white/5' : '')}>
            <div className="flex items-center gap-3">
              <span className={'flex h-10 w-10 shrink-0 items-center justify-center rounded-full ' + (p.status === 'Confirmed' ? 'bg-emerald-500/10 text-emerald-300' : 'bg-amber-500/10 text-amber-300')}>
                {p.status === 'Confirmed' ? <CheckCircle className="h-4 w-4" /> : <Clock className="h-4 w-4" />}
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-zinc-100">{p.userName}</p>
                <p className="font-mono text-[11px] text-gold-300/90">{p.telegramId} · {formatDate(p.date)} · {p.method}</p>
              </div>
            </div>
            <div className="flex items-center justify-between gap-3 sm:justify-end">
              <div className="text-left sm:text-right">
                <p className="text-sm font-bold text-gold-300">{formatUZS(p.amount)}</p>
                <p className="text-[11px] text-zinc-500">{p.planMonths} month plan</p>
              </div>
              {p.status === 'Pending' ? (
                <button onClick={() => setConfirm(p)} className="rounded-full bg-gradient-to-r from-gold-400 to-gold-600 px-4 py-1.5 text-xs font-bold text-ink-950 transition hover:brightness-110">
                  Confirm
                </button>
              ) : (
                <Badge tone="green">Confirmed</Badge>
              )}
            </div>
          </div>
        ))}
      </div>

      {confirm && (
        <Modal title="Confirm payment" onClose={() => setConfirm(null)}>
          <p className="text-sm leading-relaxed text-zinc-400">
            Confirm <span className="font-semibold text-gold-300">{formatUZS(confirm.amount)}</span> from <span className="font-semibold text-white">{confirm.userName}</span> ({confirm.telegramId})?
            Their Premium will be activated for {confirm.planMonths} month{confirm.planMonths > 1 ? 's' : ''} from {formatDate(confirm.date)}.
          </p>
          <p className="mt-3 rounded-xl bg-gold-500/5 px-4 py-2.5 text-[11px] text-zinc-500 ring-1 ring-gold-500/20">
            Demo action — this simulates the manual admin workflow only.
          </p>
          <div className="mt-5 flex justify-end gap-3">
            <button onClick={() => setConfirm(null)} className="rounded-full border border-white/10 px-5 py-2.5 text-sm font-semibold text-zinc-300 transition hover:bg-white/5">Cancel</button>
            <button onClick={() => confirmPayment(confirm)} className="rounded-full bg-gradient-to-r from-gold-400 to-gold-600 px-6 py-2.5 text-sm font-bold text-ink-950 transition hover:brightness-110">Confirm</button>
          </div>
        </Modal>
      )}
    </div>
  );
}
