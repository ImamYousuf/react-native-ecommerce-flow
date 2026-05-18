import React from 'react';
import {FlatList, StyleSheet, Text, View} from 'react-native';
import {format} from 'date-fns';
import orders from '../../data/orders';
import colors from '../../theme/colors';
import spacing from '../../theme/spacing';
import PriceText from '../../components/PriceText';

const OrdersScreen = () => (
  <FlatList
    data={orders}
    keyExtractor={item => item.id}
    contentContainerStyle={styles.list}
    renderItem={({item}) => (
      <View style={styles.card}>
        <View style={styles.row}>
          <View>
            <Text style={styles.orderId}>{item.id}</Text>
            <Text style={styles.date}>
              {format(new Date(item.createdAt), 'MMM d, yyyy')}
            </Text>
          </View>
          <View style={styles.statusBadge}>
            <Text style={styles.status}>{item.status}</Text>
          </View>
        </View>
        <Text style={styles.items}>{item.items.length} items</Text>
        <View style={styles.row}>
          <Text style={styles.totalLabel}>Total</Text>
          <PriceText amount={item.total} />
        </View>
      </View>
    )}
  />
);

const styles = StyleSheet.create({
  list: {
    gap: spacing.md,
    padding: spacing.md,
  },
  card: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: 8,
    borderWidth: 1,
    gap: spacing.md,
    padding: spacing.md,
  },
  row: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  orderId: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '800',
  },
  date: {
    color: colors.mutedText,
    fontSize: 13,
  },
  statusBadge: {
    backgroundColor: colors.surfaceAlt,
    borderRadius: 8,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
  status: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: '800',
  },
  items: {
    color: colors.mutedText,
  },
  totalLabel: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '700',
  },
});

export default OrdersScreen;
