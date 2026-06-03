import axios from 'axios';

// TMDB configuration.
// Provide your key via an EXPO_PUBLIC_TMDB_API_KEY env var (see README).
// If no key is set, or any request fails, the app falls back to local data
// so the UI is never blank and never gets stuck loading.
const API_KEY = process.env.EXPO_PUBLIC_TMDB_API_KEY ?? '';
const BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE = 'https://image.tmdb.org/t/p/w500';

export type Movie = {
  id: number;
  title: string;
  poster_path: string | null;
  vote_average: number;
  release_date: string;
  overview: string;
};

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 8000,
  params: { api_key: API_KEY },
});

// Build a usable poster URL. Supports raw TMDB paths ("/abc.jpg") and full URLs.
export function posterUrl(path: string | null): string {
  if (!path) {
    return 'https://via.placeholder.com/500x750.png?text=No+Image';
  }
  if (path.startsWith('http')) return path;
  return `${IMAGE_BASE}${path}`;
}

export function releaseYear(date?: string): string {
  if (!date) return 'N/A';
  return date.slice(0, 4);
}

// Local fallback data — used whenever TMDB is unavailable.
export const FALLBACK_MOVIES: Movie[] = [
  {
    id: 299534,
    title: 'Avengers: Endgame',
    poster_path: 'https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg',
    vote_average: 8.3,
    release_date: '2019-04-24',
    overview:
      'After the devastating events of Infinity War, the Avengers assemble once more to reverse Thanos’ actions and restore balance to the universe.',
  },
  {
    id: 157336,
    title: 'Interstellar',
    poster_path: 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
    vote_average: 8.4,
    release_date: '2014-11-05',
    overview:
      'A team of explorers travel through a wormhole in space in an attempt to ensure humanity’s survival.',
  },
  {
    id: 27205,
    title: 'Inception',
    poster_path: 'https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg',
    vote_average: 8.4,
    release_date: '2010-07-15',
    overview:
      'A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea into the mind of a CEO.',
  },
  {
    id: 155,
    title: 'The Dark Knight',
    poster_path: 'https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg',
    vote_average: 8.5,
    release_date: '2008-07-16',
    overview:
      'Batman raises the stakes in his war on crime with the help of Lt. Jim Gordon and DA Harvey Dent, but a new menace known as the Joker throws Gotham into anarchy.',
  },
  {
    id: 19995,
    title: 'Avatar',
    poster_path: 'https://image.tmdb.org/t/p/w500/jRXYjXNq0Cs2TcJjLkki24MLp7u.jpg',
    vote_average: 7.6,
    release_date: '2009-12-15',
    overview:
      'A paraplegic Marine dispatched to the moon Pandora on a unique mission becomes torn between following orders and protecting an alien civilization.',
  },
  {
    id: 597,
    title: 'Titanic',
    poster_path: 'https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg',
    vote_average: 7.9,
    release_date: '1997-11-18',
    overview:
      'A seventeen-year-old aristocrat falls in love with a kind but poor artist aboard the luxurious, ill-fated R.M.S. Titanic.',
  },
  {
    id: 475557,
    title: 'Joker',
    poster_path: 'https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg',
    vote_average: 8.1,
    release_date: '2019-10-02',
    overview:
      'During the 1980s, a failed stand-up comedian is driven insane and turns to a life of crime and chaos in Gotham City.',
  },
];

// Fetch popular/trending movies. Always resolves (never throws) so callers
// can never get stuck — on failure it returns the local fallback set.
// `usedFallback` is only true when a real request was attempted and failed,
// so the UI doesn't show the "TMDB unavailable" notice during normal use
// (e.g. when no API key is configured we fall back silently).
export async function fetchPopularMovies(): Promise<{ data: Movie[]; usedFallback: boolean }> {
  if (!API_KEY) return { data: FALLBACK_MOVIES, usedFallback: false };
  try {
    const res = await api.get('/movie/popular', { params: { page: 1 } });
    const data: Movie[] = res.data?.results ?? [];
    if (!data.length) return { data: FALLBACK_MOVIES, usedFallback: true };
    return { data, usedFallback: false };
  } catch {
    return { data: FALLBACK_MOVIES, usedFallback: true };
  }
}

// Search movies by query. Falls back to filtering local data on failure.
export async function searchMovies(query: string): Promise<{ data: Movie[]; usedFallback: boolean }> {
  const q = query.trim();
  if (!q) return { data: [], usedFallback: false };

  if (!API_KEY) {
    return {
      data: FALLBACK_MOVIES.filter((m) => m.title.toLowerCase().includes(q.toLowerCase())),
      usedFallback: false,
    };
  }
  try {
    const res = await api.get('/search/movie', { params: { query: q, page: 1 } });
    return { data: res.data?.results ?? [], usedFallback: false };
  } catch {
    return {
      data: FALLBACK_MOVIES.filter((m) => m.title.toLowerCase().includes(q.toLowerCase())),
      usedFallback: true,
    };
  }
}

// Fetch a single movie's details, falling back to local data by id.
export async function fetchMovieDetails(id: number): Promise<Movie | null> {
  const fallback = FALLBACK_MOVIES.find((m) => m.id === id) ?? null;
  if (!API_KEY) return fallback;
  try {
    const res = await api.get(`/movie/${id}`);
    return res.data as Movie;
  } catch {
    return fallback;
  }
}
