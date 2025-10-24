import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';
import { TextInput } from 'react-native-paper';
import { COLORS, SPACING } from '../theme/theme';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const InputHeader = ({ searchFunction }: any) => {
  const [searchText, setSearchText] = useState<string>('');

  const handleChange = (text: string) => {
    setSearchText(text);
    searchFunction(text); 
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <View style={styles.inputContainer}>
        <TextInput
          mode="outlined"
          value={searchText}
          onChangeText={handleChange} // call on every change
          placeholder="Search movies..."
          placeholderTextColor={COLORS.WhiteRGBA50}
          activeOutlineColor={COLORS.Orange}
          right={
            <TextInput.Icon
              icon={() => <Icon name="magnify" size={24} color={COLORS.Orange} />}
            />
          }
          style={styles.textInput}
          textColor={COLORS.White}
        />
      </View>
    </TouchableWithoutFeedback>
  );
};

const styles = StyleSheet.create({
  inputContainer: {
    paddingHorizontal: SPACING.space_24,
    paddingVertical: SPACING.space_8,
  },
  textInput: {
    backgroundColor: COLORS.Black,
    borderRadius: SPACING.space_26,
  },
});

export default InputHeader;
