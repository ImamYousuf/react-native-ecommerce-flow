import React from 'react';
import {Image, Pressable, StyleSheet, Text, View} from 'react-native';
import colors from '../../theme/colors';
import spacing from '../../theme/spacing';

const cartIcon = require('../../assets/icons/cart.png');

const Header = ({title, cartCount = 0, onCartPress}) => (
  <View style={styles.container}>
    <View>
      <Text style={styles.eyebrow}>Shop Showcase</Text>
      <Text style={styles.title}>{title}</Text>
    </View>
    {onCartPress ? (
      <Pressable accessibilityRole="button" onPress={onCartPress} style={styles.cart}>
        <Image source={cartIcon} style={styles.icon} />
        {cartCount > 0 ? (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{cartCount}</Text>
          </View>
        ) : null}
      </Pressable>
    ) : null}
  </View>
);

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
  },
  eyebrow: {
    color: colors.mutedText,
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  title: {
    color: colors.text,
    fontSize: 24,
    fontWeight: '800',
  },
  cart: {
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: 8,
    borderWidth: 1,
    height: 44,
    justifyContent: 'center',
    width: 44,
  },
  icon: {
    height: 22,
    tintColor: colors.primary,
    width: 22,
  },
  badge: {
    alignItems: 'center',
    backgroundColor: colors.accent,
    borderRadius: 9,
    minWidth: 18,
    paddingHorizontal: 5,
    position: 'absolute',
    right: -4,
    top: -5,
  },
  badgeText: {
    color: colors.white,
    fontSize: 11,
    fontWeight: '800',
  },
});

export default Header;
