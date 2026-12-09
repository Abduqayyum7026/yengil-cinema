import { Header, BottomNav } from '@/components/Layout';
import { useRoute } from '@/hooks/useRoute';
import { HomePage } from '@/pages/Home';
import { CatalogPage } from '@/pages/Catalog';
import { MovieDetailsPage } from '@/pages/MovieDetails';
import { SearchPage } from '@/pages/SearchPage';
import { FavoritesPage } from '@/pages/Favorites';
import { ProfilePage } from '@/pages/Profile';
import { PremiumPage } from '@/pages/Premium';
import { AdminApp } from '@/admin/AdminApp';

function Page() {
  const route = useRoute();
  if (route.startsWith('/movies/')) return <MovieDetailsPage />;
  if (route.startsWith('/movie/')) return <MovieDetailsPage />;
  if (route.startsWith('/movies')) return <CatalogPage />;
  if (route.startsWith('/search')) return <SearchPage />;
  if (route.startsWith('/favorites')) return <FavoritesPage />;
  if (route.startsWith('/profile')) return <ProfilePage />;
  if (route.startsWith('/admin')) return <AdminApp />;
  if (route.startsWith('/premium')) return <PremiumPage />;
  return <HomePage />;
}

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 md:pb-0">
        <Page />
      </main>
      <footer className="hidden border-t border-white/5 py-8 text-center text-xs text-zinc-600 md:block">
        YENGIL CINEMA — a premium viewing experience. All titles are fictional demo content.
      </footer>
      <BottomNav />
    </div>
  );
}
