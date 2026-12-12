
import { createSlice, nanoid } from "@reduxjs/toolkit";

const ordersSlice = createSlice({
  name: "orders",

  initialState: {
    items: []
  },

  reducers: {

    placeOrder: {
      reducer(state, action) {
        state.items.unshift(action.payload);
      },

      prepare(orderData) {
        return {
          payload: {
            ...orderData,
            id: `SS-${nanoid(8).toUpperCase()}`,
            createdAt: new Date().toISOString()
          }
        };
      }
    }
  }
});

export const { placeOrder } = ordersSlice.actions;

export default ordersSlice.reducer;
