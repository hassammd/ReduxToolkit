import { configureStore } from "@reduxjs/toolkit";
import productSlice from "./ProrductSlice";
import cartSlice from "./CartSlice";

export const Store = configureStore({
  reducer: {
    products: productSlice,
    cart: cartSlice,
  },
});
