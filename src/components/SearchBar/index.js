import React from 'react';
import {Image, StyleSheet, TextInput, View} from 'react-native';
import colors from '../../theme/colors';
import spacing from '../../theme/spacing';

const searchIcon = require('../../assets/icons/search.png');

const SearchBar = ({value, onChangeText, placeholder = 'Search products'}) => (
  <View style={styles.container}>
    <Image source={searchIcon} style={styles.icon} />
    <TextInput
      placeholder={placeholder}
      placeholderTextColor={colors.mutedText}
      value={value}
      onChangeText={onChangeText}
      style={styles.input}
    />
  </View>
);

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: 8,
    borderWidth: 1,
    flexDirection: 'row',
    minHeight: 48,
    paddingHorizontal: spacing.md,
  },
  icon: {
    height: 18,
    marginRight: spacing.sm,
    tintColor: colors.mutedText,
    width: 18,
  },
  input: {
    color: colors.text,
    flex: 1,
    fontSize: 15,
  },
});

export default SearchBar;
