import React from 'react';
import {Image, StyleSheet, Text, View} from 'react-native';
import colors from '../../theme/colors';
import spacing from '../../theme/spacing';
import Button from '../../components/Button';

const profileIcon = require('../../assets/icons/profile.png');

const ProfileScreen = () => (
  <View style={styles.container}>
    <Image source={profileIcon} style={styles.avatar} />
    <Text style={styles.title}>Guest customer</Text>
    <Text style={styles.message}>
      Profile, saved addresses, and account preferences are represented as
      placeholders for portfolio review.
    </Text>
    <Button title="Edit profile" variant="secondary" disabled />
  </View>
);

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    flex: 1,
    gap: spacing.md,
    justifyContent: 'center',
    padding: spacing.xl,
  },
  avatar: {
    height: 96,
    tintColor: colors.primary,
    width: 96,
  },
  title: {
    color: colors.text,
    fontSize: 24,
    fontWeight: '800',
  },
  message: {
    color: colors.mutedText,
    fontSize: 15,
    lineHeight: 22,
    textAlign: 'center',
  },
});

export default ProfileScreen;
