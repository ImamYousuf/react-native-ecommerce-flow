import React from 'react';
import {StyleSheet, Text} from 'react-native';
import colors from '../../theme/colors';
import {formatCurrency} from '../../utils/currencyFormatter';

const PriceText = ({amount, size = 'regular'}) => (
  <Text style={[styles.price, size === 'large' && styles.large]}>
    {formatCurrency(amount)}
  </Text>
);

const styles = StyleSheet.create({
  price: {
    color: colors.primary,
    fontSize: 16,
    fontWeight: '700',
  },
  large: {
    fontSize: 24,
  },
});

export default PriceText;
