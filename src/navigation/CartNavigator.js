import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {ROUTES} from '../constants';
import CartScreen from '../screens/CartScreen';
import CheckoutScreen from '../screens/CheckoutScreen';
import colors from '../theme/colors';

const Stack = createNativeStackNavigator();

const CartNavigator = () => (
  <Stack.Navigator
    screenOptions={{
      headerStyle: {backgroundColor: colors.background},
      headerShadowVisible: false,
      headerTitleStyle: {color: colors.text, fontWeight: '700'},
      contentStyle: {backgroundColor: colors.background},
    }}>
    <Stack.Screen name={ROUTES.CART} component={CartScreen} />
    <Stack.Screen name={ROUTES.CHECKOUT} component={CheckoutScreen} />
  </Stack.Navigator>
);

export default CartNavigator;
