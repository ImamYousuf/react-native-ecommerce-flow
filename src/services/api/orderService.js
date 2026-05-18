import {apiClient} from './apiClient';

export const orderService = {
  createOrder: orderPayload => apiClient.post('/orders', orderPayload),
  getOrders: () => apiClient.get('/orders'),
};
