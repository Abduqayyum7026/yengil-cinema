import { LayoutDashboard, Film, Tv, Users, Crown, CreditCard, Megaphone, ScrollText, Settings, ShieldCheck, ArrowLeft, Clapperboard, ListVideo, Tags } from 'lucide-react';
import type { ReactNode } from 'react';
import { navigate, useRoute } from '@/hooks/useRoute';

const navItems = [
  { to: '/admin', label: 'Overview', icon: LayoutDashboard },
  { to: '/admin/movies', label: 'Movies', icon: Film },
  { to: '/admin/series', label: 'Series', icon: Tv },
  { to: '/admin/episodes', label: 'Episodes', icon: ListVideo },
  { to: '/admin/genres', label: 'Categories', icon: Tags },
  { to: '/admin/users', label: 'Users', icon: Users },
  { to: '/admin/premium', label: 'Premium Subs', icon: Crown },
  { to: '/admin/payments', label: 'Payments', icon: CreditCard },
  { to: '/admin/announcements', label: 'Announcements', icon: Megaphone },
  { to: '/admin/logs', label: 'Activity Logs', icon: ScrollText },
  { to: '/admin/settings', label: 'Settings', icon: Settings },
];

function isActive(route: string, to: string): boolean {
  return to === '/admin' ? route === '/admin' : route.startsWith(to);
}

export function AdminLayout({ children }: { children: ReactNode }) {
  const route = useRoute();
  return (
    <div className="min-h-screen bg-ink-950">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-60 flex-col border-r border-white/5 bg-ink-900/60 backdrop-blur-xl lg:flex">
        <div className="flex items-center gap-2.5 px-5 py-5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-gold-300 to-gold-600 text-ink-950">
            <Clapperboard className="h-5 w-5" strokeWidth={2.2} />
          </span>
          <div>
            <p className="font-display text-sm font-bold tracking-wide text-white">YENGIL ADMIN</p>
            <p className="text-[10px] uppercase tracking-widest text-gold-500/80">Control panel</p>
          </div>
        </div>
        <nav className="mt-2 flex-1 space-y-0.5 overflow-y-auto px-3">
          {navItems.map((item) => (
            <button
              key={item.to}
              onClick={() => navigate(item.to)}
              className={
                'flex w-full items-center gap-3 rounded-xl px-4 py-2 text-sm font-medium transition ' +
                (isActive(route, item.to)
                  ? 'bg-gold-500/10 text-gold-300 ring-1 ring-gold-500/25'
                  : 'text-zinc-400 hover:bg-white/5 hover:text-zinc-100')
              }
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </button>
          ))}
        </nav>
        <div className="space-y-2 border-t border-white/5 p-4">
          <p className="flex items-center gap-1.5 px-1 text-[11px] text-zinc-600">
            <ShieldCheck className="h-3.5 w-3.5" /> Demo panel — not real security
          </p>
          <button
            onClick={() => navigate('/')}
            className="flex w-full items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium text-zinc-400 transition hover:bg-white/5 hover:text-zinc-100"
          >
            <ArrowLeft className="h-4 w-4" /> Back to site
          </button>
        </div>
      </aside>

      {/* Mobile header + tabs */}
      <div className="sticky top-0 z-40 border-b border-white/5 bg-ink-950/90 backdrop-blur-xl lg:hidden">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-gold-300 to-gold-600 text-ink-950">
              <Clapperboard className="h-4 w-4" strokeWidth={2.2} />
            </span>
            <p className="font-display text-sm font-bold tracking-wide text-white">YENGIL ADMIN</p>
          </div>
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1.5 text-xs font-medium text-zinc-300 transition hover:border-gold-500/40 hover:text-gold-300"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Site
          </button>
        </div>
        <div className="no-scrollbar flex gap-1 overflow-x-auto px-3 pb-2">
          {navItems.map((item) => (
            <button
              key={item.to}
              onClick={() => navigate(item.to)}
              className={
                'flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ' +
                (isActive(route, item.to)
                  ? 'bg-gold-500 text-ink-950'
                  : 'border border-white/10 bg-white/5 text-zinc-400')
              }
            >
              <item.icon className="h-3.5 w-3.5" />
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <main className="px-4 py-6 sm:px-6 lg:ml-60 lg:px-8">{children}</main>
    </div>
  );
}
