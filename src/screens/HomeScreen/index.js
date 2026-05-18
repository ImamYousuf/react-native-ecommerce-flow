import React from 'react';
import {FlatList, Pressable, ScrollView, StyleSheet, Text, View} from 'react-native';
import categories from '../../data/categories';
import {ROUTES} from '../../constants';
import {useCart} from '../../hooks/useCart';
import {useProducts} from '../../hooks/useProducts';
import colors from '../../theme/colors';
import spacing from '../../theme/spacing';
import Header from '../../components/Header';
import ProductCard from '../../components/ProductCard';
import SearchBar from '../../components/SearchBar';
import Button from '../../components/Button';

const HomeScreen = ({navigation}) => {
  const cart = useCart();
  const {featuredProducts, searchTerm, setSearch, setCategory} = useProducts();

  const openCategory = categoryId => {
    setCategory(categoryId);
    navigation.navigate(ROUTES.PRODUCT_LIST);
  };

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Header
        title="Discover products"
        cartCount={cart.count}
        onCartPress={() => navigation.navigate(ROUTES.CART)}
      />
      <View style={styles.section}>
        <SearchBar
          value={searchTerm}
          onChangeText={setSearch}
          placeholder="Search the catalog"
        />
      </View>
      <View style={styles.hero}>
        <Text style={styles.heroTitle}>Reusable mobile commerce flow</Text>
        <Text style={styles.heroCopy}>
          Mock products, stateful cart logic, checkout screens, and API-ready
          service boundaries.
        </Text>
        <Button
          title="Browse products"
          onPress={() => navigation.navigate(ROUTES.PRODUCT_LIST)}
        />
        <View style={styles.quickActions}>
          <View style={styles.quickAction}>
            <Button
              title="Orders"
              variant="secondary"
              onPress={() => navigation.navigate(ROUTES.ORDERS)}
            />
          </View>
          <View style={styles.quickAction}>
            <Button
              title="Profile"
              variant="secondary"
              onPress={() => navigation.navigate(ROUTES.PROFILE)}
            />
          </View>
        </View>
      </View>
      <View style={styles.sectionHeader}>
        <Text style={styles.heading}>Categories</Text>
      </View>
      <FlatList
        horizontal
        data={categories}
        keyExtractor={item => item.id}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoryList}
        renderItem={({item}) => (
          <Pressable onPress={() => openCategory(item.id)} style={styles.categoryPill}>
            <Text style={styles.categoryText}>{item.name}</Text>
          </Pressable>
        )}
      />
      <View style={styles.sectionHeader}>
        <Text style={styles.heading}>Featured products</Text>
        <Pressable onPress={() => navigation.navigate(ROUTES.PRODUCT_LIST)}>
          <Text style={styles.link}>View all</Text>
        </Pressable>
      </View>
      <View style={styles.grid}>
        {featuredProducts.map(product => (
          <View key={product.id} style={styles.productCell}>
            <ProductCard
              product={product}
              onPress={() =>
                navigation.navigate(ROUTES.PRODUCT_DETAILS, {productId: product.id})
              }
              onAddToCart={cart.addItem}
            />
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  content: {
    paddingBottom: spacing.xl,
  },
  section: {
    paddingHorizontal: spacing.md,
  },
  hero: {
    backgroundColor: colors.primary,
    gap: spacing.md,
    margin: spacing.md,
    padding: spacing.lg,
    borderRadius: 8,
  },
  heroTitle: {
    color: colors.white,
    fontSize: 24,
    fontWeight: '800',
  },
  heroCopy: {
    color: colors.white,
    fontSize: 14,
    lineHeight: 20,
    opacity: 0.9,
  },
  quickActions: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  quickAction: {
    flex: 1,
  },
  sectionHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
  },
  heading: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '800',
  },
  link: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: '700',
  },
  categoryList: {
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
  },
  categoryPill: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: 8,
    borderWidth: 1,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  categoryText: {
    color: colors.text,
    fontWeight: '700',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
    paddingHorizontal: spacing.md,
  },
  productCell: {
    width: '47.8%',
  },
});

export default HomeScreen;
