
import { describe, it, expect } from "vitest";

import reducer, {
  addToCart,
  increaseQuantity,
  decreaseQuantity
} from "./cartSlice";

import {
  selectCartTotals
} from "./cartSelectors";

const product = {
  id: 1,
  title: "Test Product",
  price: 100,
  quantity: 1
};

describe("Cart Reducer", () => {

  it("should add a product", () => {

    const state = reducer(
      undefined,
      addToCart(product)
    );

    expect(state.items).toHaveLength(1);
    expect(state.items[0].quantity).toBe(1);

  });

  it("should increase product quantity", () => {

    let state = reducer(
      undefined,
      addToCart(product)
    );

    state = reducer(
      state,
      increaseQuantity(1)
    );

    expect(state.items[0].quantity).toBe(2);

  });

  it("should decrease product quantity", () => {

    let state = reducer(
      undefined,
      addToCart(product)
    );

    state = reducer(
      state,
      decreaseQuantity(1)
    );

    expect(state.items[0].quantity).toBe(0);
  });

  it("should calculate cart totals", () => {

    const state = {
      cart: {
        items: [
          { ...product, quantity: 2 }
        ],
        discountCode: "SHOP10"
      }
    };

    const totals = selectCartTotals(state);

    expect(totals.subtotal).toBe(200);
    expect(totals.discount).toBe(20);
    expect(totals.tax).toBeCloseTo(14.4);
    expect(totals.total).toBeCloseTo(194.4);

  });

});
