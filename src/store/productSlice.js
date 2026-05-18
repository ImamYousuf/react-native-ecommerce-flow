import {createSlice} from '@reduxjs/toolkit';
import products from '../data/products';

const initialState = {
  products,
  selectedCategoryId: 'all',
  searchTerm: '',
  isLoading: false,
};

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setSelectedCategory: (state, action) => {
      state.selectedCategoryId = action.payload;
    },
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
    },
    setProductsLoading: (state, action) => {
      state.isLoading = action.payload;
    },
  },
});

export const {setSelectedCategory, setSearchTerm, setProductsLoading} =
  productSlice.actions;

export const selectProducts = state => state.products.products;
export const selectFeaturedProducts = state =>
  state.products.products.filter(product => product.featured);
export const selectFilteredProducts = state => {
  const {products: productList, selectedCategoryId, searchTerm} = state.products;
  const normalizedSearch = searchTerm.trim().toLowerCase();

  return productList.filter(product => {
    const matchesCategory =
      selectedCategoryId === 'all' || product.categoryId === selectedCategoryId;
    const matchesSearch =
      !normalizedSearch || product.name.toLowerCase().includes(normalizedSearch);

    return matchesCategory && matchesSearch;
  });
};

export default productSlice.reducer;
