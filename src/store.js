
import { configureStore } from "@reduxjs/toolkit";

import productsReducer from "./productSlice";
import cartReducer from "./cartSlice";
import authReducer from "./authSlice";
import ordersReducer from "./orderSlice";

import { actionLogger } from "./middleware";

const loadState = (key, fallback) => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
};

export const store = configureStore({
  reducer: {
    products: productsReducer,
    cart: cartReducer,
    auth: authReducer,
    orders: ordersReducer
  },

  preloadedState: {
    cart: loadState("shopsphere_cart", {
      items: [],
      discountCode: ""
    }),

    auth: loadState("shopsphere_auth", {
      user: null,
      isAuthenticated: false
    }),

    orders: loadState("shopsphere_orders", {
      items: []
    })
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(actionLogger)
});

// Persist Redux data in Local Storage.
store.subscribe(() => {
  const state = store.getState();

  try {
    localStorage.setItem(
      "shopsphere_cart",
      JSON.stringify(state.cart)
    );

    localStorage.setItem(
      "shopsphere_auth",
      JSON.stringify(state.auth)
    );

    localStorage.setItem(
      "shopsphere_orders",
      JSON.stringify(state.orders)
    );
  } catch (error) {
    console.error("Storage error:", error);
  }
});
