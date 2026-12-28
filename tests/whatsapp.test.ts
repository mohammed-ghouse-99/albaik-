import { describe, expect, it } from "vitest";
import { restaurant } from "@/config/restaurant";
import { buildOrderMessage, buildOrderWhatsAppUrl, buildWhatsAppUrl, whatsappMessages } from "@/lib/whatsapp";
import type { CartItem } from "@/types/menu";

const sampleItems: CartItem[] = [
  {
    productId: "burger-chicken-zinger",
    variantId: "burger-chicken-zinger-combo",
    name: "Chicken Zinger",
    variantLabel: "Combo",
    categoryId: "burgers",
    unitPrice: 179,
    quantity: 2,
  },
  {
    productId: "mandi-chicken",
    variantId: "mandi-chicken-1pc",
    name: "Chicken Mandi",
    variantLabel: "1 Piece",
    categoryId: "chicken-mandi",
    unitPrice: 220,
    quantity: 1,
  },
  {
    productId: "fries-french",
    variantId: "fries-french-medium",
    name: "French Fries",
    variantLabel: "Medium",
    categoryId: "lite-bites",
    unitPrice: 89,
    quantity: 1,
  },
];

describe("WhatsApp ordering utilities", () => {
  it("always targets the official restaurant WhatsApp number", () => {
    const url = buildWhatsAppUrl("Hello & welcome!");
    expect(url.startsWith(`https://wa.me/${restaurant.whatsappNumber}?text=`)).toBe(true);
    expect(url).toContain(encodeURIComponent("Hello & welcome!"));
  });

  it("generates accurate structured order message with optional customer details", () => {
    const message = buildOrderMessage(sampleItems, {
      name: "Mohammed",
      orderType: "Takeaway",
      deliveryAddress: "Should NOT appear for Takeaway",
      specialInstructions: "Please provide extra mayonnaise if available.",
    });

    expect(message).toContain("1. Chicken Zinger — Combo");
    expect(message).toContain("Quantity: 2");
    expect(message).toContain("Amount: ₹358");
    expect(message).toContain("2. Chicken Mandi — 1 Piece");
    expect(message).toContain("3. French Fries — Medium");
    expect(message).toContain("Estimated Subtotal: ₹667");
    expect(message).toContain("Customer Name: Mohammed");
    expect(message).toContain("Order Type: Takeaway");
    expect(message).not.toContain("Delivery Address:");
    expect(message).toContain("Special Instructions: Please provide extra mayonnaise if available.");
  });

  it("includes delivery address only when order type is Delivery", () => {
    const message = buildOrderMessage(sampleItems, {
      orderType: "Delivery",
      deliveryAddress: "Moin Bagh, Edi Bazaar",
    });
    expect(message).toContain("Delivery Address: Moin Bagh, Edi Bazaar");
  });

  it("safely encodes special characters including &, %, ₹, and newlines", () => {
    const url = buildOrderWhatsAppUrl(sampleItems, {
      name: "Ali & Sons (50% spicy)",
      orderType: "Takeaway",
      specialInstructions: "Extra mayo & garlic dip!",
    });
    const decoded = decodeURIComponent(url.split("?text=")[1]);
    expect(decoded).toContain("Ali & Sons (50% spicy)");
    expect(decoded).toContain("Extra mayo & garlic dip!");
    expect(decoded).toContain("₹667");
  });

  it("falls back to direct enquiry message when cart is empty", () => {
    const message = buildOrderMessage([]);
    expect(message).toBe(whatsappMessages.placeOrderDirect());
  });

  it("preserves family dining enquiry format", () => {
    const msg = whatsappMessages.familyDining({
      guests: "8",
      preferredDate: "2026-12-28",
      preferredTime: "8:30 PM",
    });
    expect(msg).toContain("family dining availability");
    expect(msg).toContain("Number of guests: 8");
    expect(msg).toContain("Preferred date: 2026-12-28");
    expect(msg).toContain("Preferred time: 8:30 PM");
    expect(msg).toContain("Please confirm availability.");
  });
});
