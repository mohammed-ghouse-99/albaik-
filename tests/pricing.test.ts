import { describe, expect, it } from "vitest";
import {
  calculateCartCount,
  calculateCartSubtotal,
  calculateItemTotal,
  clampQuantity,
  formatPrice,
} from "@/lib/pricing";

describe("pricing utilities", () => {
  it("formats Indian Rupee prices consistently without decimals", () => {
    expect(formatPrice(0)).toBe("₹0");
    expect(formatPrice(159)).toBe("₹159");
    expect(formatPrice(800)).toBe("₹800");
    expect(formatPrice(1250)).toBe("₹1,250");
  });

  it("calculates single line item totals accurately", () => {
    expect(calculateItemTotal(179, 2)).toBe(358);
    expect(calculateItemTotal(220, 1)).toBe(220);
    expect(calculateItemTotal(89, 1)).toBe(89);
    expect(calculateItemTotal(150, 0)).toBe(0);
    expect(calculateItemTotal(-50, 2)).toBe(0);
  });

  it("calculates cart subtotal matching the prompt example (₹667)", () => {
    const subtotal = calculateCartSubtotal([
      { unitPrice: 179, quantity: 2 },
      { unitPrice: 220, quantity: 1 },
      { unitPrice: 89, quantity: 1 },
    ]);
    expect(subtotal).toBe(667);
  });

  it("calculates total cart item count safely", () => {
    expect(
      calculateCartCount([
        { quantity: 2 },
        { quantity: 1 },
        { quantity: 1 },
      ])
    ).toBe(4);
    expect(calculateCartCount([])).toBe(0);
  });

  it("clamps quantities within ordering bounds", () => {
    expect(clampQuantity(0)).toBe(1);
    expect(clampQuantity(-4)).toBe(1);
    expect(clampQuantity(5)).toBe(5);
    expect(clampQuantity(100, 1, 50)).toBe(50);
    expect(clampQuantity(2.9)).toBe(2);
  });
});
