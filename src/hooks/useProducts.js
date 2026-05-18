import {useDispatch, useSelector} from 'react-redux';
import {
  selectFeaturedProducts,
  selectFilteredProducts,
  setSearchTerm,
  setSelectedCategory,
} from '../store/productSlice';

export const useProducts = () => {
  const dispatch = useDispatch();
  const products = useSelector(selectFilteredProducts);
  const featuredProducts = useSelector(selectFeaturedProducts);
  const {selectedCategoryId, searchTerm, isLoading} = useSelector(
    state => state.products,
  );

  return {
    products,
    featuredProducts,
    selectedCategoryId,
    searchTerm,
    isLoading,
    setCategory: categoryId => dispatch(setSelectedCategory(categoryId)),
    setSearch: value => dispatch(setSearchTerm(value)),
  };
};
