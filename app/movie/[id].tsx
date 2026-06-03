import { Image } from 'expo-image';
import { Stack, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from 'react-native';

import { fetchMovieDetails, Movie, posterUrl, releaseYear } from '@/lib/tmdb';

export default function MovieDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [movie, setMovie] = useState<Movie | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    (async () => {
      const data = await fetchMovieDetails(Number(id));
      if (!active) return;
      setMovie(data);
      setLoading(false);
    })();
    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return (
      <View style={styles.center}>
        <Stack.Screen options={{ title: 'Loading…' }} />
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (!movie) {
    return (
      <View style={styles.center}>
        <Stack.Screen options={{ title: 'Not found' }} />
        <Text style={styles.error}>Movie details unavailable.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Stack.Screen options={{ title: movie.title }} />
      <Image
        source={{ uri: posterUrl(movie.poster_path) }}
        style={styles.poster}
        contentFit="cover"
        transition={150}
      />
      <Text style={styles.title}>{movie.title}</Text>
      <View style={styles.metaRow}>
        <Text style={styles.meta}>⭐ {movie.vote_average?.toFixed(1) ?? 'N/A'}</Text>
        <Text style={styles.meta}>📅 {releaseYear(movie.release_date)}</Text>
      </View>
      <Text style={styles.sectionTitle}>Overview</Text>
      <Text style={styles.overview}>
        {movie.overview?.trim() ? movie.overview : 'No description available.'}
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  content: { padding: 24, paddingBottom: 40, alignItems: 'center' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff' },
  poster: {
    width: 230,
    height: 345,
    borderRadius: 16,
    backgroundColor: '#e3e3e3',
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 4,
  },
  title: { fontSize: 26, fontWeight: '800', textAlign: 'center', marginBottom: 14, color: '#11181C', letterSpacing: 0.2 },
  metaRow: { flexDirection: 'row', gap: 24, marginBottom: 24 },
  meta: { fontSize: 16, color: '#5b6166', fontWeight: '600' },
  sectionTitle: { fontSize: 19, fontWeight: '700', alignSelf: 'flex-start', marginBottom: 10, color: '#11181C' },
  overview: { fontSize: 15, lineHeight: 24, color: '#3a3f44', alignSelf: 'flex-start' },
  error: { color: '#b00', fontSize: 16 },
});
