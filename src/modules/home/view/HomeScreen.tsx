import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { useHomeViewModel } from '../viewmodel/useHomeViewModel';
import { getFullPosterPath } from '../../../domain/entities/MovieEntity';
import { AppColors } from '../../../core/theme/colors';

export const HomeScreen = ({ navigation }: any) => {
  const { movies, isLoading, isMoreLoading, errorMessage, fetchMovies, loadMore } = useHomeViewModel();

  const renderItem = ({ item }: any) => (
    <TouchableOpacity 
      style={styles.movieCard}
      onPress={() => navigation.navigate('MovieDetail', { movieId: item.id })}
    >
      <View style={styles.movieRow}>
        <Image
          source={{ uri: getFullPosterPath(item.posterPath) }}
          style={styles.poster}
          resizeMode="cover"
        />
        <View style={styles.movieInfo}>
          <Text style={styles.movieTitle} numberOfLines={2}>{item.title}</Text>
          <Text style={styles.releaseDate}>{item.releaseDate}</Text>
          <View style={styles.ratingRow}>
            <Text style={styles.star}>⭐</Text>
            <Text style={styles.ratingText}>{item.voteAverage}</Text>
          </View>
        </View>
      </View>
      <Text style={styles.overview} numberOfLines={4}>
        {item.overview}
      </Text>
    </TouchableOpacity>
  );

  if (isLoading && movies.length === 0) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={AppColors.primary} />
      </View>
    );
  }

  if (errorMessage && movies.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>{errorMessage}</Text>
        <TouchableOpacity style={styles.retryButton} onPress={() => fetchMovies()}>
          <Text style={styles.retryText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Movie List</Text>
      </View>
      <FlatList
        data={movies}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContent}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
        refreshControl={
          <RefreshControl refreshing={isLoading} onRefresh={() => fetchMovies()} />
        }
        ListFooterComponent={() => 
          isMoreLoading ? (
            <ActivityIndicator style={{ marginVertical: 16 }} color={AppColors.primary} />
          ) : null
        }
        ListEmptyComponent={() => !isLoading ? <Text style={styles.noData}>No movies found</Text> : null}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  header: {
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000000',
  },
  listContent: {
    padding: 16,
  },
  movieCard: {
    marginBottom: 16,
  },
  movieRow: {
    flexDirection: 'row',
  },
  poster: {
    width: 80,
    height: 120,
    borderRadius: 4,
    backgroundColor: '#F5F5F5',
  },
  movieInfo: {
    flex: 1,
    marginLeft: 16,
  },
  movieTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000000',
  },
  releaseDate: {
    fontSize: 16,
    color: '#616161',
    marginTop: 4,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  star: {
    fontSize: 14,
    marginRight: 4,
  },
  ratingText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#000000',
  },
  overview: {
    fontSize: 14,
    color: '#9E9E9E',
    marginTop: 12,
    lineHeight: 20,
  },
  separator: {
    height: 1,
    backgroundColor: '#EEEEEE',
    marginVertical: 16,
  },
  errorText: {
    color: 'red',
    textAlign: 'center',
    marginBottom: 24,
  },
  retryButton: {
    backgroundColor: AppColors.primary,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  retryText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  noData: {
    textAlign: 'center',
    marginTop: 40,
    color: '#9E9E9E',
  },
});
