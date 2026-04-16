import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: JSON.parse(localStorage.getItem('cartItems')) || [],
  total: JSON.parse(localStorage.getItem('cartTotal')) || 0,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const isDuplicate = state.items.find(item => item._id === action.payload._id);
      if (!isDuplicate) {
        state.items.push({ ...action.payload, quantity: 1 });
        state.total = state.items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
        localStorage.setItem('cartItems', JSON.stringify(state.items));
        localStorage.setItem('cartTotal', JSON.stringify(state.total));
      }
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter(item => item._id !== action.payload);
      state.total = state.items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
      localStorage.setItem('cartItems', JSON.stringify(state.items));
      localStorage.setItem('cartTotal', JSON.stringify(state.total));
    },
    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload;
      const item = state.items.find(item => item._id === id);
      if (item && quantity > 0) {
        item.quantity = quantity;
      }
      state.total = state.items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
      localStorage.setItem('cartItems', JSON.stringify(state.items));
      localStorage.setItem('cartTotal', JSON.stringify(state.total));
    },
    clearCart: (state) => {
      state.items = [];
      state.total = 0;
      localStorage.removeItem('cartItems');
      localStorage.removeItem('cartTotal');
    },
  },
});

export const { addToCart, removeFromCart, updateQuantity, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
