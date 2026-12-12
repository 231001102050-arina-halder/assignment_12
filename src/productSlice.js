
import {
  createSlice,
  createAsyncThunk,
  createEntityAdapter
} from "@reduxjs/toolkit";

export const productsAdapter = createEntityAdapter({
  selectId: (product) => product.id,
  sortComparer: (a, b) => a.title.localeCompare(b.title)
});

const initialState = productsAdapter.getInitialState({
  status: "idle",
  error: null,
  categories: []
});

// Fetch products from Fake Store API.
export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch(
        "https://fakestoreapi.com/products"
      );

      if (!response.ok) {
        throw new Error("Failed to fetch products");
      }

      return await response.json();

    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Fetch product categories.
export const fetchCategories = createAsyncThunk(
  "products/fetchCategories",
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch(
        "https://fakestoreapi.com/products/categories"
      );

      if (!response.ok) {
        throw new Error("Failed to fetch categories");
      }

      return await response.json();

    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const productsSlice = createSlice({
  name: "products",
  initialState,

  reducers: {
    clearProductError(state) {
      state.error = null;
    }
  },

  extraReducers: (builder) => {
    builder

      .addCase(fetchProducts.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })

      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = "succeeded";

        productsAdapter.setAll(
          state,
          action.payload
        );
      })

      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })

      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categories = action.payload;
      })

      .addCase(fetchCategories.rejected, (state, action) => {
        state.error = action.payload;
      });
  }
});

export const { clearProductError } = productsSlice.actions;

export default productsSlice.reducer;
