import React from 'react';
import {ActivityIndicator, Pressable, StyleSheet, Text} from 'react-native';
import colors from '../../theme/colors';
import spacing from '../../theme/spacing';

const Button = ({title, onPress, variant = 'primary', loading, disabled}) => {
  const isSecondary = variant === 'secondary';
  const buttonStyle = [
    styles.button,
    isSecondary ? styles.secondary : styles.primary,
    (disabled || loading) && styles.disabled,
  ];

  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled || loading}
      onPress={onPress}
      style={({pressed}) => [buttonStyle, pressed && styles.pressed]}>
      {loading ? (
        <ActivityIndicator color={isSecondary ? colors.primary : colors.white} />
      ) : (
        <Text style={[styles.text, isSecondary && styles.secondaryText]}>
          {title}
        </Text>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    borderRadius: 8,
    minHeight: 48,
    justifyContent: 'center',
    paddingHorizontal: spacing.md,
  },
  primary: {
    backgroundColor: colors.primary,
  },
  secondary: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
  },
  disabled: {
    opacity: 0.55,
  },
  pressed: {
    opacity: 0.85,
  },
  text: {
    color: colors.white,
    fontSize: 15,
    fontWeight: '700',
  },
  secondaryText: {
    color: colors.primary,
  },
});

export default Button;
