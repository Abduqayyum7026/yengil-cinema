import { useState } from 'react';
import { Check, Crown, Sparkles, Monitor, Download, Zap, ShieldCheck, Info, Star, Send, MessageCircle, Clock, UserCheck } from 'lucide-react';
import { plans } from '@/data/movies';

const perks = [
  { icon: Monitor, label: '4K Ultra HD', desc: 'Every title in the highest quality available' },
  { icon: Zap, label: 'Zero ads', desc: 'Nothing between you and the movie' },
  { icon: Sparkles, label: 'Early premieres', desc: 'See new releases before anyone else' },
  { icon: Download, label: 'Offline downloads', desc: 'Take the cinema with you anywhere' },
];

export function PremiumPage() {
  const [selected, setSelected] = useState('m3');
  const [justPicked, setJustPicked] = useState(false);

  return (
    <div className="pb-24">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(212,175,55,0.15),transparent)]" />
        <div className="relative mx-auto max-w-3xl px-4 pt-14 pb-10 text-center sm:px-6">
          <span className="inline-flex items-center gap-2 rounded-full bg-gold-500/15 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-gold-300 ring-1 ring-gold-500/30">
            <Crown className="h-4 w-4" /> YENGIL Premium
          </span>
          <h1 className="mt-5 font-display text-4xl font-bold leading-tight text-white sm:text-5xl">
            Cinema, <span className="text-gold-gradient animate-shimmer">without limits</span>
          </h1>
          <p className="mx-auto mt-4 max-w-lg leading-relaxed text-zinc-400">
            Unlock the entire catalog in 4K, skip every ad, and get premieres first. Cancel anytime — your movies stay yours.
          </p>
        </div>
      </div>

      <div className="mx-auto grid max-w-5xl grid-cols-2 gap-3 px-4 sm:grid-cols-4 sm:px-6">
        {perks.map((p) => (
          <div key={p.label} className="rounded-2xl border border-white/5 bg-ink-900/60 p-4 text-center transition hover:border-gold-500/30">
            <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-gold-500/10 text-gold-400">
              <p.icon className="h-5 w-5" />
            </div>
            <p className="mt-2 text-sm font-semibold text-zinc-100">{p.label}</p>
            <p className="mt-0.5 hidden text-xs text-zinc-500 sm:block">{p.desc}</p>
          </div>
        ))}
      </div>

      <div className="mx-auto mt-12 max-w-5xl px-4 sm:px-6">
        <h2 className="text-center font-display text-2xl font-semibold text-zinc-100">Choose your plan</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {plans.map((plan) => {
            const isSelected = selected === plan.id;
            const perMonth = Math.round(plan.price / plan.months);
            return (
              <button
                key={plan.id}
                onClick={() => {
                  setSelected(plan.id);
                  setJustPicked(true);
                }}
                aria-pressed={isSelected}
                className={`relative flex flex-col rounded-3xl border p-6 text-left transition-all duration-300 ${
                  isSelected
                    ? 'border-gold-500 bg-gradient-to-b from-gold-500/10 to-transparent gold-ring'
                    : 'border-white/10 bg-ink-900/60 hover:border-gold-500/40'
                }`}
              >
                {plan.badge && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-gradient-to-r from-gold-400 to-gold-600 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-ink-950 shadow-lg">
                    {plan.badge}
                  </span>
                )}
                <p className="text-sm font-semibold uppercase tracking-wider text-zinc-400">{plan.label}</p>
                <p className="mt-3 font-display text-3xl font-bold text-white">
                  {plan.price.toLocaleString('ru-RU')}
                  <span className="ml-1.5 text-sm font-semibold text-gold-400">UZS</span>
                </p>
                {plan.months > 1 && (
                  <p className="mt-1 text-xs text-zinc-500">{perMonth.toLocaleString('ru-RU')} UZS / month</p>
                )}
                <ul className="mt-5 flex-1 space-y-2.5">
                  {plan.perks.map((perk) => (
                    <li key={perk} className="flex items-start gap-2 text-sm text-zinc-300">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                      {perk}
                    </li>
                  ))}
                </ul>
                <span
                  className={`mt-6 block rounded-full py-2.5 text-center text-sm font-bold transition ${
                    isSelected ? 'bg-gradient-to-r from-gold-400 to-gold-600 text-ink-950' : 'border border-white/15 text-zinc-300'
                  }`}
                >
                  {isSelected ? 'Selected' : 'Select plan'}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mx-auto mt-10 max-w-md text-center">
          {justPicked ? (
            <div className="rounded-2xl border border-gold-500/25 bg-gold-500/5 px-6 py-5">
              <Star className="mx-auto h-6 w-6 fill-gold-400 text-gold-400" />
              <p className="mt-2 text-sm font-semibold text-gold-200">
                Great choice — the {plans.find((p) => p.id === selected)?.label} plan is selected.
              </p>
              <p className="mt-1 text-xs leading-relaxed text-zinc-500">
                To activate it, reach out below — an admin reviews every request and grants Premium manually.
              </p>
            </div>
          ) : (
            <p className="inline-flex items-center gap-2 text-xs text-zinc-600">
              <Info className="h-3.5 w-3.5" /> No automatic payments — Premium is granted manually by the admin.
            </p>
          )}
        </div>
      </div>
      {/* Contact / activation */}
      <div className="mx-auto mt-16 max-w-5xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl border border-gold-500/20 bg-ink-900/60 p-8 sm:p-10">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_60%_at_50%_0%,rgba(212,175,55,0.1),transparent)]" />
          <div className="relative text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-gold-500/15 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-gold-300 ring-1 ring-gold-500/30">
              <UserCheck className="h-4 w-4" /> How to get Premium
            </span>
            <h2 className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl">
              Activated personally by our admin
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-zinc-400">
              There is no automatic checkout. Pick a plan above, contact us, and the admin activates Premium on your account after confirmation.
            </p>
          </div>

          <div className="relative mt-8 grid gap-3 sm:grid-cols-2">
            <a
              href="https://t.me/Abduqayyum7026"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-2xl border border-gold-500/30 bg-gradient-to-r from-gold-500/10 to-transparent p-5 transition hover:border-gold-500/60 hover:from-gold-500/20 active:scale-[0.98]"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-gold-300 to-gold-600 text-ink-950 shadow-[0_0_20px_-4px_rgba(212,175,55,0.6)] transition group-hover:scale-105">
                <Send className="h-5 w-5" />
              </span>
              <span className="text-left">
                <span className="block text-sm font-bold text-white">Contact Admin</span>
                <span className="mt-0.5 block text-xs text-zinc-400">Telegram — fastest response</span>
                <span className="mt-1 block text-xs font-semibold text-gold-300">@Abduqayyum7026</span>
              </span>
            </a>

            <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-ink-800/60 p-5 opacity-80">
              <span className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-ink-600 text-zinc-400">
                <MessageCircle className="h-5 w-5" />
                <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-ink-950 ring-1 ring-gold-500/40">
                  <Clock className="h-2.5 w-2.5 text-gold-400" />
                </span>
              </span>
              <span className="text-left">
                <span className="flex items-center gap-2 text-sm font-bold text-zinc-300">
                  Telegram Bot
                  <span className="rounded-full bg-gold-500/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-gold-300 ring-1 ring-gold-500/30">
                    Coming Soon
                  </span>
                </span>
                <span className="mt-0.5 block text-xs text-zinc-500">Automatic requests via bot — not connected yet</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
