import type { CartItem } from "@/types/menu";

const inrFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

/** Format whole Indian Rupees consistently (e.g. ₹159, ₹1,200). */
export function formatPrice(rupees: number): string {
  const safeValue = Number.isFinite(rupees) ? Math.max(0, Math.round(rupees)) : 0;
  return inrFormatter.format(safeValue);
}

/** Calculate line total for a single cart item. */
export function calculateItemTotal(unitPrice: number, quantity: number): number {
  const safePrice = Number.isFinite(unitPrice) ? Math.max(0, Math.round(unitPrice)) : 0;
  const safeQty = Number.isFinite(quantity) ? Math.max(0, Math.floor(quantity)) : 0;
  return safePrice * safeQty;
}

/** Calculate estimated subtotal across all cart items. */
export function calculateCartSubtotal(items: Pick<CartItem, "unitPrice" | "quantity">[]): number {
  return items.reduce((sum, item) => sum + calculateItemTotal(item.unitPrice, item.quantity), 0);
}

/** Total item count (sum of quantities) across the cart. */
export function calculateCartCount(items: Pick<CartItem, "quantity">[]): number {
  return items.reduce((sum, item) => {
    const safeQty = Number.isFinite(item.quantity) ? Math.max(0, Math.floor(item.quantity)) : 0;
    return sum + safeQty;
  }, 0);
}

/** Clamp quantity safely within allowed restaurant ordering limits. */
export function clampQuantity(quantity: number, min = 1, max = 50): number {
  if (!Number.isFinite(quantity)) return min;
  return Math.min(max, Math.max(min, Math.floor(quantity)));
}
