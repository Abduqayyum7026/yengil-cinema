import { useEffect, useMemo, useState } from 'react';
import { AdminLayout } from '@/admin/AdminLayout';
import {
  AdminContext,
  initialAdminMovies,
  initialUsers,
  initialLogs,
  initialSeries,
  initialEpisodes,
  initialAnnouncements,
  loadPersisted,
  savePersisted,
} from '@/admin/adminData';
import { genres as viewerGenres } from '@/data/movies';
import type { AdminMovie, AdminUser, LogEntry, Series, Episode, Announcement, Payment, LogCategory } from '@/admin/adminData';
import { AdminDashboard } from '@/admin/AdminDashboard';
import { AdminMovies } from '@/admin/AdminMovies';
import { AdminSeries } from '@/admin/AdminSeries';
import { AdminEpisodes } from '@/admin/AdminEpisodes';
import { AdminGenres } from '@/admin/AdminGenres';
import { AdminUsers } from '@/admin/AdminUsers';
import { AdminPremium } from '@/admin/AdminPremium';
import { AdminPayments } from '@/admin/AdminPayments';
import { AdminAnnouncements } from '@/admin/AdminAnnouncements';
import { AdminLogs } from '@/admin/AdminLogs';
import { AdminSettings } from '@/admin/AdminSettings';
import { useRoute } from '@/hooks/useRoute';

function createInitial() {
  const persisted = loadPersisted();
  return {
    movies: persisted?.movies ?? initialAdminMovies,
    series: persisted?.series ?? initialSeries,
    episodes: persisted?.episodes ?? initialEpisodes,
    genres: persisted?.genres ?? viewerGenres,
    announcements: persisted?.announcements ?? initialAnnouncements,
    users: persisted?.users ?? initialUsers,
    logs: persisted?.logs ?? initialLogs,
    payments: persisted?.payments ?? [],
  };
}

export function AdminApp() {
  const route = useRoute();
  const [init] = useState(createInitial);
  const [movies, setMovies] = useState<AdminMovie[]>(init.movies);
  const [series, setSeries] = useState<Series[]>(init.series);
  const [episodes, setEpisodes] = useState<Episode[]>(init.episodes);
  const [genres, setGenres] = useState<string[]>(init.genres);
  const [announcements, setAnnouncements] = useState<Announcement[]>(init.announcements);
  const [users, setUsers] = useState<AdminUser[]>(init.users);
  const [logs, setLogs] = useState<LogEntry[]>(init.logs);
  const [payments, setPayments] = useState<Payment[]>(init.payments);

  useEffect(() => {
    savePersisted({ movies, series, episodes, genres, announcements, users, logs, payments });
  }, [movies, series, episodes, genres, announcements, users, logs, payments]);

  const state = useMemo(
    () => ({
      movies,
      series,
      episodes,
      genres,
      announcements,
      users,
      logs,
      payments,
      addLog: (action: string, detail: string, category: LogCategory = 'system') =>
        setLogs((prev) =>
          [{ id: (prev[0]?.id ?? 0) + 1, time: new Date().toLocaleString(), action, detail, category }, ...prev],
        ),
      updateMovie: (id: number, patch: Partial<AdminMovie>) =>
        setMovies((prev) => prev.map((m) => (m.id === id ? { ...m, ...patch } : m))),
      removeMovie: (id: number) => setMovies((prev) => prev.filter((m) => m.id !== id)),
      addMovie: (movie: AdminMovie) => setMovies((prev) => [movie, ...prev]),
      updateUser: (id: number, patch: Partial<AdminUser>) =>
        setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, ...patch } : u))),
      addSeries: (s: Series) => setSeries((prev) => [s, ...prev]),
      updateSeries: (id: number, patch: Partial<Series>) =>
        setSeries((prev) => prev.map((s) => (s.id === id ? { ...s, ...patch } : s))),
      removeSeries: (id: number) => {
        setEpisodes((prev) => prev.filter((e) => e.seriesId !== id));
        setSeries((prev) => prev.filter((s) => s.id !== id));
      },
      addEpisode: (e: Episode) => setEpisodes((prev) => [...prev, e]),
      updateEpisode: (id: number, patch: Partial<Episode>) =>
        setEpisodes((prev) => prev.map((e) => (e.id === id ? { ...e, ...patch } : e))),
      removeEpisode: (id: number) => setEpisodes((prev) => prev.filter((e) => e.id !== id)),
      addGenre: (name: string) => setGenres((prev) => [...prev, name]),
      removeGenre: (name: string) => setGenres((prev) => prev.filter((g) => g !== name)),
      addAnnouncement: (a: Announcement) => setAnnouncements((prev) => [a, ...prev]),
      removeAnnouncement: (id: number) => setAnnouncements((prev) => prev.filter((a) => a.id !== id)),
      togglePinAnnouncement: (id: number) =>
        setAnnouncements((prev) => prev.map((a) => (a.id === id ? { ...a, pinned: !a.pinned } : a))),
      addPayment: (p: Payment) => setPayments((prev) => [p, ...prev]),
    }),
    [movies, series, episodes, genres, announcements, users, logs, payments],
  );

  let page;
  if (route.startsWith('/admin/movies')) page = <AdminMovies />;
  else if (route.startsWith('/admin/series')) page = <AdminSeries />;
  else if (route.startsWith('/admin/episodes')) page = <AdminEpisodes />;
  else if (route.startsWith('/admin/genres')) page = <AdminGenres />;
  else if (route.startsWith('/admin/users')) page = <AdminUsers />;
  else if (route.startsWith('/admin/premium')) page = <AdminPremium />;
  else if (route.startsWith('/admin/payments')) page = <AdminPayments />;
  else if (route.startsWith('/admin/announcements')) page = <AdminAnnouncements />;
  else if (route.startsWith('/admin/logs')) page = <AdminLogs />;
  else if (route.startsWith('/admin/settings')) page = <AdminSettings />;
  else page = <AdminDashboard />;

  return (
    <AdminContext.Provider value={state}>
      <AdminLayout>{page}</AdminLayout>
    </AdminContext.Provider>
  );
}
