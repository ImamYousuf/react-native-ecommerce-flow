import React from 'react';
import {Image, ScrollView, StyleSheet, Text, View} from 'react-native';
import products from '../../data/products';
import {ROUTES} from '../../constants';
import {useCart} from '../../hooks/useCart';
import colors from '../../theme/colors';
import spacing from '../../theme/spacing';
import Button from '../../components/Button';
import PriceText from '../../components/PriceText';

const ProductDetailsScreen = ({route, navigation}) => {
  const {addItem} = useCart();
  const product = products.find(item => item.id === route.params?.productId);

  if (!product) {
    return (
      <View style={styles.empty}>
        <Text style={styles.title}>Product not found</Text>
      </View>
    );
  }

  const handleAddToCart = () => {
    addItem(product);
    navigation.navigate(ROUTES.CART);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={product.image} style={styles.image} />
      <View style={styles.content}>
        <Text style={styles.title}>{product.name}</Text>
        <Text style={styles.meta}>Rating {product.rating}</Text>
        <PriceText amount={product.price} size="large" />
        <Text style={styles.description}>{product.description}</Text>
        <Button title="Add to cart" onPress={handleAddToCart} />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingBottom: spacing.xl,
  },
  image: {
    backgroundColor: colors.surfaceAlt,
    height: 320,
    resizeMode: 'cover',
    width: '100%',
  },
  content: {
    gap: spacing.md,
    padding: spacing.md,
  },
  title: {
    color: colors.text,
    fontSize: 26,
    fontWeight: '800',
  },
  meta: {
    color: colors.mutedText,
    fontSize: 14,
  },
  description: {
    color: colors.mutedText,
    fontSize: 15,
    lineHeight: 23,
  },
  empty: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
    padding: spacing.xl,
  },
});

export default ProductDetailsScreen;
