import React from 'react';
import {Image, Pressable, StyleSheet, Text, View} from 'react-native';
import colors from '../../theme/colors';
import spacing from '../../theme/spacing';
import PriceText from '../PriceText';
import QuantitySelector from '../QuantitySelector';

const CartItem = ({item, onIncrease, onDecrease, onRemove}) => (
  <View style={styles.container}>
    <Image source={item.product.image} style={styles.image} />
    <View style={styles.details}>
      <Text numberOfLines={2} style={styles.name}>
        {item.product.name}
      </Text>
      <PriceText amount={item.product.price} />
      <View style={styles.actions}>
        <QuantitySelector
          quantity={item.quantity}
          onDecrease={onDecrease}
          onIncrease={onIncrease}
        />
        <Pressable accessibilityRole="button" onPress={onRemove}>
          <Text style={styles.remove}>Remove</Text>
        </Pressable>
      </View>
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: 8,
    borderWidth: 1,
    flexDirection: 'row',
    gap: spacing.md,
    padding: spacing.md,
  },
  image: {
    backgroundColor: colors.surfaceAlt,
    borderRadius: 8,
    height: 92,
    resizeMode: 'cover',
    width: 92,
  },
  details: {
    flex: 1,
    gap: spacing.xs,
  },
  name: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '700',
  },
  actions: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.sm,
  },
  remove: {
    color: colors.danger,
    fontSize: 13,
    fontWeight: '700',
  },
});

export default CartItem;
