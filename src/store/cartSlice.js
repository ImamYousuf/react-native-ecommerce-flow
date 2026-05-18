import {createSlice} from '@reduxjs/toolkit';

const initialState = {
  items: [],
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const product = action.payload;
      const existingItem = state.items.find(item => item.product.id === product.id);

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({product, quantity: 1});
      }
    },
    updateQuantity: (state, action) => {
      const {productId, quantity} = action.payload;
      const item = state.items.find(cartItem => cartItem.product.id === productId);

      if (item) {
        item.quantity = Math.max(1, quantity);
      }
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter(item => item.product.id !== action.payload);
    },
    clearCart: state => {
      state.items = [];
    },
  },
});

export const {addToCart, updateQuantity, removeFromCart, clearCart} =
  cartSlice.actions;

export const selectCartItems = state => state.cart.items;
export const selectCartCount = state =>
  state.cart.items.reduce((total, item) => total + item.quantity, 0);
export const selectCartSubtotal = state =>
  state.cart.items.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0,
  );

export default cartSlice.reducer;
