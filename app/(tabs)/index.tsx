import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native';

import { MovieCard } from '@/components/movie-card';
import { fetchPopularMovies, Movie } from '@/lib/tmdb';

export default function HomeScreen() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    (async () => {
      const { data, usedFallback } = await fetchPopularMovies();
      if (!active) return;
      setMovies(data);
      setNotice(usedFallback ? 'Showing offline sample data (TMDB unavailable).' : null);
      setLoading(false);
    })();
    return () => {
      active = false;
    };
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>🎬 Movie Discovery</Text>

      {notice && <Text style={styles.notice}>{notice}</Text>}

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" />
          <Text style={styles.loadingText}>Loading movies…</Text>
        </View>
      ) : (
        <FlatList
          data={movies}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => <MovieCard movie={item} />}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          ListEmptyComponent={<Text style={styles.empty}>No movies found</Text>}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 20, paddingTop: 64, backgroundColor: '#fff' },
  heading: { fontSize: 30, fontWeight: '800', letterSpacing: 0.3, marginBottom: 20, color: '#11181C' },
  notice: { color: '#b8860b', marginBottom: 14, fontSize: 13 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  loadingText: { marginTop: 12, color: '#666', fontSize: 15 },
  listContent: { paddingBottom: 24 },
  separator: { height: 14 },
  empty: { textAlign: 'center', color: '#888', marginTop: 48, fontSize: 16 },
});
