import React from 'react';
import {Image, StyleSheet, Text, View} from 'react-native';
import {ROUTES} from '../../constants';
import colors from '../../theme/colors';
import spacing from '../../theme/spacing';
import Button from '../../components/Button';

const successImage = require('../../assets/images/order-success.png');

const OrderSuccessScreen = ({navigation}) => (
  <View style={styles.container}>
    <Image source={successImage} style={styles.image} />
    <Text style={styles.title}>Order placed</Text>
    <Text style={styles.message}>
      This mock checkout demonstrates the flow from cart review to order
      confirmation without processing a real payment.
    </Text>
    <Button
      title="Back to home"
      onPress={() => navigation.navigate(ROUTES.HOME)}
    />
    <Button
      title="View orders"
      variant="secondary"
      onPress={() => navigation.navigate(ROUTES.ORDERS)}
    />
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
  image: {
    height: 150,
    resizeMode: 'contain',
    width: 150,
  },
  title: {
    color: colors.text,
    fontSize: 26,
    fontWeight: '800',
  },
  message: {
    color: colors.mutedText,
    fontSize: 15,
    lineHeight: 22,
    textAlign: 'center',
  },
});

export default OrderSuccessScreen;
