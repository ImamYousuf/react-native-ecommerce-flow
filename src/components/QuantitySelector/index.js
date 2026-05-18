import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import colors from '../../theme/colors';

const QuantitySelector = ({quantity, onDecrease, onIncrease}) => (
  <View style={styles.container}>
    <Pressable accessibilityRole="button" onPress={onDecrease} style={styles.step}>
      <Text style={styles.symbol}>-</Text>
    </Pressable>
    <Text style={styles.value}>{quantity}</Text>
    <Pressable accessibilityRole="button" onPress={onIncrease} style={styles.step}>
      <Text style={styles.symbol}>+</Text>
    </Pressable>
  </View>
);

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    borderColor: colors.border,
    borderRadius: 8,
    borderWidth: 1,
    flexDirection: 'row',
    height: 36,
  },
  step: {
    alignItems: 'center',
    height: 34,
    justifyContent: 'center',
    width: 36,
  },
  symbol: {
    color: colors.primary,
    fontSize: 18,
    fontWeight: '700',
  },
  value: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '700',
    minWidth: 28,
    textAlign: 'center',
  },
});

export default QuantitySelector;
