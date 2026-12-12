
import { createSelector } from "@reduxjs/toolkit";

export const selectCartItems = (state) =>
  state.cart.items;

export const selectCartCount = createSelector(
  [selectCartItems],
  (items) =>
    items.reduce(
      (total, item) => total + item.quantity,
      0
    )
);

export const selectCartSubtotal = createSelector(
  [selectCartItems],
  (items) =>
    items.reduce(
      (total, item) =>
        total + item.price * item.quantity,
      0
    )
);

export const selectCartTotals = createSelector(
  [
    (state) => state.cart.items,
    (state) => state.cart.discountCode
  ],

  (items, discountCode) => {

    const subtotal = items.reduce(
      (sum, item) =>
        sum + item.price * item.quantity,
      0
    );

    const discount =
      discountCode === "SHOP10"
        ? subtotal * 0.10
        : 0;

    const taxable = subtotal - discount;

    const tax = taxable * 0.08;

    const total = taxable + tax;

    return {
      subtotal,
      discount,
      tax,
      total,
      discountValid: discountCode === "SHOP10"
    };
  }
);
