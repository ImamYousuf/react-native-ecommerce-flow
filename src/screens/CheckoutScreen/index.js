import React, {useMemo, useState} from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {PAYMENT_METHODS, ROUTES} from '../../constants';
import {useCart} from '../../hooks/useCart';
import colors from '../../theme/colors';
import spacing from '../../theme/spacing';
import {validateCheckoutForm} from '../../utils/validators';
import Button from '../../components/Button';
import Input from '../../components/Input';
import PriceText from '../../components/PriceText';

const CheckoutScreen = ({navigation}) => {
  const {items, subtotal, clear} = useCart();
  const [values, setValues] = useState({
    fullName: '',
    email: '',
    address: '',
    city: '',
    paymentMethod: PAYMENT_METHODS[0].id,
  });
  const [errors, setErrors] = useState({});

  const deliveryFee = items.length ? 8 : 0;
  const total = useMemo(() => subtotal + deliveryFee, [subtotal, deliveryFee]);

  const updateField = (field, value) => {
    setValues(current => ({...current, [field]: value}));
    setErrors(current => ({...current, [field]: undefined}));
  };

  const placeOrder = () => {
    const nextErrors = validateCheckoutForm(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length) {
      return;
    }

    clear();
    navigation.getParent()?.navigate(ROUTES.ORDER_SUCCESS);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.section}>
        <Text style={styles.heading}>Delivery address</Text>
        <Input
          label="Full name"
          value={values.fullName}
          error={errors.fullName}
          onChangeText={value => updateField('fullName', value)}
        />
        <Input
          label="Email"
          value={values.email}
          error={errors.email}
          keyboardType="email-address"
          autoCapitalize="none"
          onChangeText={value => updateField('email', value)}
        />
        <Input
          label="Address"
          value={values.address}
          error={errors.address}
          onChangeText={value => updateField('address', value)}
        />
        <Input
          label="City"
          value={values.city}
          error={errors.city}
          onChangeText={value => updateField('city', value)}
        />
      </View>
      <View style={styles.section}>
        <Text style={styles.heading}>Payment method</Text>
        {PAYMENT_METHODS.map(method => {
          const isSelected = values.paymentMethod === method.id;

          return (
            <Button
              key={method.id}
              title={method.label}
              variant={isSelected ? 'primary' : 'secondary'}
              onPress={() => updateField('paymentMethod', method.id)}
            />
          );
        })}
      </View>
      <View style={styles.section}>
        <Text style={styles.heading}>Order summary</Text>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryText}>Items</Text>
          <Text style={styles.summaryText}>{items.length}</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryText}>Delivery</Text>
          <PriceText amount={deliveryFee} />
        </View>
        <View style={styles.summaryRow}>
          <Text style={styles.totalText}>Total</Text>
          <PriceText amount={total} size="large" />
        </View>
      </View>
      <Button title="Place order" disabled={!items.length} onPress={placeOrder} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: spacing.md,
    padding: spacing.md,
    paddingBottom: spacing.xl,
  },
  section: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: 8,
    borderWidth: 1,
    gap: spacing.md,
    padding: spacing.md,
  },
  heading: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '800',
  },
  summaryRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  summaryText: {
    color: colors.mutedText,
    fontSize: 15,
  },
  totalText: {
    color: colors.text,
    fontSize: 17,
    fontWeight: '800',
  },
});

export default CheckoutScreen;
