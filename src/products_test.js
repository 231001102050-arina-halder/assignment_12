import { describe, it, expect } from "vitest";

import reducer, {
  fetchProducts
} from "./productSlice";

describe("Products Reducer", () => {

  it("should store products after successful request", () => {

    const products = [
      {
        id: 1,
        title: "Demo Product",
        price: 10,
        category: "test"
      }
    ];

    const state = reducer(
      undefined,
      fetchProducts.fulfilled(products)
    );

    expect(state.status).toBe("succeeded");
    expect(state.ids).toContain(1);

  });

  it("should handle API failure", () => {

    const state = reducer(
      undefined,
      fetchProducts.rejected(
        new Error("Network error"),
        "request-id",
        undefined,
        "Network error"
      )
    );

    expect(state.status).toBe("failed");
    expect(state.error).toBeTruthy();

  });

});
