"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { findMenuItemAndVariant } from "@/data/menu";
import { clampQuantity } from "@/lib/pricing";
import type { CartItem, CustomerDetails, OrderType } from "@/types/menu";

interface CartState {
  items: CartItem[];
  customer: CustomerDetails;
  isOpen: boolean;
  hasHydrated: boolean;
  setHasHydrated: (value: boolean) => void;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  addItem: (item: CartItem) => void;
  removeItem: (variantId: string) => void;
  updateQuantity: (variantId: string, quantity: number) => void;
  incrementItem: (variantId: string) => void;
  decrementItem: (variantId: string) => void;
  clearCart: () => void;
  setCustomerField: <K extends keyof CustomerDetails>(key: K, value: CustomerDetails[K]) => void;
  setOrderType: (orderType: OrderType) => void;
  reconcileWithMenu: () => void;
}

const defaultCustomer: CustomerDetails = {
  name: "",
  orderType: "Takeaway",
  deliveryAddress: "",
  specialInstructions: "",
};

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      customer: defaultCustomer,
      isOpen: false,
      hasHydrated: false,

      setHasHydrated: (value) => set({ hasHydrated: value }),

      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),

      addItem: (incoming) =>
        set((state) => {
          const validQty = clampQuantity(incoming.quantity, 1, 50);
          const existingIndex = state.items.findIndex((i) => i.variantId === incoming.variantId);
          if (existingIndex >= 0) {
            const updated = [...state.items];
            const current = updated[existingIndex];
            updated[existingIndex] = {
              ...current,
              quantity: clampQuantity(current.quantity + validQty, 1, 50),
            };
            return { items: updated };
          }
          return {
            items: [...state.items, { ...incoming, quantity: validQty }],
          };
        }),

      removeItem: (variantId) =>
        set((state) => ({
          items: state.items.filter((i) => i.variantId !== variantId),
        })),

      updateQuantity: (variantId, quantity) =>
        set((state) => {
          if (quantity <= 0) {
            return { items: state.items.filter((i) => i.variantId !== variantId) };
          }
          const safeQty = clampQuantity(quantity, 1, 50);
          return {
            items: state.items.map((i) =>
              i.variantId === variantId ? { ...i, quantity: safeQty } : i
            ),
          };
        }),

      incrementItem: (variantId) =>
        set((state) => ({
          items: state.items.map((i) =>
            i.variantId === variantId
              ? { ...i, quantity: clampQuantity(i.quantity + 1, 1, 50) }
              : i
          ),
        })),

      decrementItem: (variantId) =>
        set((state) => ({
          items: state.items
            .map((i) => (i.variantId === variantId ? { ...i, quantity: i.quantity - 1 } : i))
            .filter((i) => i.quantity > 0),
        })),

      clearCart: () => set({ items: [] }),

      setCustomerField: (key, value) =>
        set((state) => ({
          customer: { ...state.customer, [key]: value },
        })),

      setOrderType: (orderType) =>
        set((state) => ({
          customer: { ...state.customer, orderType },
        })),

      reconcileWithMenu: () =>
        set((state) => {
          const reconciled: CartItem[] = [];
          for (const cartItem of state.items) {
            const match = findMenuItemAndVariant(cartItem.productId, cartItem.variantId);
            if (!match || !match.item.published || !match.item.available || !match.variant.available) {
              continue;
            }
            reconciled.push({
              ...cartItem,
              name: match.item.name,
              variantLabel: match.variant.label,
              unitPrice: match.variant.price,
              image: match.item.image,
            });
          }
          return { items: reconciled };
        }),
    }),
    {
      name: "albaik-by-ohad-cart-v1",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        items: state.items,
        customer: state.customer,
      }),
      onRehydrateStorage: () => (state) => {
        state?.reconcileWithMenu();
        state?.setHasHydrated(true);
      },
    }
  )
);
