import type { ReactNode } from 'react';
import { Star, Clock } from 'lucide-react';

export function Pill({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-zinc-300">
      {children}
    </span>
  );
}

export function RatingBadge({ rating }: { rating: number }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-gold-500/10 px-2.5 py-1 text-sm font-semibold text-gold-300 ring-1 ring-gold-500/30">
      <Star className="h-3.5 w-3.5 fill-gold-400 text-gold-400" />
      {rating.toFixed(1)}
    </span>
  );
}

export function Duration({ minutes }: { minutes: number }) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return (
    <span className="inline-flex items-center gap-1.5 text-sm text-zinc-400">
      <Clock className="h-3.5 w-3.5" />
      {h > 0 ? `${h}h ${m}m` : `${m}m`}
    </span>
  );
}

export function SectionTitle({ children, action }: { children: ReactNode; action?: ReactNode }) {
  return (
    <div className="mb-4 flex items-center justify-between px-1">
      <h2 className="font-display text-xl font-semibold tracking-wide text-zinc-100 sm:text-2xl">{children}</h2>
      {action}
    </div>
  );
}

export function EmptyState({ icon, title, subtitle }: { icon: ReactNode; title: string; subtitle: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-24 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-ink-800 text-gold-500/70 ring-1 ring-gold-500/20">
        {icon}
      </div>
      <p className="font-display text-lg font-semibold text-zinc-200">{title}</p>
      <p className="max-w-xs text-sm text-zinc-500">{subtitle}</p>
    </div>
  );
}
