"use client";

import React, {
  createContext,
  useContext,
  useReducer,
  useEffect,
  ReactNode,
} from "react";
import { Product } from "@/lib/medusa";

// Cart item interface
export interface CartItem {
  product: Product;
  variantId: string;
  quantity: number;
  price: number; // Price in cents
  currency: string;
}

// Cart state interface
interface CartState {
  items: CartItem[];
  totalItems: number;
  totalAmount: number;
  currency: string;
}

// Cart actions
type CartAction =
  | {
      type: "ADD_ITEM";
      payload: { product: Product; variantId: string; quantity?: number };
    }
  | { type: "REMOVE_ITEM"; payload: { productId: string; variantId: string } }
  | {
      type: "UPDATE_QUANTITY";
      payload: { productId: string; variantId: string; quantity: number };
    }
  | { type: "CLEAR_CART" }
  | { type: "LOAD_CART"; payload: CartState };

// Initial state
const initialState: CartState = {
  items: [],
  totalItems: 0,
  totalAmount: 0,
  currency: "USD",
};

// Cart reducer
function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "ADD_ITEM": {
      const { product, variantId, quantity = 1 } = action.payload;

      // Find the variant and its price
      const variant = product.variants.find((v) => v.id === variantId);
      if (!variant || !variant.prices.length) {
        console.error("Variant not found or no price available");
        return state;
      }

      const price = variant.prices[0];
      const itemCurrency = price.currency_code;

      // Check if item already exists in cart
      const existingItemIndex = state.items.findIndex(
        (item) => item.product.id === product.id && item.variantId === variantId
      );

      let newItems: CartItem[];

      if (existingItemIndex >= 0) {
        // Update existing item quantity
        newItems = state.items.map((item, index) =>
          index === existingItemIndex
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        // Add new item
        const newItem: CartItem = {
          product,
          variantId,
          quantity,
          price: price.amount,
          currency: itemCurrency,
        };
        newItems = [...state.items, newItem];
      }

      // If this is the first item, adopt its currency; otherwise keep state currency
      const nextCurrency =
        state.items.length === 0 ? itemCurrency : state.currency;

      return calculateTotals({
        ...state,
        items: newItems,
        currency: nextCurrency,
      });
    }

    case "REMOVE_ITEM": {
      const { productId, variantId } = action.payload;
      const newItems = state.items.filter(
        (item) =>
          !(item.product.id === productId && item.variantId === variantId)
      );
      return calculateTotals({ ...state, items: newItems });
    }

    case "UPDATE_QUANTITY": {
      const { productId, variantId, quantity } = action.payload;

      if (quantity <= 0) {
        // Remove item if quantity is 0 or negative
        return cartReducer(state, {
          type: "REMOVE_ITEM",
          payload: { productId, variantId },
        });
      }

      const newItems = state.items.map((item) =>
        item.product.id === productId && item.variantId === variantId
          ? { ...item, quantity }
          : item
      );

      return calculateTotals({ ...state, items: newItems });
    }

    case "CLEAR_CART":
      return initialState;

    case "LOAD_CART":
      return action.payload;

    default:
      return state;
  }
}

// Helper function to calculate totals
function calculateTotals(state: CartState): CartState {
  const totalItems = state.items.reduce((sum, item) => sum + item.quantity, 0);
  const totalAmount = state.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return {
    ...state,
    totalItems,
    totalAmount,
  };
}

// Context interface
interface CartContextType {
  state: CartState;
  addItem: (product: Product, variantId?: string, quantity?: number) => boolean;
  removeItem: (productId: string, variantId: string) => void;
  updateQuantity: (
    productId: string,
    variantId: string,
    quantity: number
  ) => void;
  clearCart: () => void;
  isInCart: (productId: string, variantId?: string) => boolean;
  getItemQuantity: (productId: string, variantId?: string) => number;
}

// Create context
const CartContext = createContext<CartContextType | undefined>(undefined);

// Cart provider component
interface CartProviderProps {
  children: ReactNode;
}

export function CartProvider({ children }: CartProviderProps) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem("sklm-cart");
    if (savedCart) {
      try {
        const parsedCart = JSON.parse(savedCart);
        dispatch({ type: "LOAD_CART", payload: parsedCart });
      } catch (error) {
        console.error("Failed to load cart from localStorage:", error);
      }
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("sklm-cart", JSON.stringify(state));
  }, [state]);

  // Action creators
  const addItem = (
    product: Product,
    variantId?: string,
    quantity = 1
  ): boolean => {
    // Use first variant if no specific variant provided
    const finalVariantId = variantId || product.variants[0]?.id;
    if (!finalVariantId) {
      console.error("No variant available for product:", product.title);
      return false;
    }

    const variant = product.variants.find((v) => v.id === finalVariantId);
    const price = variant?.prices?.[0];
    if (!price) {
      console.error("No price for selected variant:", finalVariantId);
      return false;
    }

    const itemCurrency = (price.currency_code || "USD").toUpperCase();
    const cartCurrency = (state.currency || "USD").toUpperCase();

    if (state.items.length > 0 && cartCurrency !== itemCurrency) {
      console.warn(
        "Currency mismatch. Cart currency:",
        cartCurrency,
        "item currency:",
        itemCurrency
      );
      return false;
    }

    dispatch({
      type: "ADD_ITEM",
      payload: { product, variantId: finalVariantId, quantity },
    });
    return true;
  };

  const removeItem = (productId: string, variantId: string) => {
    dispatch({ type: "REMOVE_ITEM", payload: { productId, variantId } });
  };

  const updateQuantity = (
    productId: string,
    variantId: string,
    quantity: number
  ) => {
    dispatch({
      type: "UPDATE_QUANTITY",
      payload: { productId, variantId, quantity },
    });
  };

  const clearCart = () => {
    dispatch({ type: "CLEAR_CART" });
  };

  const isInCart = (productId: string, variantId?: string) => {
    if (variantId) {
      return state.items.some(
        (item) => item.product.id === productId && item.variantId === variantId
      );
    }
    return state.items.some((item) => item.product.id === productId);
  };

  const getItemQuantity = (productId: string, variantId?: string) => {
    const item = state.items.find((item) => {
      if (variantId) {
        return item.product.id === productId && item.variantId === variantId;
      }
      return item.product.id === productId;
    });
    return item ? item.quantity : 0;
  };

  const value: CartContextType = {
    state,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    isInCart,
    getItemQuantity,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// Custom hook to use cart context
export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}

// Helper function to format price
export function formatCartPrice(
  amount: number,
  currency: string = "USD"
): string {
  const price = amount / 100; // Convert from cents
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currency.toUpperCase(),
  }).format(price);
}
