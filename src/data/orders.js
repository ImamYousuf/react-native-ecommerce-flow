import {subDays} from 'date-fns';
import products from './products';

const orders = [
  {
    id: 'ORD-1042',
    createdAt: subDays(new Date(), 3).toISOString(),
    status: 'Delivered',
    total: 140,
    items: [
      {product: products[0], quantity: 1},
      {product: products[1], quantity: 1},
    ],
  },
  {
    id: 'ORD-1037',
    createdAt: subDays(new Date(), 12).toISOString(),
    status: 'Processing',
    total: 74,
    items: [
      {product: products[2], quantity: 1},
      {product: products[5], quantity: 1},
    ],
  },
];

export default orders;
