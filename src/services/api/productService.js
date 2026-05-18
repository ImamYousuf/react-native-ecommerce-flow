import {apiClient} from './apiClient';

export const productService = {
  getProducts: () => apiClient.get('/products'),
  getProductById: productId => apiClient.get(`/products/${productId}`),
};
