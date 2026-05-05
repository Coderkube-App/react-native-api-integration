import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Image,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { useMovieDetailViewModel } from '../viewmodel/useMovieDetailViewModel';
import { getFullPosterPath, getFullBackdropPath } from '../../../domain/entities/MovieDetailEntity';
import { AppColors } from '../../../core/theme/colors';

export const MovieDetailScreen = ({ route, navigation }: any) => {
  const { movieId } = route.params;
  const { movieDetail, isLoading } = useMovieDetailViewModel(movieId);

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={AppColors.primary} />
      </View>
    );
  }

  if (!movieDetail) {
    return (
      <View style={styles.center}>
        <Text>Movie details not found</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>{'< Back'}</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle} numberOfLines={1}>{movieDetail.title}</Text>
        <View style={{ width: 60 }} />
      </View>
      <ScrollView>
        <Image
          source={{ uri: getFullBackdropPath(movieDetail.backdropPath) }}
          style={styles.backdrop}
          resizeMode="cover"
        />
        <View style={styles.content}>
          <View style={styles.posterRow}>
            <Image
              source={{ uri: getFullPosterPath(movieDetail.posterPath) }}
              style={styles.poster}
              resizeMode="cover"
            />
            <View style={styles.mainInfo}>
              <Text style={styles.title}>{movieDetail.title}</Text>
              <View style={styles.ratingRow}>
                <Text style={styles.star}>⭐</Text>
                <Text style={styles.ratingText}>{movieDetail.voteAverage}</Text>
              </View>
              <Text style={styles.releaseDate}>{movieDetail.releaseDate}</Text>
            </View>
          </View>

          <View style={styles.detailsSection}>
            <Text style={styles.detailItem}>
              <Text style={styles.detailLabel}>Genres : </Text>
              {movieDetail.genres.join(', ')}
            </Text>
            <Text style={styles.detailItem}>
              <Text style={styles.detailLabel}>Languages : </Text>
              {movieDetail.languages.join(', ')}
            </Text>
            <Text style={styles.detailItem}>
              <Text style={styles.detailLabel}>Production Companies : </Text>
              {movieDetail.productionCompanies.join(', ')}
            </Text>

            <Text style={styles.overview}>{movieDetail.overview}</Text>
          </View>
        </View>
      </ScrollView>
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
  },
  header: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
    paddingHorizontal: 16,
  },
  backButton: {
    width: 60,
  },
  backText: {
    color: AppColors.primary,
    fontSize: 16,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000000',
    flex: 1,
    textAlign: 'center',
  },
  backdrop: {
    width: '100%',
    height: 250,
    backgroundColor: '#F5F5F5',
  },
  content: {
    padding: 16,
  },
  posterRow: {
    flexDirection: 'row',
    marginTop: -40,
  },
  poster: {
    width: 100,
    height: 150,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: '#FFFFFF',
    backgroundColor: '#F5F5F5',
  },
  mainInfo: {
    flex: 1,
    marginLeft: 16,
    justifyContent: 'flex-end',
    paddingBottom: 8,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000000',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  star: {
    fontSize: 18,
    marginRight: 4,
  },
  ratingText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000000',
  },
  releaseDate: {
    fontSize: 18,
    fontWeight: '500',
    color: '#000000',
    marginTop: 8,
  },
  detailsSection: {
    marginTop: 24,
  },
  detailItem: {
    fontSize: 14,
    color: '#000000',
    marginBottom: 16,
  },
  detailLabel: {
    fontWeight: 'bold',
  },
  overview: {
    fontSize: 14,
    color: '#757575',
    lineHeight: 22,
    marginTop: 8,
  },
});
