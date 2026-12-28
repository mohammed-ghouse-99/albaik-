"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Check,
  Copy,
  ExternalLink,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { restaurant } from "@/config/restaurant";
import {
  calculateCartCount,
  calculateCartSubtotal,
  calculateItemTotal,
  formatPrice,
} from "@/lib/pricing";
import { buildOrderMessage, buildOrderWhatsAppUrl } from "@/lib/whatsapp";
import { useCartStore } from "@/store/cart-store";
import type { OrderType } from "@/types/menu";

const orderTypes: OrderType[] = ["Takeaway", "Delivery", "Dine-in Enquiry"];

export function CartDrawer() {
  const isOpen = useCartStore((s) => s.isOpen);
  const closeCart = useCartStore((s) => s.closeCart);
  const items = useCartStore((s) => s.items);
  const customer = useCartStore((s) => s.customer);
  const incrementItem = useCartStore((s) => s.incrementItem);
  const decrementItem = useCartStore((s) => s.decrementItem);
  const removeItem = useCartStore((s) => s.removeItem);
  const clearCart = useCartStore((s) => s.clearCart);
  const setCustomerField = useCartStore((s) => s.setCustomerField);
  const setOrderType = useCartStore((s) => s.setOrderType);
  const hasHydrated = useCartStore((s) => s.hasHydrated);

  const [copied, setCopied] = useState(false);

  const subtotal = hasHydrated ? calculateCartSubtotal(items) : 0;
  const totalCount = hasHydrated ? calculateCartCount(items) : 0;
  const isEmpty = items.length === 0;

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, closeCart]);

  const handleCopyMessage = async () => {
    if (isEmpty) return;
    const message = buildOrderMessage(items, customer);
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = message;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "absolute";
      textarea.style.left = "-9999px";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const whatsappHref = isEmpty ? undefined : buildOrderWhatsAppUrl(items, customer);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 z-[85] bg-black/65 backdrop-blur-xs"
          />

          {/* Drawer / Mobile Bottom-Full Sheet */}
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Your WhatsApp order cart"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 360, damping: 36 }}
            className="fixed inset-y-0 right-0 z-[90] flex w-full max-w-md flex-col bg-cream text-charcoal shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b-2 border-gold bg-crimson px-5 py-4 text-white">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-gold" />
                <div>
                  <h2 className="font-display text-xl leading-none tracking-wide">YOUR ORDER</h2>
                  <p className="mt-0.5 text-xs text-cream/85">
                    {totalCount} {totalCount === 1 ? "item" : "items"} selected
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {!isEmpty && (
                  <button
                    type="button"
                    onClick={clearCart}
                    className="font-condensed border border-white/25 px-2.5 py-1 text-xs font-bold tracking-wider text-cream uppercase transition-colors hover:border-gold hover:text-gold"
                  >
                    Clear
                  </button>
                )}
                <button
                  type="button"
                  onClick={closeCart}
                  aria-label="Close cart"
                  className="inline-flex h-9 w-9 items-center justify-center border border-white/25 text-white transition-colors hover:border-gold hover:text-gold"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-5 py-5">
              {isEmpty ? (
                <div className="flex h-full min-h-[260px] flex-col items-center justify-center text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-beige text-crimson">
                    <ShoppingBag className="h-7 w-7" />
                  </div>
                  <h3 className="font-display mt-4 text-2xl text-charcoal">YOUR CART IS EMPTY</h3>
                  <p className="mt-2 max-w-xs text-sm text-charcoal/70">
                    Explore our crispy burgers, wraps, aromatic Arabian mandi, kababs and starters to
                    build your WhatsApp order.
                  </p>
                  <button
                    type="button"
                    onClick={closeCart}
                    className="mt-6 bg-crimson px-6 py-3 font-condensed text-sm font-extrabold tracking-wider text-white uppercase transition-colors hover:bg-deep-red"
                  >
                    Browse Menu
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Line Items */}
                  <ul className="divide-y divide-beige-dark border-y border-beige-dark">
                    {items.map((item) => {
                      const lineTotal = calculateItemTotal(item.unitPrice, item.quantity);
                      return (
                        <li key={item.variantId} className="flex items-start gap-3 py-4">
                          <div className="min-w-0 flex-1">
                            <p className="font-bold leading-snug text-charcoal">{item.name}</p>
                            <p className="mt-0.5 text-xs font-medium text-charcoal/65">
                              {item.variantLabel} · {formatPrice(item.unitPrice)} each
                            </p>
                            <div className="mt-3 flex items-center gap-3">
                              <div className="inline-flex items-center border border-charcoal/20 bg-white">
                                <button
                                  type="button"
                                  onClick={() => decrementItem(item.variantId)}
                                  aria-label={`Decrease quantity of ${item.name} (${item.variantLabel})`}
                                  className="inline-flex h-8 w-8 items-center justify-center text-charcoal hover:bg-beige"
                                >
                                  <Minus className="h-3.5 w-3.5" />
                                </button>
                                <span
                                  aria-live="polite"
                                  className="min-w-8 text-center text-sm font-bold tabular-nums"
                                >
                                  {item.quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => incrementItem(item.variantId)}
                                  aria-label={`Increase quantity of ${item.name} (${item.variantLabel})`}
                                  className="inline-flex h-8 w-8 items-center justify-center text-charcoal hover:bg-beige"
                                >
                                  <Plus className="h-3.5 w-3.5" />
                                </button>
                              </div>
                              <button
                                type="button"
                                onClick={() => removeItem(item.variantId)}
                                aria-label={`Remove ${item.name} (${item.variantLabel})`}
                                className="inline-flex items-center gap-1 text-xs font-semibold text-crimson/80 hover:text-crimson"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                                Remove
                              </button>
                            </div>
                          </div>
                          <p className="font-condensed shrink-0 text-xl font-extrabold text-charcoal tabular-nums">
                            {formatPrice(lineTotal)}
                          </p>
                        </li>
                      );
                    })}
                  </ul>

                  {/* Optional Order Details */}
                  <div className="space-y-4 bg-beige/70 p-4">
                    <h3 className="font-condensed text-sm font-extrabold tracking-[0.12em] text-deep-red uppercase">
                      Optional Details for WhatsApp
                    </h3>

                    <div>
                      <label
                        htmlFor="cart-customer-name"
                        className="mb-1 block text-xs font-bold text-charcoal/80"
                      >
                        Your Name
                      </label>
                      <input
                        id="cart-customer-name"
                        type="text"
                        value={customer.name}
                        onChange={(e) => setCustomerField("name", e.target.value)}
                        placeholder="e.g. Mohammed"
                        className="w-full border border-charcoal/20 bg-white px-3 py-2 text-sm text-charcoal placeholder:text-charcoal/40 focus:border-crimson focus:outline-none"
                      />
                    </div>

                    <div>
                      <span className="mb-1.5 block text-xs font-bold text-charcoal/80">
                        Order Preference
                      </span>
                      <div className="grid grid-cols-3 gap-1.5">
                        {orderTypes.map((type) => {
                          const active = customer.orderType === type;
                          return (
                            <button
                              key={type}
                              type="button"
                              onClick={() => setOrderType(type)}
                              className={
                                active
                                  ? "border border-crimson bg-crimson px-2 py-2 text-[11px] font-bold text-white"
                                  : "border border-charcoal/20 bg-white px-2 py-2 text-[11px] font-bold text-charcoal hover:border-crimson"
                              }
                            >
                              {type === "Dine-in Enquiry" ? "Dine-in" : type}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {customer.orderType === "Delivery" && (
                      <div>
                        <label
                          htmlFor="cart-delivery-address"
                          className="mb-1 block text-xs font-bold text-charcoal/80"
                        >
                          Delivery Address (Optional)
                        </label>
                        <textarea
                          id="cart-delivery-address"
                          rows={2}
                          value={customer.deliveryAddress}
                          onChange={(e) => setCustomerField("deliveryAddress", e.target.value)}
                          placeholder="Area, landmark, house number..."
                          className="w-full border border-charcoal/20 bg-white px-3 py-2 text-sm text-charcoal placeholder:text-charcoal/40 focus:border-crimson focus:outline-none"
                        />
                      </div>
                    )}

                    <div>
                      <label
                        htmlFor="cart-instructions"
                        className="mb-1 block text-xs font-bold text-charcoal/80"
                      >
                        Special Instructions (Optional)
                      </label>
                      <textarea
                        id="cart-instructions"
                        rows={2}
                        value={customer.specialInstructions}
                        onChange={(e) => setCustomerField("specialInstructions", e.target.value)}
                        placeholder="e.g. Please provide extra mayonnaise if available."
                        className="w-full border border-charcoal/20 bg-white px-3 py-2 text-sm text-charcoal placeholder:text-charcoal/40 focus:border-crimson focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Footer Checkout */}
            {!isEmpty && (
              <div className="border-t-2 border-beige-dark bg-white px-5 py-4 shadow-[0_-6px_24px_rgba(0,0,0,0.06)]">
                <div className="flex items-baseline justify-between">
                  <span className="font-condensed text-sm font-bold tracking-wider text-charcoal/70 uppercase">
                    Estimated Subtotal
                  </span>
                  <span className="font-display text-3xl text-charcoal tabular-nums">
                    {formatPrice(subtotal)}
                  </span>
                </div>

                <p className="mt-2 text-[11px] leading-relaxed text-charcoal/70">
                  {restaurant.disclaimer}
                </p>

                <div className="mt-4 space-y-2">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 bg-whatsapp px-5 py-3.5 font-condensed text-base font-extrabold tracking-wider text-white uppercase shadow-md transition-colors hover:bg-whatsapp-hover"
                  >
                    <MessageCircle className="h-5 w-5" />
                    Order on WhatsApp
                    <ExternalLink className="h-4 w-4 opacity-80" />
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="flex w-full items-center justify-center gap-2 border border-charcoal/20 bg-cream px-4 py-2.5 font-condensed text-xs font-extrabold tracking-wider text-charcoal uppercase transition-colors hover:border-crimson hover:text-crimson"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-whatsapp" />
                        Order Message Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        Copy Order Message (Fallback)
                      </>
                    )}
                  </button>
                </div>
                <p className="mt-2 text-center text-[10px] text-charcoal/55">
                  Opens WhatsApp with your prefilled order — your cart stays saved until you clear
                  it.
                </p>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
