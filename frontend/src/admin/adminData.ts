import { createContext, useContext } from 'react';
import { movies } from '@/data/movies';
import type { Movie } from '@/types';

export interface AdminMovie extends Movie {
  code: string;
  videoUrl: string;
  trailerUrl: string;
  contentType: 'Movie' | 'Documentary' | 'Short film' | 'Concert';
  audioLangs: string[];
  subtitleLangs: string[];
  published: boolean;
}

export interface AdminUser {
  id: number;
  name: string;
  telegramId: string;
  username: string;
  joined: string;
  premium: boolean;
  planMonths?: number;
  subscriptionStart?: string;
  expiresAt?: string;
  blocked: boolean;
  watched: number;
  lastActive: string;
}

export interface Series {
  id: number;
  title: string;
  year: number;
  genres: string[];
  rating: number;
  seasons: number;
  totalEpisodes: number;
  description: string;
  posterPath: string;
  code: string;
  status: 'Ongoing' | 'Completed';
}

export interface Episode {
  id: number;
  seriesId: number;
  season: number;
  number: number;
  title: string;
  duration: number;
  videoUrl: string;
}

export interface Genre { id: number; name: string }

export interface Payment {
  id: number;
  userName: string;
  telegramId: string;
  planMonths: number;
  amount: number;
  date: string;
  status: 'Confirmed' | 'Pending';
  method: string;
}

export interface Announcement {
  id: number;
  title: string;
  body: string;
  date: string;
  pinned: boolean;
}

export type LogCategory = 'content' | 'users' | 'subscription' | 'system';

export interface LogEntry {
  id: number;
  time: string;
  action: string;
  detail: string;
  category: LogCategory;
}

export const seriesGenreOptions = ['Thriller', 'Action', 'Adventure', 'History', 'Drama', 'Mystery', 'Comedy', 'Crime', 'Sci-Fi', 'Romance'];

export const initialAdminMovies: AdminMovie[] = movies.map((m: Movie) => ({
  ...m,
  code: 'YC-' + String(m.id).padStart(3, '0'),
  videoUrl: 'https://cdn.yengilcinema.demo/video/' + m.id + '/master.m3u8',
  trailerUrl: 'https://cdn.yengilcinema.demo/video/' + m.id + '/trailer.mp4',
  contentType: m.genres.includes('Documentary') ? 'Documentary' : 'Movie',
  audioLangs: ['Uzbek', 'Russian'],
  subtitleLangs: ['Uzbek', 'English'],
  published: true,
}));

export const initialUsers: AdminUser[] = [
  { id: 1, name: 'Aziz Karimov', telegramId: '702611337', username: '@azizk', joined: '2026-01-14', premium: true, planMonths: 3, subscriptionStart: '2026-09-19', expiresAt: '2026-12-19', blocked: false, watched: 47, lastActive: '2026-12-08' },
  { id: 2, name: 'Dilnoza Rustamova', telegramId: '845120993', username: '@dilnoza_r', joined: '2026-02-03', premium: true, planMonths: 12, subscriptionStart: '2026-07-02', expiresAt: '2027-07-02', blocked: false, watched: 112, lastActive: '2026-12-09' },
  { id: 3, name: 'Bekzod Alimov', telegramId: '512340978', username: '@bekzod', joined: '2026-02-21', premium: false, blocked: false, watched: 8, lastActive: '2026-12-05' },
  { id: 4, name: 'Malika Yusupova', telegramId: '633201184', username: '@malika_y', joined: '2026-03-08', premium: true, planMonths: 1, subscriptionStart: '2026-11-30', expiresAt: '2026-12-30', blocked: false, watched: 23, lastActive: '2026-12-07' },
  { id: 5, name: 'Jasur Tursunov', telegramId: '478112236', username: '@jasur_t', joined: '2026-03-15', premium: false, blocked: true, watched: 3, lastActive: '2026-11-21' },
  { id: 6, name: 'Nilufar Saidova', telegramId: '901223445', username: '@nilu_s', joined: '2026-04-01', premium: false, blocked: false, watched: 15, lastActive: '2026-12-02' },
  { id: 7, name: 'Sardor Nazarov', telegramId: '129876543', username: '@sardor_n', joined: '2026-04-19', premium: true, planMonths: 3, subscriptionStart: '2026-10-11', expiresAt: '2027-01-11', blocked: false, watched: 66, lastActive: '2026-12-08' },
  { id: 8, name: 'Kamola Ibragimova', telegramId: '556234891', username: '@kamola_i', joined: '2026-05-02', premium: false, blocked: false, watched: 11, lastActive: '2026-11-29' },
  { id: 9, name: 'Timur Qodirov', telegramId: '374112098', username: '@timur_q', joined: '2026-05-27', premium: false, blocked: true, watched: 5, lastActive: '2026-10-30' },
  { id: 10, name: 'Zuhra Otajonova', telegramId: '687450123', username: '@zuhra_o', joined: '2026-06-09', premium: true, planMonths: 12, subscriptionStart: '2026-06-15', expiresAt: '2027-06-15', blocked: false, watched: 89, lastActive: '2026-12-09' },
];

export const initialSeries: Series[] = [
  {
    id: 1,
    title: 'Shadow Protocol',
    year: 2025,
    genres: ['Thriller', 'Action'],
    rating: 8.4,
    seasons: 2,
    totalEpisodes: 16,
    description: 'An undercover analyst infiltrates a syndicate that trades in stolen futures — and starts losing track of which life is hers.',
    posterPath: '/photos/8108305/pexels-photo-8108305.jpeg',
    code: 'YS-001',
    status: 'Ongoing',
  },
  {
    id: 2,
    title: 'The Caravan Road',
    year: 2024,
    genres: ['Adventure', 'History'],
    rating: 8.0,
    seasons: 1,
    totalEpisodes: 8,
    description: 'Merchants, guides and spies cross the ancient silk routes, where every oasis holds a bargain and every bargain a betrayal.',
    posterPath: '/photos/31364749/pexels-photo-31364749.jpeg',
    code: 'YS-002',
    status: 'Completed',
  },
  {
    id: 3,
    title: 'Midnight Ward',
    year: 2026,
    genres: ['Drama', 'Mystery'],
    rating: 7.9,
    seasons: 1,
    totalEpisodes: 10,
    description: 'The night shift of a city hospital unravels a mystery that begins with a patient who remembers the future.',
    posterPath: '/photos/14736907/pexels-photo-14736907.jpeg',
    code: 'YS-003',
    status: 'Ongoing',
  },
];

export const initialEpisodes: Episode[] = [
  { id: 1, seriesId: 1, season: 1, number: 1, title: 'Cold Open', duration: 52, videoUrl: 'https://cdn.yengilcinema.demo/s1/ep1.m3u8' },
  { id: 2, seriesId: 1, season: 1, number: 2, title: 'Ghost Frequencies', duration: 48, videoUrl: 'https://cdn.yengilcinema.demo/s1/ep2.m3u8' },
  { id: 3, seriesId: 1, season: 2, number: 1, title: 'New Ledger', duration: 55, videoUrl: 'https://cdn.yengilcinema.demo/s2/ep1.m3u8' },
  { id: 4, seriesId: 2, season: 1, number: 1, title: 'First Sand', duration: 44, videoUrl: 'https://cdn.yengilcinema.demo/c1/ep1.m3u8' },
  { id: 5, seriesId: 2, season: 1, number: 2, title: 'The Toll Keeper', duration: 47, videoUrl: 'https://cdn.yengilcinema.demo/c1/ep2.m3u8' },
  { id: 6, seriesId: 3, season: 1, number: 1, title: 'Admission', duration: 41, videoUrl: 'https://cdn.yengilcinema.demo/w1/ep1.m3u8' },
];

export const initialPayments: Payment[] = [
  { id: 4, userName: 'Zuhra Otajonova', telegramId: '687450123', planMonths: 12, amount: 90000, date: '2026-06-15', status: 'Confirmed', method: 'Manual — cash' },
  { id: 3, userName: 'Dilnoza Rustamova', telegramId: '845120993', planMonths: 12, amount: 90000, date: '2026-07-02', status: 'Confirmed', method: 'Manual — transfer' },
  { id: 2, userName: 'Sardor Nazarov', telegramId: '129876543', planMonths: 3, amount: 30000, date: '2026-10-11', status: 'Confirmed', method: 'Manual — cash' },
  { id: 1, userName: 'Malika Yusupova', telegramId: '633201184', planMonths: 1, amount: 20000, date: '2026-11-30', status: 'Pending', method: 'Manual — transfer' },
];

export const initialAnnouncements: Announcement[] = [
  { id: 2, title: 'Server maintenance on Sunday', body: 'The catalog will be briefly unavailable from 03:00 to 05:00 (GMT+5) while we upgrade storage.', date: '2026-12-08', pinned: true },
  { id: 1, title: 'Now in 4K: five new premieres', body: 'Neon Horizon, Chrome City and three more titles are now streaming in Ultra HD for Premium members.', date: '2026-12-01', pinned: false },
];

export const initialLogs: LogEntry[] = [
  { id: 3, time: new Date(Date.now() - 3600 * 1000).toLocaleString(), action: 'Premium granted', detail: '3 months granted to @sardor_n (129876543)', category: 'subscription' },
  { id: 2, time: new Date(Date.now() - 7200 * 1000).toLocaleString(), action: 'User blocked', detail: '@timur_q (374112098) blocked for policy violation', category: 'users' },
  { id: 1, time: new Date(Date.now() - 86400 * 1000).toLocaleString(), action: 'Movie added', detail: 'Neon Horizon (YC-001) added to catalog', category: 'content' },
];

export function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

export function addMonths(iso: string, months: number): string {
  const d = new Date(iso);
  d.setMonth(d.getMonth() + months);
  return d.toISOString().slice(0, 10);
}

export function formatDate(iso?: string): string {
  if (!iso) return '—';
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? '—' : d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

export function formatUZS(amount: number): string {
  return amount.toLocaleString('ru-RU') + ' UZS';
}

export function daysLeft(iso?: string): number | null {
  if (!iso) return null;
  const diff = new Date(iso).getTime() - new Date(todayIso()).getTime();
  return Math.ceil(diff / (86400 * 1000));
}

export function planPrice(months: number): number {
  if (months === 1) return 20000;
  if (months === 3) return 30000;
  if (months === 12) return 90000;
  return 0;
}

const STORAGE_KEY = 'yengil-admin-demo-v1';

export interface PersistedState {
  movies: AdminMovie[];
  series: Series[];
  episodes: Episode[];
  genres: string[];
  announcements: Announcement[];
  users: AdminUser[];
  logs: LogEntry[];
  payments: Payment[];
}

export function loadPersisted(): PersistedState | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as PersistedState) : null;
  } catch {
    return null;
  }
}

export function savePersisted(state: PersistedState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage quota exceeded (large poster uploads) — demo data simply stays in memory
  }
}

export function clearPersisted(): void {
  try { localStorage.removeItem(STORAGE_KEY); } catch { /* ignore */ }
}

export interface AdminState {
  movies: AdminMovie[];
  series: Series[];
  episodes: Episode[];
  genres: string[];
  announcements: Announcement[];
  users: AdminUser[];
  logs: LogEntry[];
  payments: Payment[];
  addLog: (action: string, detail: string, category?: LogCategory) => void;
  updateMovie: (id: number, patch: Partial<AdminMovie>) => void;
  removeMovie: (id: number) => void;
  addMovie: (movie: AdminMovie) => void;
  updateUser: (id: number, patch: Partial<AdminUser>) => void;
  addSeries: (s: Series) => void;
  updateSeries: (id: number, patch: Partial<Series>) => void;
  removeSeries: (id: number) => void;
  addEpisode: (e: Episode) => void;
  updateEpisode: (id: number, patch: Partial<Episode>) => void;
  removeEpisode: (id: number) => void;
  addGenre: (name: string) => void;
  removeGenre: (name: string) => void;
  addAnnouncement: (a: Announcement) => void;
  removeAnnouncement: (id: number) => void;
  togglePinAnnouncement: (id: number) => void;
  addPayment: (p: Payment) => void;
}

export const AdminContext = createContext<AdminState | null>(null);

export function useAdmin(): AdminState {
  const ctx = useContext(AdminContext);
  if (!ctx) throw new Error('AdminContext is missing');
  return ctx;
}