# 🎬 Movie Discovery (MovieAppFinal)

A React Native + Expo app for discovering movies. Built with Expo Router and the
TMDB API, with a built-in offline fallback so the app never shows a blank screen.

## Features

- **Home** – Trending/popular movies with poster, title, rating, release year, and a loading indicator.
- **Search** – Real-time (debounced) search using the same movie card layout.
- **Details** – Tap any movie to view poster, title, rating, release year, and overview, with working back navigation.
- **Reliability** – Graceful error handling and local fallback data if TMDB is unavailable or no API key is set.

## Project Setup

Requires Node.js 18+ and the Expo Go app on your phone (or an emulator).

```bash
npm install
npx expo start
```

Then scan the QR code with **Expo Go** (Android) or the Camera app (iOS),
or press `a` / `i` / `w` for Android / iOS / web.

## TMDB API Setup

The app works out of the box using bundled fallback data. For live data:

1. Create a free account at https://www.themoviedb.org/.
2. Go to **Settings → API** and request an **API Key (v3 auth)**.
3. In the project root, create a file named `.env`:

   ```
   EXPO_PUBLIC_TMDB_API_KEY=your_tmdb_api_key_here
   ```

4. Restart the dev server so the env var is picked up:

   ```bash
   npx expo start -c
   ```

If the key is missing or a request fails, the app automatically uses local
fallback movie data so it never gets stuck loading.

## Project Structure

```
app/
  (tabs)/
    index.tsx        # Home screen (popular movies)
    explore.tsx      # Search screen
    _layout.tsx      # Tab navigation
  movie/[id].tsx     # Movie detail screen
  _layout.tsx        # Root stack navigation
components/
  movie-card.tsx     # Reusable movie card
lib/
  tmdb.ts            # TMDB API client + fallback data
```
