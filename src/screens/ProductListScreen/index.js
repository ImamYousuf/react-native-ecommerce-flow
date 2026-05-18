import React from 'react';
import {FlatList, Pressable, StyleSheet, Text, View} from 'react-native';
import categories from '../../data/categories';
import {ROUTES} from '../../constants';
import {useCart} from '../../hooks/useCart';
import {useProducts} from '../../hooks/useProducts';
import colors from '../../theme/colors';
import spacing from '../../theme/spacing';
import EmptyState from '../../components/EmptyState';
import Loader from '../../components/Loader';
import ProductCard from '../../components/ProductCard';
import SearchBar from '../../components/SearchBar';

const ProductListScreen = ({navigation}) => {
  const cart = useCart();
  const {
    products,
    selectedCategoryId,
    searchTerm,
    isLoading,
    setCategory,
    setSearch,
  } = useProducts();

  if (isLoading) {
    return <Loader />;
  }

  return (
    <View style={styles.container}>
      <SearchBar value={searchTerm} onChangeText={setSearch} />
      <FlatList
        horizontal
        data={categories}
        keyExtractor={item => item.id}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filters}
        renderItem={({item}) => {
          const isActive = selectedCategoryId === item.id;

          return (
            <Pressable
              onPress={() => setCategory(item.id)}
              style={[styles.filter, isActive && styles.activeFilter]}>
              <Text style={[styles.filterText, isActive && styles.activeFilterText]}>
                {item.name}
              </Text>
            </Pressable>
          );
        }}
      />
      <FlatList
        data={products}
        keyExtractor={item => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.productList}
        ListEmptyComponent={
          <EmptyState
            title="No products found"
            message="Try adjusting the search term or category filter."
          />
        }
        renderItem={({item}) => (
          <View style={styles.cardWrap}>
            <ProductCard
              product={item}
              onPress={() =>
                navigation.navigate(ROUTES.PRODUCT_DETAILS, {productId: item.id})
              }
              onAddToCart={cart.addItem}
            />
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: spacing.md,
  },
  filters: {
    gap: spacing.sm,
    paddingVertical: spacing.md,
  },
  filter: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: 8,
    borderWidth: 1,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  activeFilter: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  filterText: {
    color: colors.text,
    fontWeight: '700',
  },
  activeFilterText: {
    color: colors.white,
  },
  productList: {
    gap: spacing.md,
    paddingBottom: spacing.xl,
  },
  row: {
    gap: spacing.md,
  },
  cardWrap: {
    flex: 1,
  },
});

export default ProductListScreen;
