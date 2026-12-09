import { Users, Crown, Film, Tv, UserX, BadgeCheck, TrendingUp, Activity, Megaphone, Info, BarChart3, Eye, Tags } from 'lucide-react';
import { useAdmin } from '@/admin/adminData';
import { SectionHeader, Badge } from '@/admin/ui';
import { poster } from '@/data/movies';

// Demo figures as requested (not derived from the 10 sample users)
const demoStats = [
  { label: 'Total users', value: 1250, icon: Users, sub: 'registered accounts' },
  { label: 'Free users', value: 980, icon: UserX, sub: '78% of base' },
  { label: 'Premium users', value: 270, icon: Crown, sub: '22% of base' },
  { label: 'Total movies', value: 350, icon: Film, sub: 'in the catalog' },
  { label: 'Total series', value: 85, icon: Tv, sub: 'across 140 seasons' },
  { label: 'Active subscriptions', value: 220, icon: BadgeCheck, sub: 'unexpired premium' },
];

const userGrowth = [
  { m: 'Jun', v: 640 }, { m: 'Jul', v: 720 }, { m: 'Aug', v: 810 },
  { m: 'Sep', v: 950 }, { m: 'Oct', v: 1080 }, { m: 'Nov', v: 1170 }, { m: 'Dec', v: 1250 },
];

const subGrowth = [
  { m: 'Jun', v: 120 }, { m: 'Jul', v: 145 }, { m: 'Aug', v: 160 },
  { m: 'Sep', v: 185 }, { m: 'Oct', v: 198 }, { m: 'Nov', v: 212 }, { m: 'Dec', v: 220 },
];

function LineChart({ title, data, tone }: { title: string; data: { m: string; v: number }[]; tone: 'gold' | 'emerald' }) {
  const max = Math.max(...data.map((d) => d.v));
  const min = Math.min(...data.map((d) => d.v));
  const range = max - min || 1;
  const h = 120;
  const pts = data.map((d, i) => ({
    x: (i / (data.length - 1)) * 100,
    y: h - ((d.v - min) / range) * (h - 24) - 12,
  }));
  const path = pts.map((p, i) => (i === 0 ? 'M' : 'L') + p.x.toFixed(1) + ' ' + p.y.toFixed(1)).join(' ');
  const stroke = tone === 'gold' ? '#d4af37' : '#34d399';
  const fill = tone === 'gold' ? 'rgba(212,175,55,0.12)' : 'rgba(52,211,153,0.12)';
  return (
    <div className="rounded-2xl border border-white/5 bg-ink-900/60 p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-zinc-200">{title}</h3>
        <Badge tone="neutral">DEMO</Badge>
      </div>
      <svg viewBox={'0 0 100 ' + h} preserveAspectRatio="none" className="h-28 w-full">
        <path d={path + ' L 100 ' + h + ' L 0 ' + h + ' Z'} fill={fill} />
        <path d={path} fill="none" stroke={stroke} strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="mt-1 flex justify-between text-[10px] text-zinc-600">
        {data.map((d) => <span key={d.m}>{d.m}</span>)}
      </div>
      <p className="mt-2 text-xs font-semibold" style={{ color: stroke }}>{data[data.length - 1].v.toLocaleString()} total</p>
    </div>
  );
}

export function AdminDashboard() {
  const { movies, series, genres, users, logs, announcements, payments } = useAdmin();

  const genreCounts = genres
    .map((g) => ({ g, n: movies.filter((m) => m.genres.includes(g)).length + series.filter((s) => s.genres.includes(g)).length }))
    .filter((x) => x.n > 0)
    .sort((a, b) => b.n - a.n)
    .slice(0, 6);
  const maxGenre = Math.max(1, ...genreCounts.map((x) => x.n));

  return (
    <div>
      <SectionHeader title="Overview" subtitle="All figures below are sample data for demonstration" />

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
        {demoStats.map((s) => (
          <div key={s.label} className="rounded-2xl border border-white/5 bg-ink-900/60 p-4 sm:p-5">
            <div className="flex items-center justify-between">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gold-500/10 text-gold-400">
                <s.icon className="h-4 w-4" />
              </div>
              <span className="rounded-full bg-gold-500/10 px-1.5 py-0.5 text-[9px] font-bold tracking-wider text-gold-400">DEMO</span>
            </div>
            <p className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">{s.value.toLocaleString('ru-RU')}</p>
            <p className="text-xs font-semibold text-zinc-400">{s.label}</p>
            <p className="mt-0.5 text-[11px] text-zinc-600">{s.sub}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <LineChart title="User growth" data={userGrowth} tone="gold" />
        <LineChart title="Subscription growth" data={subGrowth} tone="emerald" />
        <div className="rounded-2xl border border-white/5 bg-ink-900/60 p-5">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-zinc-200"><BarChart3 className="h-4 w-4 text-gold-400" /> Content by genre</h3>
            <Badge tone="neutral">DEMO</Badge>
          </div>
          <div className="space-y-2.5">
            {genreCounts.map((x) => (
              <div key={x.g}>
                <div className="mb-1 flex justify-between text-[11px]">
                  <span className="text-zinc-400">{x.g}</span>
                  <span className="font-semibold text-gold-300">{x.n}</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-ink-700">
                  <div className="h-full rounded-full bg-gradient-to-r from-gold-700 to-gold-400 transition-all duration-500" style={{ width: (x.n / maxGenre) * 100 + '%' }} />
                </div>
              </div>
            ))}
            {genreCounts.length === 0 && <p className="py-6 text-center text-xs text-zinc-600"><Tags className="mx-auto mb-2 h-5 w-5" /> No genres in use</p>}
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-white/5 bg-ink-900/60 p-5">
          <h2 className="mb-4 flex items-center gap-2 font-display text-lg font-semibold text-zinc-100">
            <Film className="h-5 w-5 text-gold-400" /> Most watched <Badge tone="neutral">DEMO</Badge>
          </h2>
          <div className="space-y-3">
            {[
              { id: 1, views: 9420 }, { id: 7, views: 8110 }, { id: 10, views: 7650 }, { id: 2, views: 6980 }, { id: 18, views: 6410 },
            ].map((t, i) => {
              const movie = movies.find((m) => m.id === t.id);
              if (!movie) return null;
              return (
                <div key={t.id} className="flex items-center gap-3">
                  <span className={'w-4 text-center font-display text-sm font-bold ' + (i === 0 ? 'text-gold-400' : 'text-zinc-600')}>{i + 1}</span>
                  <img src={poster(movie.posterPath, 60, 90)} alt="" loading="lazy" className="h-11 w-8 rounded-md object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-zinc-100">{movie.title}</p>
                    <p className="text-[11px] text-zinc-500">{movie.genres[0]}</p>
                  </div>
                  <span className="text-xs font-semibold text-gold-300">{t.views.toLocaleString()}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-white/5 bg-ink-900/60 p-5">
            <h2 className="mb-4 flex items-center gap-2 font-display text-lg font-semibold text-zinc-100">
              <Activity className="h-5 w-5 text-gold-400" /> Recent admin activity
            </h2>
            {logs.length === 0 ? (
              <p className="py-2 text-center text-sm text-zinc-600">No activity recorded yet</p>
            ) : (
              <div className="space-y-2">
                {logs.slice(0, 4).map((l) => (
                  <div key={l.id} className="flex flex-col gap-0.5 rounded-xl bg-white/[0.03] px-4 py-2 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-zinc-300"><span className="font-semibold text-gold-300">{l.action}</span> — {l.detail}</p>
                    <p className="shrink-0 text-[10px] text-zinc-600">{l.time}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-2xl border border-white/5 bg-ink-900/60 p-4">
              <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-zinc-500"><Eye className="h-3.5 w-3.5 text-gold-400" /> Live users</p>
              <p className="mt-1.5 font-display text-2xl font-bold text-gold-300">{payments.length > 0 ? '38' : '38'}</p>
              <p className="text-[10px] text-zinc-600">simulated figure</p>
            </div>
            <div className="rounded-2xl border border-white/5 bg-ink-900/60 p-4">
              <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-zinc-500"><Megaphone className="h-3.5 w-3.5 text-gold-400" /> Announcements</p>
              <p className="mt-1.5 font-display text-2xl font-bold text-gold-300">{announcements.length}</p>
              <p className="text-[10px] text-zinc-600">in this browser</p>
            </div>
          </div>
        </div>
      </div>

      <p className="mt-6 flex items-center justify-center gap-1.5 text-[11px] text-zinc-600">
        <Info className="h-3 w-3" /> Everything on this page is simulated demo data. Real figures arrive with backend integration.
      </p>
    </div>
  );
}
