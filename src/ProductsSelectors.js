import { createSelector } from "@reduxjs/toolkit";
import { productsAdapter } from "./productSlice";

const adapterSelectors = productsAdapter.getSelectors(
  (state) => state.products
);

export const selectAllProducts =
  adapterSelectors.selectAll;

export const selectProductById =
  adapterSelectors.selectById;

export const selectProductStatus = (state) =>
  state.products.status;

export const selectProductError = (state) =>
  state.products.error;

export const selectCategories = (state) =>
  state.products.categories;

export const selectVisibleProducts = createSelector(
  [
    selectAllProducts,
    (_, filters) => filters.search || "",
    (_, filters) => filters.category || "all",
    (_, filters) => filters.sort || "featured",
    (_, filters) => filters.maxPrice ?? Infinity
  ],

  (products, search, category, sort, maxPrice) => {

    let result = products.filter((product) => {

      const matchesSearch = product.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        category === "all" ||
        product.category === category;

      return (
        matchesSearch &&
        matchesCategory &&
        product.price <= maxPrice
      );
    });

    if (sort === "price-low") {
      result = [...result].sort(
        (a, b) => a.price - b.price
      );
    }

    if (sort === "price-high") {
      result = [...result].sort(
        (a, b) => b.price - a.price
      );
    }

    if (sort === "rating") {
      result = [...result].sort(
        (a, b) => b.rating.rate - a.rating.rate
      );
    }

    if (sort === "name") {
      result = [...result].sort(
        (a, b) => a.title.localeCompare(b.title)
      );
    }

    return result;
  }
);
