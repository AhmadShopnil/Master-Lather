import { createSlice } from '@reduxjs/toolkit';

/**
 * Cart slice for client-side cart state management
 * Handles add, remove, update, and clear cart 
 */

const initialState = {
    items: [],
    totalQuantity: 0,
    totalAmount: 0,

};

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        // Add item to cart
        addItem: (state, action) => {
            const newItem = action.payload;
            // Use variationId as the unique cart key so different variants are separate entries
            const cartKey = newItem.variationId || newItem.id;
            const existingItem = state.items.find((item) => item.cartKey === cartKey);

            if (existingItem) {
                // Same variation already exists, increase quantity
                existingItem.quantity += newItem.quantity || 1;
                existingItem.totalPrice = existingItem.quantity * existingItem.price;
            } else {
                // New variation, add as separate cart entry
                state.items.push({
                    id: newItem.id,
                    variationId: newItem.variationId || null,
                    cartKey: cartKey,
                    title: newItem.title,
                    price: newItem.price,
                    quantity: newItem.quantity || 1,
                    totalPrice: newItem.price * (newItem.quantity || 1),
                    img: newItem.img,
                    discount: newItem.discount,
                    slug: newItem.slug,
                    sku: newItem.sku || '',
                    size: newItem.size,
                    color: newItem.color,
                });
            }

            // Recalculate totals
            state.totalQuantity = state.items.reduce((total, item) => total + item.quantity, 0);
            state.totalAmount = state.items.reduce((total, item) => total + item.totalPrice, 0);
        },

        // Remove item from cart
        removeItem: (state, action) => {
            const cartKey = action.payload;
            state.items = state.items.filter((item) => item.cartKey !== cartKey);

            // Recalculate totals
            state.totalQuantity = state.items.reduce((total, item) => total + item.quantity, 0);
            state.totalAmount = state.items.reduce((total, item) => total + item.totalPrice, 0);
        },

        // Update item quantity
        updateQuantity: (state, action) => {
            const { cartKey, quantity } = action.payload;
            const existingItem = state.items.find((item) => item.cartKey === cartKey);

            if (existingItem) {
                if (quantity <= 0) {
                    // Remove item if quantity is 0 or negative
                    state.items = state.items.filter((item) => item.cartKey !== cartKey);
                } else {
                    existingItem.quantity = quantity;
                    existingItem.totalPrice = existingItem.quantity * existingItem.price;
                }

                // Recalculate totals
                state.totalQuantity = state.items.reduce((total, item) => total + item.quantity, 0);
                state.totalAmount = state.items.reduce((total, item) => total + item.totalPrice, 0);
            }
        },

        // Clear all items from cart
        clearCart: (state) => {
            state.items = [];
            state.totalQuantity = 0;
            state.totalAmount = 0;
        },

        // Increment item quantity
        incrementQuantity: (state, action) => {
            const cartKey = action.payload;
            const existingItem = state.items.find((item) => item.cartKey === cartKey);

            if (existingItem) {
                existingItem.quantity += 1;
                existingItem.totalPrice = existingItem.quantity * existingItem.price;

                // Recalculate totals
                state.totalQuantity = state.items.reduce((total, item) => total + item.quantity, 0);
                state.totalAmount = state.items.reduce((total, item) => total + item.totalPrice, 0);
            }
        },

        // Decrement item quantity
        decrementQuantity: (state, action) => {
            const cartKey = action.payload;
            const existingItem = state.items.find((item) => item.cartKey === cartKey);

            if (existingItem) {
                if (existingItem.quantity === 1) {
                    // Remove item if quantity becomes 0
                    state.items = state.items.filter((item) => item.cartKey !== cartKey);
                } else {
                    existingItem.quantity -= 1;
                    existingItem.totalPrice = existingItem.quantity * existingItem.price;
                }

                // Recalculate totals
                state.totalQuantity = state.items.reduce((total, item) => total + item.quantity, 0);
                state.totalAmount = state.items.reduce((total, item) => total + item.totalPrice, 0);
            }
        },
    },
});

// Export actions
export const {
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    incrementQuantity,
    decrementQuantity,
} = cartSlice.actions;

// Selectors
export const selectCartItems = (state) => state.cart.items;
export const selectCartTotal = (state) => state.cart.totalAmount;
export const selectCartCount = (state) => state.cart.totalQuantity;
export const selectCartItemsCount = (state) => state.cart.items?.length;
export const selectCartItemById = (id) => (state) =>
    state.cart.items.find((item) => item.id === id);
export const selectCartItemByCartKey = (cartKey) => (state) =>
    state.cart.items.find((item) => item.cartKey === cartKey);

// Export reducer
export default cartSlice.reducer;
