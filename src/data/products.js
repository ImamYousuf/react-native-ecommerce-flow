const placeholderImage = require('../assets/images/product-placeholder.png');

const products = [
  {
    id: 'prod-001',
    name: 'Everyday Canvas Tote',
    categoryId: 'bags',
    price: 48,
    rating: 4.8,
    image: placeholderImage,
    featured: true,
    description:
      'A durable canvas tote with structured handles, interior pocketing, and a minimal everyday profile.',
  },
  {
    id: 'prod-002',
    name: 'Minimal Running Sneaker',
    categoryId: 'footwear',
    price: 92,
    rating: 4.6,
    image: placeholderImage,
    featured: true,
    description:
      'Lightweight trainers built for daily movement with breathable mesh and cushioned support.',
  },
  {
    id: 'prod-003',
    name: 'Stainless Travel Bottle',
    categoryId: 'accessories',
    price: 34,
    rating: 4.7,
    image: placeholderImage,
    featured: true,
    description:
      'Double-wall insulated bottle that keeps drinks hot or cold while fitting most cup holders.',
  },
  {
    id: 'prod-004',
    name: 'Soft Knit Throw',
    categoryId: 'home',
    price: 68,
    rating: 4.5,
    image: placeholderImage,
    featured: false,
    description:
      'A cozy knit throw designed for living rooms, bedrooms, and quiet weekend reading corners.',
  },
  {
    id: 'prod-005',
    name: 'Compact Crossbody Pack',
    categoryId: 'bags',
    price: 56,
    rating: 4.4,
    image: placeholderImage,
    featured: false,
    description:
      'A hands-free crossbody pack with secure compartments for daily essentials and short trips.',
  },
  {
    id: 'prod-006',
    name: 'Classic Leather Wallet',
    categoryId: 'accessories',
    price: 40,
    rating: 4.9,
    image: placeholderImage,
    featured: false,
    description:
      'A slim wallet with clean stitching, card organization, and a timeless neutral finish.',
  },
];

export default products;
