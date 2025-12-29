import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const item = action.payload;
      state.items.push({ ...item, quantity: 1 });
    },
    removeCart: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
    increaseCart: (state, action) => {
      const currentItem = state.items.find(
        (item) => item.id === action.payload
      );
      if (currentItem) {
        currentItem.quantity += 1;
      }
    },
    decreaseQuantity: (state, action) => {
      const currentItems = state.items.find(
        (item) => item.id === action.payload
      );
      if (currentItems && currentItems.quantity > 1) {
        currentItems.quantity -= 1;
      }
    },
  },
});

export const { addToCart, removeCart, increaseCart, decreaseQuantity } =
  cartSlice.actions;
export default cartSlice.reducer;
