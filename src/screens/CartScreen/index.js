import React from 'react';
import {FlatList, StyleSheet, Text, View} from 'react-native';
import {ROUTES} from '../../constants';
import {useCart} from '../../hooks/useCart';
import colors from '../../theme/colors';
import spacing from '../../theme/spacing';
import Button from '../../components/Button';
import CartItem from '../../components/CartItem';
import EmptyState from '../../components/EmptyState';
import PriceText from '../../components/PriceText';

const emptyCartImage = require('../../assets/images/empty-cart.png');

const CartScreen = ({navigation}) => {
  const {items, subtotal, updateItemQuantity, removeItem} = useCart();

  return (
    <View style={styles.container}>
      <FlatList
        data={items}
        keyExtractor={item => item.product.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <EmptyState
            image={emptyCartImage}
            title="Your cart is empty"
            message="Add products to build an order summary and continue checkout."
            actionLabel="Browse products"
            onAction={() => navigation.getParent()?.navigate(ROUTES.PRODUCT_LIST)}
          />
        }
        renderItem={({item}) => (
          <CartItem
            item={item}
            onIncrease={() =>
              updateItemQuantity(item.product.id, item.quantity + 1)
            }
            onDecrease={() =>
              item.quantity === 1
                ? removeItem(item.product.id)
                : updateItemQuantity(item.product.id, item.quantity - 1)
            }
            onRemove={() => removeItem(item.product.id)}
          />
        )}
      />
      {items.length > 0 ? (
        <View style={styles.summary}>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Subtotal</Text>
            <PriceText amount={subtotal} />
          </View>
          <Button
            title="Continue to checkout"
            onPress={() => navigation.navigate(ROUTES.CHECKOUT)}
          />
        </View>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  list: {
    gap: spacing.md,
    padding: spacing.md,
  },
  summary: {
    backgroundColor: colors.surface,
    borderTopColor: colors.border,
    borderTopWidth: 1,
    gap: spacing.md,
    padding: spacing.md,
  },
  summaryRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  summaryLabel: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '700',
  },
});

export default CartScreen;
