import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
import { COLORS, FONTFAMILY, FONTSIZE, SPACING } from '../theme/theme'

const CategoryHeader = ({title}: any) => {
  return (
      <Text style={styles.text}>{title}</Text>
  )
}

const styles = StyleSheet.create({
    text: {
        fontFamily: FONTFAMILY.poppins_semibold,
        fontSize: FONTSIZE.size_20,
        color: COLORS.White,
        paddingHorizontal: SPACING.space_30,
        paddingVertical: SPACING.space_28
    }
})

export default CategoryHeader