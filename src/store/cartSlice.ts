import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// ─── Types ────────────────────────────────────────────────────────────────────

export interface CartItem {
  // Composite key: coffeeId + '_' + size (e.g. "3_M").
  // Using a composite key means the same coffee in two different sizes
  // occupies two independent rows instead of merging into one.
  cartItemId: string;
  id: string;       // original coffee id from the API
  name: string;
  type: string;
  size: string;
  price: number;    // price already adjusted for the selected size
  imageUrl: string;
  quantity: number;
}

// ─── Slice ────────────────────────────────────────────────────────────────────

const cartSlice = createSlice({
  name: 'cart',
  initialState: [] as CartItem[],
  reducers: {
    // Adds a new item or increments quantity when the same cartItemId exists
    addItem(state, action: PayloadAction<Omit<CartItem, 'quantity'>>) {
      const existing = state.find(item => item.cartItemId === action.payload.cartItemId);
      if (existing) {
        existing.quantity += 1;
      } else {
        state.push({ ...action.payload, quantity: 1 });
      }
    },

    // Removes an item completely by its cartItemId
    removeItem(state, action: PayloadAction<string>) {
      return state.filter(item => item.cartItemId !== action.payload);
    },

    // Sets an item's quantity to an absolute value.
    // Callers are responsible for dispatching removeItem when quantity reaches 0.
    updateQuantity(
      state,
      action: PayloadAction<{ cartItemId: string; quantity: number }>,
    ) {
      const item = state.find(i => i.cartItemId === action.payload.cartItemId);
      if (item) {
        item.quantity = action.payload.quantity;
      }
    },
  },
});

export const { addItem, removeItem, updateQuantity } = cartSlice.actions;
export default cartSlice.reducer;
