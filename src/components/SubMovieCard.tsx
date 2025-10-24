import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import React from 'react';
import { BORDERRADIUS, COLORS, FONTSIZE, SPACING } from '../theme/theme';

const SubMovieCard = ({
  title,
  imagePath,
  cardWidth,
  shouldMarginatedAtEnd,
  isFirst,
  cardFunction,
  isLast,
  shouldMarginatedAround,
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
        <Text numberOfLines={1} style={styles.title}>
          {title}
        </Text>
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
    fontSize: FONTSIZE.size_14,
    textAlign: 'center',
    paddingVertical: SPACING.space_10,
  },
});

export default SubMovieCard;
