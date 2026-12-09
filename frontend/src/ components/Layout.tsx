import { Search, Clapperboard, Home, Film, Heart, User, Crown, Star } from 'lucide-react';
import type { ReactNode } from 'react';
import { useRoute, navigate } from '@/hooks/useRoute';

function NavItem({ to, icon, label }: { to: string; icon: ReactNode; label: string }) {
  const route = useRoute();
  const isActive = to === '/' ? route === '/' : route.startsWith(to);
  return (
    <button
      onClick={() => navigate(to)}
      className={`flex min-w-[64px] flex-col items-center gap-0.5 px-3 py-2 text-[10px] font-medium transition-colors ${
        isActive ? 'text-gold-400' : 'text-zinc-500 hover:text-zinc-300'
      }`}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}

export function Header() {
  const route = useRoute();
  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-ink-950/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <button onClick={() => navigate('/')} className="flex items-center gap-2 focus:outline-none">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-gold-300 to-gold-600 text-ink-950 shadow-[0_0_20px_-4px_rgba(212,175,55,0.6)]">
            <Clapperboard className="h-5 w-5" strokeWidth={2.2} />
          </span>
          <span className="font-display text-lg font-semibold tracking-wide sm:text-xl">
            YENGIL <span className="text-gold-gradient font-bold">CINEMA</span>
          </span>
        </button>
        <nav className="hidden items-center gap-1 md:flex">
          {[
            { to: '/', label: 'Home' },
            { to: '/movies', label: 'Movies' },
            { to: '/search', label: 'Search' },
            { to: '/favorites', label: 'Favorites' },
            { to: '/premium', label: 'Premium' },
          ].map((item) => {
            const isActive = item.to === '/' ? route === '/' : route.startsWith(item.to);
            return (
              <button
                key={item.to}
                onClick={() => navigate(item.to)}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                  isActive ? 'bg-gold-500/10 text-gold-300' : 'text-zinc-400 hover:bg-white/5 hover:text-zinc-100'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate('/search')}
            aria-label="Search"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-zinc-300 transition hover:border-gold-500/50 hover:text-gold-300 md:hidden"
          >
            <Search className="h-4 w-4" />
          </button>
          <button
            onClick={() => navigate('/profile')}
            aria-label="Profile"
            className={`flex h-9 w-9 items-center justify-center rounded-full border transition ${
              route.startsWith('/profile')
                ? 'border-gold-500/60 bg-gold-500/10 text-gold-300'
                : 'border-white/10 text-zinc-300 hover:border-gold-500/50 hover:text-gold-300'
            }`}
          >
            <User className="h-4 w-4" />
          </button>
        </div>
      </div>
    </header>
  );
}

export function BottomNav() {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-white/5 bg-ink-950/90 backdrop-blur-xl md:hidden pb-safe">
      <div className="flex items-stretch justify-around">
        <NavItem to="/" icon={<Home className="h-5 w-5" />} label="Home" />
        <NavItem to="/movies" icon={<Film className="h-5 w-5" />} label="Movies" />
        <NavItem to="/search" icon={<Search className="h-5 w-5" />} label="Search" />
        <NavItem to="/favorites" icon={<Heart className="h-5 w-5" />} label="Favorites" />
        <NavItem to="/profile" icon={<User className="h-5 w-5" />} label="Profile" />
      </div>
    </nav>
  );
}
