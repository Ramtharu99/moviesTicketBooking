import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  FlatList,
  ScrollView,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation, useRoute } from '@react-navigation/native';
import { movieDetails, movieCastDetails, baseImagePath } from '../store/api';
import { BORDERRADIUS, COLORS, SPACING } from '../theme/theme';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { ActivityIndicator } from 'react-native-paper';

const { width } = Dimensions.get('window');

const MovieDetailsScreen = () => {
  const route = useRoute<any>();
  const navigation: any = useNavigation()
  const { movieId } = route.params;

  const [movieData, setMovieData] = useState<any>(null);
  const [castData, setCastData] = useState<any[]>([]);

  const getMovieDetails = async () => {
    try {
      const response = await fetch(movieDetails(movieId));
      const data = await response.json();
      setMovieData(data);
    } catch (error) {
      console.error('Error fetching movie details:', error);
    }
  };

  const getCastDetails = async () => {
    try {
      const response = await fetch(movieCastDetails(movieId));
      const data = await response.json();
      setCastData(data.cast || []);
    } catch (error) {
      console.error('Error fetching cast details:', error);
    }
  };

  useEffect(() => {
    getMovieDetails();
    getCastDetails();
  }, [movieId]);

  if (!movieData) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color={COLORS.Orange}  />
      </View>
    );
  }

  const genreText = movieData.genres?.map((g: any) => g.name) || [];

  // Convert runtime to hours and minutes
  const hours = Math.floor(movieData.runtime / 60);
  const minutes = movieData.runtime % 60;

  return (
    <ScrollView style={styles.container}>
      {/* Poster */}
      <View style={styles.posterContainer}>
        <Image
          source={{ uri: baseImagePath('w500', movieData.poster_path) }}
          style={styles.posterImage}
        />
        <LinearGradient
          colors={['rgba(0,0,0,0.6)', 'transparent']}
          style={styles.gradientOverlay}
        />
      </View>

      {/* Movie Info Section */}
      <View style={styles.infoContainer}>
        {/* Centered runtime */}
        <View style={styles.centerContainer}>
          <View style={styles.runtimeContainer}>
            <Icon name="clock-outline" size={16} color={COLORS.White} />
            <Text style={styles.runtimeText}>{` ${hours}h ${minutes}m`}</Text>
          </View>

          {/* Movie Title */}
          <Text style={styles.movieTitle}>{movieData.title}</Text>

          {/* Genres */}
          <View style={styles.genreContainer}>
            {genreText.map((genre: string) => (
              <View key={genre} style={styles.genreBadge}>
                <Text style={styles.genreText}>{genre}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Rating & Release Date */}
        <View style={styles.ratingRow}>
          <Icon name="star" size={18} color={COLORS.Yellow} />
          <Text style={styles.ratingText}>
            {movieData.vote_average} ({movieData.vote_count})
          </Text>
          <Text style={styles.releaseDate}>{movieData.release_date}</Text>
        </View>

        {/* Overview */}
        <Text style={styles.overviewText}>{movieData.overview}</Text>

        {/* Top Cast */}
        <Text style={styles.sectionTitle}>Top Cast</Text>
        <FlatList
          data={castData}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={item => item.cast_id.toString()}
          renderItem={({ item }) => (
            <View style={styles.castCard}>
              <Image
                source={{ uri: baseImagePath('w185', item.profile_path) }}
                style={styles.castImage}
              />
              <Text style={styles.castName} numberOfLines={1}>
                {item.original_name}
              </Text>
              <Text style={styles.castName} numberOfLines={1}>
                {item.character}
              </Text>
            </View>
          )}
        />
        <View>
          <TouchableOpacity style={styles.buttonBG} onPress={() => navigation.push('SeatBooking', {
            bgImage: baseImagePath('w780', movieData.backdrop_path),
            posterImage: baseImagePath('original', movieData.poster_path),
          })}>
            <Text style={styles.buttonText}>Select Seats</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.Black,
  },
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.Black,
  },
  posterContainer: {
    width: width,
    height: width * 1.5,
    position: 'relative',
  },
  posterImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  gradientOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 150,
  },
  infoContainer: {
    paddingHorizontal: SPACING.space_16,
    paddingTop: SPACING.space_16,
  },
  centerContainer: {
    alignItems: 'center', 
    marginBottom: SPACING.space_16,
  },
  runtimeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.space_4,
  },
  runtimeText: {
    color: COLORS.White,
    fontSize: 14,
    fontWeight: '500',
  },
  movieTitle: {
    color: COLORS.White,
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: SPACING.space_8,
    textAlign: 'center',
  },
  genreContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center', 
  },
  genreBadge: {
    borderWidth: 1,
    borderColor: COLORS.White,
    borderRadius: 12,
    paddingHorizontal: SPACING.space_8,
    paddingVertical: SPACING.space_4,
    marginRight: SPACING.space_8,
    marginBottom: SPACING.space_8,
  },
  genreText: {
    color: COLORS.White,
    fontSize: 12,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.space_16,
  },
  star: {
    color: 'gold',
    fontSize: 16,
    marginRight: 4,
  },
  ratingText: {
    color: COLORS.White,
    fontSize: 14,
    marginRight: SPACING.space_12,
  },
  releaseDate: {
    color: COLORS.White,
    fontSize: 14,
  },
  overviewText: {
    color: COLORS.White,
    fontSize: 14,
    marginBottom: SPACING.space_16,
  },
  sectionTitle: {
    color: COLORS.White,
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: SPACING.space_8,
  },
  castCard: {
    marginRight: SPACING.space_12,
    alignItems: 'center',
    width: 100,
    paddingVertical: SPACING.space_8,
  },
  castImage: {
    width: 80,
    height: 120,
    borderRadius: 8,
    marginBottom: SPACING.space_4,
  },
  castName: {
    color: COLORS.White,
    fontSize: 12,
    textAlign: 'center',
  },

  buttonBG: {
    alignItems: 'center',
    marginVertical: SPACING.space_24
  },
  buttonText: {
    borderRadius: BORDERRADIUS.radius_25 * 2,
    paddingHorizontal: SPACING.space_16,
    paddingVertical: SPACING.space_10,
    backgroundColor: COLORS.Orange,
    color: COLORS.White
  }
});

export default MovieDetailsScreen;
