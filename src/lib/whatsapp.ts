import { restaurant } from "@/config/restaurant";
import { calculateCartSubtotal, calculateItemTotal, formatPrice } from "@/lib/pricing";
import type { CartItem, CustomerDetails, FamilyDiningEnquiry } from "@/types/menu";

/** Build a properly encoded WhatsApp deep link using the central restaurant number. */
export function buildWhatsAppUrl(message: string): string {
  const cleaned = message.trim();
  if (!cleaned) {
    return `https://wa.me/${restaurant.whatsappNumber}`;
  }
  return `https://wa.me/${restaurant.whatsappNumber}?text=${encodeURIComponent(cleaned)}`;
}

/** Five official WhatsApp enquiry templates rooted in the restaurant's welcome message. */
export const whatsappMessages = {
  welcome: () =>
    [
      `Welcome to ${restaurant.name}. ❤️`,
      "",
      "Enjoy crispy Broasted Chicken, delicious Arabian Mandi, kebabs and exciting combos.",
      "",
      "How can we assist you today?",
      "",
      "1. Menu & Prices",
      "2. Latest Offers",
      "3. Place an Order",
      "4. Restaurant Location",
      "5. Family Dining Enquiries",
      "",
      "Simply reply with your choice. Our team will assist you shortly.",
      "",
      `📍 ${restaurant.locationShort}`,
      `📞 ${restaurant.phoneLocal}`,
      "",
      "Stay connected with us on Instagram for exclusive offers and delicious updates:",
      "",
      restaurant.instagramUrl,
    ].join("\n"),

  menuAndPrices: () =>
    `Hello ${restaurant.name}! Please share your latest menu and prices.`,

  latestOffers: () =>
    `Hello ${restaurant.name}! I would like to know about your latest offers and food combos.`,

  placeOrderDirect: () =>
    `Hello ${restaurant.name}! I would like to place an order. Please assist me.`,

  location: () =>
    `Hello ${restaurant.name}! Could you please share your restaurant location and directions?`,

  broastedEnquiry: () =>
    `Hello ${restaurant.name}! Please share available crispy Broasted Chicken options and current prices.`,

  muttonMandiEnquiry: () =>
    `Hello ${restaurant.name}! Could you please confirm the exact Mutton Mandi description, availability and current prices?`,

  platformEnquiry: (platform: "Swiggy" | "Zomato") =>
    `Hello ${restaurant.name}! Could you please share your official ${platform} ordering link?`,

  categoryEnquiry: (categoryName: string) =>
    `Hello ${restaurant.name}! I would like to know more about ${categoryName} availability and prices.`,

  familyDining: (enquiry?: Partial<FamilyDiningEnquiry>) => {
    const lines = [
      `Hello ${restaurant.name}! I would like to enquire about family dining availability.`,
      "",
    ];

    if (enquiry?.name?.trim()) {
      lines.push(`Name: ${enquiry.name.trim()}`);
    }
    lines.push(`Number of guests: ${enquiry?.guests?.trim() || ""}`.trimEnd());
    lines.push(`Preferred date: ${enquiry?.preferredDate?.trim() || ""}`.trimEnd());
    lines.push(`Preferred time: ${enquiry?.preferredTime?.trim() || ""}`.trimEnd());

    if (enquiry?.notes?.trim()) {
      lines.push(`Notes: ${enquiry.notes.trim()}`);
    }

    lines.push("", "Please confirm availability.");
    return lines.join("\n");
  },
} as const;

/** Generate the structured WhatsApp order message from actual cart state. */
export function buildOrderMessage(
  items: CartItem[],
  details?: Partial<CustomerDetails>
): string {
  if (items.length === 0) {
    return whatsappMessages.placeOrderDirect();
  }

  const lines: string[] = [
    `Hello ${restaurant.name}! ❤️`,
    "",
    "I would like to place an order.",
    "",
    "ORDER DETAILS",
    "",
  ];

  items.forEach((item, index) => {
    const itemTotal = calculateItemTotal(item.unitPrice, item.quantity);
    lines.push(`${index + 1}. ${item.name} — ${item.variantLabel}`);
    lines.push(`Quantity: ${item.quantity}`);
    lines.push(`Amount: ${formatPrice(itemTotal)}`);
    lines.push("");
  });

  const subtotal = calculateCartSubtotal(items);
  lines.push(`Estimated Subtotal: ${formatPrice(subtotal)}`);
  lines.push("");

  const name = details?.name?.trim();
  const orderType = details?.orderType?.trim();
  const deliveryAddress = details?.deliveryAddress?.trim();
  const specialInstructions = details?.specialInstructions?.trim();

  if (name) {
    lines.push(`Customer Name: ${name}`);
  }
  if (orderType) {
    lines.push(`Order Type: ${orderType}`);
  }
  if (orderType === "Delivery" && deliveryAddress) {
    lines.push(`Delivery Address: ${deliveryAddress}`);
  }
  if (specialInstructions) {
    lines.push(`Special Instructions: ${specialInstructions}`);
  }

  if (name || orderType || deliveryAddress || specialInstructions) {
    lines.push("");
  }

  lines.push("Please confirm availability, final amount and preparation time.");
  lines.push("");
  lines.push("Thank you!");

  return lines.join("\n");
}

export function buildOrderWhatsAppUrl(
  items: CartItem[],
  details?: Partial<CustomerDetails>
): string {
  return buildWhatsAppUrl(buildOrderMessage(items, details));
}
