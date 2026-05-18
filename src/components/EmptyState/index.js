import React from 'react';
import {Image, StyleSheet, Text, View} from 'react-native';
import colors from '../../theme/colors';
import spacing from '../../theme/spacing';
import Button from '../Button';

const EmptyState = ({image, title, message, actionLabel, onAction}) => (
  <View style={styles.container}>
    {image ? <Image source={image} style={styles.image} /> : null}
    <Text style={styles.title}>{title}</Text>
    {message ? <Text style={styles.message}>{message}</Text> : null}
    {actionLabel ? (
      <Button title={actionLabel} onPress={onAction} variant="secondary" />
    ) : null}
  </View>
);

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: spacing.md,
    justifyContent: 'center',
    padding: spacing.xl,
  },
  image: {
    height: 120,
    resizeMode: 'contain',
    width: 120,
  },
  title: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
  },
  message: {
    color: colors.mutedText,
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
  },
});

export default EmptyState;
