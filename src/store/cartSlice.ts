import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type Items = Record<number, number>; // { productId: quantity }

interface CartState {
  userEmail: string | null;
  items: Items;
}

const initialState: CartState = {
  userEmail: null,
  items: {},
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    loadCart: (_state, action: PayloadAction<CartState>) => action.payload,

    increase: (state, action: PayloadAction<number>) => {
      const id = action.payload;
      state.items[id] = (state.items[id] ?? 0) + 1;
    },

    decrease: (state, action: PayloadAction<number>) => {
      const id = action.payload;

      if (state.items[id] > 1) {
        state.items[id] -= 1;
      } else {
        delete state.items[id];
      }
    },
  },
});

export const { loadCart, increase, decrease } = cartSlice.actions;
export default cartSlice.reducer;