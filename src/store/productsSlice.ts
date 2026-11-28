import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getProducts, type Product } from "@/api/api";

type Status = "idle" | "loading" | "succeeded" | "failed";

export interface ProductsState {
  items: Product[];
  status: Status;
  error: string | null;
}

const initialState: ProductsState = {
  items: [],
  status: "idle",
  error: null,
};

export const fetchProducts = createAsyncThunk<
  Product[],
  void,
  { state: { products: ProductsState } }
>("products/fetch", () => getProducts(), {
  // Skip the request when products are loading or already loaded.
  // Only "idle" (first time) and "failed" (retry) can start a request.
  condition: (_arg, { getState }) => {
    const { status } = getState().products;
    return status === "idle" || status === "failed";
  },
});

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message ?? "Failed to load products";
      });
  },
});

export default productsSlice.reducer;
