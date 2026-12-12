import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
  discountCode: ""
};

const cartSlice = createSlice({
  name: "cart",
  initialState,

  reducers: {

    addToCart(state, action) {
      const product = action.payload;

      const existing = state.items.find(
        (item) => item.id === product.id
      );

      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({
          ...product,
          quantity: 1
        });
      }
    },

    increaseQuantity(state, action) {
      const item = state.items.find(
        (item) => item.id === action.payload
      );

      if (item) {
        item.quantity += 1;
      }
    },

    decreaseQuantity(state, action) {
      const item = state.items.find(
        (item) => item.id === action.payload
      );

      if (item) {
        item.quantity -= 1;

        if (item.quantity <= 0) {
          state.items = state.items.filter(
            (item) => item.id !== action.payload
          );
        }
      }
    },

    removeFromCart(state, action) {
      state.items = state.items.filter(
        (item) => item.id !== action.payload
      );
    },

    applyDiscount(state, action) {
      state.discountCode = action.payload
        .trim()
        .toUpperCase();
    },

    clearCart(state) {
      state.items = [];
      state.discountCode = "";
    }
  }
});

export const {
  addToCart,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  applyDiscount,
  clearCart
} = cartSlice.actions;

export default cartSlice.reducer;
