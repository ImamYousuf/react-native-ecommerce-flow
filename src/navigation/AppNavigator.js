import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {ROUTES} from '../constants';
import HomeScreen from '../screens/HomeScreen';
import ProductListScreen from '../screens/ProductListScreen';
import ProductDetailsScreen from '../screens/ProductDetailsScreen';
import CartNavigator from './CartNavigator';
import OrderSuccessScreen from '../screens/OrderSuccessScreen';
import OrdersScreen from '../screens/OrdersScreen';
import ProfileScreen from '../screens/ProfileScreen';
import colors from '../theme/colors';

const Stack = createNativeStackNavigator();

const AppNavigator = () => (
  <Stack.Navigator
    screenOptions={{
      headerStyle: {backgroundColor: colors.background},
      headerShadowVisible: false,
      headerTitleStyle: {color: colors.text, fontWeight: '700'},
      contentStyle: {backgroundColor: colors.background},
    }}>
    <Stack.Screen
      name={ROUTES.HOME}
      component={HomeScreen}
      options={{headerShown: false}}
    />
    <Stack.Screen
      name={ROUTES.PRODUCT_LIST}
      component={ProductListScreen}
      options={{title: 'Products'}}
    />
    <Stack.Screen
      name={ROUTES.PRODUCT_DETAILS}
      component={ProductDetailsScreen}
      options={{title: 'Product Details'}}
    />
    <Stack.Screen
      name={ROUTES.CART}
      component={CartNavigator}
      options={{headerShown: false}}
    />
    <Stack.Screen
      name={ROUTES.ORDER_SUCCESS}
      component={OrderSuccessScreen}
      options={{headerShown: false}}
    />
    <Stack.Screen name={ROUTES.ORDERS} component={OrdersScreen} />
    <Stack.Screen name={ROUTES.PROFILE} component={ProfileScreen} />
  </Stack.Navigator>
);

export default AppNavigator;
