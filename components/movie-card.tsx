import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Movie, posterUrl, releaseYear } from '@/lib/tmdb';

export function MovieCard({ movie }: { movie: Movie }) {
  const router = useRouter();

  return (
    <Pressable
      style={styles.card}
      onPress={() => router.push({ pathname: '/movie/[id]', params: { id: String(movie.id) } })}
      android_ripple={{ color: '#ddd' }}>
      <Image
        source={{ uri: posterUrl(movie.poster_path) }}
        style={styles.poster}
        contentFit="cover"
        transition={150}
      />
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={2}>
          {movie.title}
        </Text>
        <Text style={styles.meta}>⭐ {movie.vote_average?.toFixed(1) ?? 'N/A'}</Text>
        <Text style={styles.meta}>📅 {releaseYear(movie.release_date)}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#ececec',
    overflow: 'hidden',
    // Subtle, consistent elevation across platforms.
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 2,
  },
  poster: {
    width: 96,
    height: 144,
    backgroundColor: '#e3e3e3',
  },
  info: {
    flex: 1,
    paddingVertical: 14,
    paddingHorizontal: 16,
    justifyContent: 'center',
    gap: 8,
  },
  title: {
    fontSize: 17,
    fontWeight: '700',
    color: '#11181C',
    letterSpacing: 0.2,
  },
  meta: {
    fontSize: 14,
    color: '#5b6166',
  },
});
