import React from 'react';
import {Image, Pressable, StyleSheet, Text, View} from 'react-native';
import colors from '../../theme/colors';
import spacing from '../../theme/spacing';
import PriceText from '../PriceText';

const ProductCard = ({product, onPress, onAddToCart}) => (
  <Pressable
    accessibilityRole="button"
    onPress={() => onPress?.(product)}
    style={({pressed}) => [styles.card, pressed && styles.pressed]}>
    <Image source={product.image} style={styles.image} />
    <View style={styles.content}>
      <Text numberOfLines={2} style={styles.name}>
        {product.name}
      </Text>
      <Text style={styles.meta}>Rating {product.rating}</Text>
      <View style={styles.footer}>
        <PriceText amount={product.price} />
        <Pressable
          accessibilityRole="button"
          onPress={() => onAddToCart?.(product)}
          style={styles.addButton}>
          <Text style={styles.addText}>Add</Text>
        </Pressable>
      </View>
    </View>
  </Pressable>
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: 8,
    borderWidth: 1,
    flex: 1,
    overflow: 'hidden',
  },
  pressed: {
    opacity: 0.9,
  },
  image: {
    backgroundColor: colors.surfaceAlt,
    height: 132,
    resizeMode: 'cover',
    width: '100%',
  },
  content: {
    gap: spacing.xs,
    padding: spacing.md,
  },
  name: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '700',
    minHeight: 38,
  },
  meta: {
    color: colors.mutedText,
    fontSize: 12,
  },
  footer: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.sm,
  },
  addButton: {
    backgroundColor: colors.primary,
    borderRadius: 8,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  addText: {
    color: colors.white,
    fontSize: 13,
    fontWeight: '700',
  },
});

export default ProductCard;
