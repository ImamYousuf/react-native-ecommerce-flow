import {useDispatch, useSelector} from 'react-redux';
import {
  addToCart,
  clearCart,
  removeFromCart,
  selectCartCount,
  selectCartItems,
  selectCartSubtotal,
  updateQuantity,
} from '../store/cartSlice';

export const useCart = () => {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const count = useSelector(selectCartCount);
  const subtotal = useSelector(selectCartSubtotal);

  return {
    items,
    count,
    subtotal,
    addItem: product => dispatch(addToCart(product)),
    removeItem: productId => dispatch(removeFromCart(productId)),
    updateItemQuantity: (productId, quantity) =>
      dispatch(updateQuantity({productId, quantity})),
    clear: () => dispatch(clearCart()),
  };
};
