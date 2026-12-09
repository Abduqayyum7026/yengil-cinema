import { useMemo, useState } from 'react';
import { Crown, Search, Award, CalendarClock, Undo2, ChevronRight, Info } from 'lucide-react';
import { useAdmin, formatDate, daysLeft, addMonths, todayIso, planPrice, formatUZS } from '@/admin/adminData';
import { SectionHeader, Badge, Modal, Field, inputClass } from '@/admin/ui';
import type { AdminUser } from '@/admin/adminData';

export function AdminPremium() {
  const { users, updateUser, addLog, addPayment } = useAdmin();
  const [query, setQuery] = useState('');
  const [months, setMonths] = useState<1 | 3 | 12>(1);
  const [customDate, setCustomDate] = useState('');
  const [useCustom, setUseCustom] = useState(false);
  const [recordPayment, setRecordPayment] = useState(true);
  const [target, setTarget] = useState<AdminUser | null>(null);
  const [mode, setMode] = useState<'grant' | 'revoke' | 'extend'>('grant');
  const [toast, setToast] = useState<string | null>(null);
  const [toastError, setToastError] = useState(false);

  const showToast = (msg: string, isError = false) => {
    setToast(msg);
    setToastError(isError);
    window.setTimeout(() => setToast(null), 3200);
  };

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return users.slice(0, 8);
    return users.filter((u) => u.telegramId.includes(q) || u.name.toLowerCase().includes(q) || u.username.toLowerCase().includes(q));
  }, [users, query]);

  const openGrant = (u: AdminUser) => { setTarget(u); setMode('grant'); setMonths(1); setUseCustom(false); setCustomDate(''); };
  const openExtend = (u: AdminUser) => { setTarget(u); setMode('extend'); setMonths(1); setUseCustom(false); setCustomDate(''); };

  const submitGrant = () => {
    if (!target) return;
    const base = target.premium && target.expiresAt && target.expiresAt > todayIso() ? target.expiresAt : todayIso();
    const newExpiry = useCustom && customDate ? customDate : addMonths(base, months);
    updateUser(target.id, { premium: true, planMonths: months, subscriptionStart: target.premium ? target.subscriptionStart : todayIso(), expiresAt: newExpiry });
    if (recordPayment) {
      addPayment({ id: Date.now(), userName: target.name, telegramId: target.telegramId, planMonths: months, amount: planPrice(months), date: todayIso(), status: 'Confirmed', method: 'Manual — admin granted' });
    }
    addLog('Premium granted', months + ' months to ' + target.username + ' (' + target.telegramId + '), expires ' + newExpiry + (recordPayment ? ' · payment recorded' : ''), 'subscription');
    showToast('Premium granted to ' + target.name + ' until ' + formatDate(newExpiry));
    setTarget(null);
  };

  const submitExtend = () => {
    if (!target) return;
    if (useCustom && customDate && target.expiresAt && customDate <= target.expiresAt) {
      showToast('Custom date must be after the current expiry (' + formatDate(target.expiresAt) + ')', true);
      return;
    }
    const base = target.expiresAt && target.expiresAt > todayIso() ? target.expiresAt : todayIso();
    const newExpiry = useCustom && customDate ? customDate : addMonths(base, months);
    updateUser(target.id, { premium: true, planMonths: months, expiresAt: newExpiry });
    addLog('Premium extended', target.username + ' (' + target.telegramId + ') extended to ' + newExpiry, 'subscription');
    showToast(target.name + "'s Premium now expires " + formatDate(newExpiry));
    setTarget(null);
  };

  const submitRevoke = () => {
    if (!target) return;
    updateUser(target.id, { premium: false, planMonths: undefined, subscriptionStart: undefined, expiresAt: undefined });
    addLog('Premium revoked', 'Premium removed from ' + target.username + ' (' + target.telegramId + ')', 'subscription');
    showToast('Premium revoked from ' + target.name);
    setTarget(null);
  };

  const premiumUsers = users.filter((u) => u.premium);
  const planCards = [
    { months: 1 as const, label: '1 Month' },
    { months: 3 as const, label: '3 Months' },
    { months: 12 as const, label: '12 Months' },
  ];

  return (
    <div>
      <SectionHeader title="Premium Subscriptions" subtitle={premiumUsers.length + ' active subscribers · all actions are manual, demo only'} />

      {toast && (
        <div className={'fixed bottom-6 left-1/2 z-50 w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 rounded-2xl px-5 py-3.5 text-center text-sm font-semibold shadow-2xl backdrop-blur animate-fade-up ' + (toastError ? 'border border-red-500/40 bg-red-950/90 text-red-200' : 'border border-gold-500/40 bg-ink-800/95 text-gold-200')}>
          {toast}
        </div>
      )}

      {/* Plan price reference */}
      <div className="mb-6 grid grid-cols-3 gap-3">
        {planCards.map((p) => (
          <div key={p.months} className="rounded-2xl border border-gold-500/20 bg-gold-500/[0.04] p-4 text-center">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">{p.label}</p>
            <p className="mt-1 font-display text-lg font-bold text-gold-300 sm:text-xl">{formatUZS(planPrice(p.months))}</p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-white/5 bg-ink-900/60 p-5">
        <h2 className="mb-4 flex items-center gap-2 font-display text-lg font-semibold text-zinc-100">
          <Search className="h-5 w-5 text-gold-400" /> Find a user
        </h2>
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by Telegram ID, name, or username..." className={inputClass + ' pl-10'} />
        </div>

        <div className="mt-4 space-y-2">
          {results.map((u) => {
            const left = daysLeft(u.expiresAt);
            return (
              <div key={u.id} className="flex flex-col gap-3 rounded-xl border border-white/5 bg-ink-800/60 p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-gold-500/30 to-gold-800/30 text-xs font-bold text-gold-300 ring-1 ring-gold-500/30">
                    {u.name.split(' ').map((n) => n[0]).join('')}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-zinc-100">{u.name}</p>
                    <p className="font-mono text-[11px] text-gold-300/90">{u.telegramId} · {u.username}</p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {u.blocked && <Badge tone="red">Blocked</Badge>}
                  {u.premium ? (
                    <>
                      <Badge tone="gold"><Crown className="h-3 w-3" /> {u.planMonths} mo</Badge>
                      <Badge tone={left !== null && left < 14 ? 'red' : 'green'}><CalendarClock className="h-3 w-3" /> {formatDate(u.expiresAt)}</Badge>
                    </>
                  ) : (
                    <Badge tone="neutral">Free plan</Badge>
                  )}
                  <div className="flex gap-1.5">
                    {u.premium ? (
                      <>
                        <button onClick={() => openExtend(u)} className="inline-flex items-center gap-1 rounded-full border border-gold-500/40 bg-gold-500/10 px-3 py-1.5 text-xs font-semibold text-gold-300 transition hover:bg-gold-500/20">
                          <ChevronRight className="h-3.5 w-3.5" /> Extend
                        </button>
                        <button onClick={() => { setTarget(u); setMode('revoke'); }} className="inline-flex items-center gap-1 rounded-full border border-red-500/30 bg-red-500/10 px-3 py-1.5 text-xs font-semibold text-red-300 transition hover:bg-red-500/20">
                          <Undo2 className="h-3.5 w-3.5" /> Revoke
                        </button>
                      </>
                    ) : (
                      <button onClick={() => openGrant(u)} disabled={u.blocked} className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-gold-400 to-gold-600 px-4 py-1.5 text-xs font-bold text-ink-950 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40">
                        <Award className="h-3.5 w-3.5" /> Grant Premium
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
          {results.length === 0 && <p className="py-8 text-center text-sm text-zinc-600">No user found for "{query}"</p>}
        </div>
      </div>

      {/* Grant / extend modal */}
      {target && (mode === 'grant' || mode === 'extend') && (
        <Modal title={(mode === 'grant' ? 'Grant Premium — ' : 'Extend Premium — ') + target.name} onClose={() => setTarget(null)}>
          <div className="space-y-4">
            <div className="rounded-xl bg-white/[0.03] px-4 py-3 text-xs text-zinc-400">
              <p><span className="text-zinc-500">Telegram ID:</span> <span className="font-mono text-gold-300">{target.telegramId}</span></p>
              {target.premium && target.expiresAt && (
                <p className="mt-1"><span className="text-zinc-500">Current expiry:</span> <span className="font-semibold text-zinc-200">{formatDate(target.expiresAt)}</span></p>
              )}
            </div>

            <Field label="Plan length">
              <div className="grid grid-cols-3 gap-2">
                {planCards.map((p) => (
                  <button
                    key={p.months}
                    type="button"
                    onClick={() => { setMonths(p.months); setUseCustom(false); }}
                    className={'rounded-xl px-2 py-2.5 text-center transition ' + (months === p.months && !useCustom ? 'bg-gradient-to-r from-gold-400 to-gold-600 text-ink-950' : 'border border-white/10 bg-ink-800 text-zinc-300 hover:border-gold-500/40')}
                  >
                    <span className="block text-sm font-bold">{p.months} mo</span>
                    <span className={'block text-[10px] ' + (months === p.months && !useCustom ? 'text-ink-900' : 'text-zinc-500')}>{formatUZS(planPrice(p.months))}</span>
                  </button>
                ))}
              </div>
            </Field>

            <label className="flex cursor-pointer items-center gap-2.5">
              <input type="checkbox" checked={useCustom} onChange={(e) => setUseCustom(e.target.checked)} className="h-4 w-4 accent-gold-500" />
              <span className="text-sm text-zinc-300">Set a manual expiration date instead</span>
            </label>

            {useCustom && (
              <Field label="Custom expiration date">
                <input type="date" min={todayIso()} className={inputClass} value={customDate} onChange={(e) => setCustomDate(e.target.value)} />
              </Field>
            )}

            {mode === 'grant' && (
              <label className="flex cursor-pointer items-center gap-2.5">
                <input type="checkbox" checked={recordPayment} onChange={(e) => setRecordPayment(e.target.checked)} className="h-4 w-4 accent-gold-500" />
                <span className="text-sm text-zinc-300">Record a {formatUZS(planPrice(months))} entry in payment history (demo)</span>
              </label>
            )}

            <div className="rounded-xl border border-gold-500/25 bg-gold-500/5 px-4 py-3 text-xs leading-relaxed text-zinc-400">
              New expiration: <span className="font-semibold text-gold-200">{useCustom && customDate ? formatDate(customDate) : formatDate(addMonths(target.premium && target.expiresAt && target.expiresAt > todayIso() ? target.expiresAt : todayIso(), months))}</span>
              {mode === 'grant' ? ' — granted manually by admin, no payment is processed.' : ' — time is added on top of the current period.'}
            </div>

            <p className="flex items-center gap-1.5 text-[11px] text-zinc-600"><Info className="h-3 w-3" /> Demo action — nothing is charged and no Telegram message is sent.</p>

            <div className="flex justify-end gap-3 pt-1">
              <button onClick={() => setTarget(null)} className="rounded-full border border-white/10 px-5 py-2.5 text-sm font-semibold text-zinc-300 transition hover:bg-white/5">Cancel</button>
              <button onClick={mode === 'grant' ? submitGrant : submitExtend} disabled={useCustom && !customDate} className="rounded-full bg-gradient-to-r from-gold-400 to-gold-600 px-6 py-2.5 text-sm font-bold text-ink-950 transition hover:brightness-110 disabled:opacity-40">
                {mode === 'grant' ? 'Grant Premium' : 'Extend'}
              </button>
            </div>
          </div>
        </Modal>
      )}

      {/* Revoke modal */}
      {target && mode === 'revoke' && (
        <Modal title="Revoke Premium" onClose={() => setTarget(null)}>
          <p className="text-sm leading-relaxed text-zinc-400">
            Revoke Premium from <span className="font-semibold text-white">{target.name}</span> ({target.telegramId})? Their access ends immediately and their expiration date is cleared.
          </p>
          <div className="mt-6 flex justify-end gap-3">
            <button onClick={() => setTarget(null)} className="rounded-full border border-white/10 px-5 py-2.5 text-sm font-semibold text-zinc-300 transition hover:bg-white/5">Cancel</button>
            <button onClick={submitRevoke} className="rounded-full bg-red-600 px-6 py-2.5 text-sm font-bold text-white transition hover:bg-red-500">Revoke</button>
          </div>
        </Modal>
      )}
    </div>
  );
}
