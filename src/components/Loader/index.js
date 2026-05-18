import React from 'react';
import {ActivityIndicator, StyleSheet, View} from 'react-native';
import colors from '../../theme/colors';
import spacing from '../../theme/spacing';

const Loader = () => (
  <View style={styles.container}>
    <ActivityIndicator color={colors.primary} size="large" />
  </View>
);

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
  },
});

export default Loader;
