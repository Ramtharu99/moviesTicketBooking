import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import React from 'react';
import {
  BORDERRADIUS,
  COLORS,
  FONTFAMILY,
  FONTSIZE,
  SPACING,
} from '../theme/theme';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const genres: any = {
  28: 'Action',
  12: 'Adventure',
  16: 'Animation',
  35: 'Comedy',
  80: 'Crime',
  99: 'Documentary',
  18: 'Drama',
  10751: 'Family',
  14: 'Fantasy',
  36: 'History',
  27: 'Horror',
  10402: 'Music',
  9648: 'Mystery',
  10749: 'Romance',
  878: 'Science Fiction',
  10770: 'TV Movie',
  53: 'Thriller',
  10752: 'War',
  37: 'Western',
};

const MovieCard = ({
  title,
  imagePath,
  cardWidth,
  shouldMarginatedAtEnd,
  isFirst,
  cardFunction,
  isLast,
  shouldMarginatedAround,
  vote_average,
  vote_count,
  genre,
}: any) => {
  return (
    <TouchableOpacity onPress={() => cardFunction()}>
      <View
        style={[
          styles.container,
          shouldMarginatedAtEnd
            ? isFirst
              ? { marginLeft: SPACING.space_36 }
              : isLast
              ? { marginRight: SPACING.space_36 }
              : {}
            : {},
          shouldMarginatedAround ? { margin: SPACING.space_12 } : {},
          { maxWidth: cardWidth },
        ]}
      >
        <Image
          source={{ uri: imagePath }}
          style={[styles.cardImmage, { width: cardWidth }]}
        />

        <View>
          <View style={styles.rateContainer}>
            <Icon name="star" size={20} color={COLORS.Yellow} />
            <Text style={styles.voteText}>
              {vote_average} ({vote_count})
            </Text>
          </View>
          <Text numberOfLines={1} style={styles.title}>
            {title}
          </Text>
          <View style={styles.genreContainer}>
            {genre.map((item: any) => (
              <View key={item} style={styles.genreBox}>
                <Text style={styles.genreText}>{genres[item]}</Text>
              </View>
            ))}
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.Black,
  },
  cardImmage: {
    aspectRatio: 2 / 3,
    borderRadius: BORDERRADIUS.radius_20,
  },
  title: {
    color: COLORS.White,
    fontSize: FONTSIZE.size_24,
    textAlign: 'center',
    paddingVertical: SPACING.space_10,
  },
  rateContainer: {
    flexDirection: 'row',
    gap: SPACING.space_10,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: SPACING.space_10,
  },
  voteText: {
    fontSize: FONTSIZE.size_14,
    color: COLORS.White,
    fontFamily: FONTFAMILY.poppins_semibold,
  },
  genreContainer: {
    flexDirection: 'row',
    gap: SPACING.space_10,
    flexWrap: 'wrap',
    justifyContent: 'center',
    flex: 1,
  },
  genreBox: {
    borderColor: COLORS.WhiteRGBA50,
    borderWidth: 1,
    borderRadius: BORDERRADIUS.radius_20,
    paddingHorizontal: SPACING.space_10,
    paddingVertical: SPACING.space_4,
  },
  genreText: {
    color: COLORS.WhiteRGBA50,
    fontSize: FONTSIZE.size_14,
  }
});

export default MovieCard;
