import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const fetchProducts = createAsyncThunk("fetchproducts", async () => {
  const res = await fetch("https://fakestoreapi.com/products");
  const resJson = await res.json();
  return resJson;
});

console.log("This is fetch product", fetchProducts);
const initialState = {
  items: [],
  status: undefined,
};
const productSlice = createSlice({
  name: "products",
  initialState,
  extraReducers: (builder) => {
    builder.addCase(fetchProducts.pending, (state, action) => {
      state.status = "loading";
    });

    builder.addCase(fetchProducts.fulfilled, (state, action) => {
      state.status = "Success";
      state.items = action.payload;
    });
  },
});

export default productSlice.reducer;
