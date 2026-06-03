import { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { MovieCard } from '@/components/movie-card';
import { Movie, searchMovies } from '@/lib/tmdb';

export default function SearchScreen() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const debounce = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Real-time search with debounce so we don't fire a request on every keypress.
  useEffect(() => {
    if (debounce.current) clearTimeout(debounce.current);

    if (!query.trim()) {
      setResults([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    debounce.current = setTimeout(async () => {
      const { data } = await searchMovies(query);
      setResults(data);
      setLoading(false);
    }, 350);

    return () => {
      if (debounce.current) clearTimeout(debounce.current);
    };
  }, [query]);

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>🔍 Search Movies</Text>

      <TextInput
        placeholder="Search movies..."
        placeholderTextColor="#9aa0a6"
        value={query}
        onChangeText={setQuery}
        autoCorrect={false}
        returnKeyType="search"
        clearButtonMode="while-editing"
        style={styles.input}
      />

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" />
        </View>
      ) : (
        <FlatList
          data={results}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => <MovieCard movie={item} />}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.listContent}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          ListEmptyComponent={
            <Text style={styles.empty}>
              {query.trim() ? 'No movies found' : 'Start typing to search movies.'}
            </Text>
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 20, paddingTop: 64, backgroundColor: '#fff' },
  heading: { fontSize: 30, fontWeight: '800', letterSpacing: 0.3, marginBottom: 20, color: '#11181C' },
  input: {
    borderWidth: 1,
    borderColor: '#e0e0e0',
    backgroundColor: '#f7f7f8',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 12,
    marginBottom: 20,
    fontSize: 16,
    color: '#11181C',
  },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  listContent: { paddingBottom: 24 },
  separator: { height: 14 },
  empty: { textAlign: 'center', color: '#888', marginTop: 48, fontSize: 16 },
});
