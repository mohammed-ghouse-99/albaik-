"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, MessageCircle, ShoppingBag, X, Mail, MapPin, Phone, Instagram } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { restaurant } from "@/config/restaurant";
import { BrandMark } from "@/components/ui/BrandMark";
import { buildWhatsAppUrl, whatsappMessages } from "@/lib/whatsapp";
import { calculateCartCount } from "@/lib/pricing";
import { useCartStore } from "@/store/cart-store";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Our Menu", href: "/menu" },
  { label: "About Us", href: "/about" },
  { label: "Family Dining", href: "/family-dining" },
  { label: "Offers", href: "/offers" },
  { label: "Visit Us", href: "/visit-us" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const items = useCartStore((s) => s.items);
  const hasHydrated = useCartStore((s) => s.hasHydrated);
  const openCart = useCartStore((s) => s.openCart);

  const itemCount = hasHydrated ? calculateCartCount(items) : 0;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          scrolled || pathname !== "/"
            ? "border-b border-gold/25 bg-crimson-dark/96 shadow-lg backdrop-blur-md"
            : "bg-gradient-to-b from-charcoal/85 via-charcoal/45 to-transparent"
        )}
      >
        <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          {/* Brand Identity */}
          <Link
            href="/"
            className="flex min-w-0 items-center gap-2.5 sm:gap-3"
            aria-label={restaurant.name}
          >
            <BrandMark size="sm" priority className="sm:h-11 sm:w-11" />
            <div className="min-w-0 leading-none">
              <span className="font-display block truncate text-lg tracking-wide text-white sm:text-xl">
                AL BAIK
              </span>
              <span className="font-condensed block truncate text-[11px] font-bold tracking-[0.14em] text-gold uppercase sm:text-xs">
                Hyderabad · by OHAD
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-5 lg:flex xl:gap-6">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "font-condensed text-[15px] font-bold tracking-wider uppercase transition-colors hover:text-gold",
                    active ? "text-gold" : "text-cream/90"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Cart Button */}
            <button
              type="button"
              onClick={openCart}
              aria-label={`Open shopping cart with ${itemCount} ${itemCount === 1 ? "item" : "items"}`}
              className="relative inline-flex h-10 items-center gap-2 border border-gold/40 bg-charcoal/60 px-3 text-white transition-colors hover:border-gold hover:bg-crimson sm:px-3.5"
            >
              <ShoppingBag className="h-4 w-4 text-gold" />
              <span className="font-condensed hidden text-sm font-bold tracking-wider uppercase sm:inline">
                Cart
              </span>
              <AnimatePresence mode="popLayout">
                {itemCount > 0 && (
                  <motion.span
                    key={itemCount}
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.6, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 500, damping: 24 }}
                    className="flex h-5 min-w-5 items-center justify-center rounded-full bg-gold px-1 text-[11px] font-extrabold text-charcoal"
                  >
                    {itemCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            {/* Desktop WhatsApp CTA */}
            <a
              href={buildWhatsAppUrl(whatsappMessages.placeOrderDirect())}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 bg-gold px-4 py-2.5 font-condensed text-sm font-extrabold tracking-wider text-charcoal uppercase transition-colors hover:bg-gold-hover sm:inline-flex"
            >
              <MessageCircle className="h-4 w-4 fill-charcoal/15" />
              Order on WhatsApp
            </a>

            {/* Mobile WhatsApp Quick Icon */}
            <a
              href={buildWhatsAppUrl(whatsappMessages.placeOrderDirect())}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Order on WhatsApp"
              className="inline-flex h-10 w-10 items-center justify-center bg-whatsapp text-white transition-colors hover:bg-whatsapp-hover sm:hidden"
            >
              <MessageCircle className="h-5 w-5" />
            </a>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center border border-white/25 text-white transition-colors hover:border-gold hover:text-gold lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 z-[70] bg-black/70 backdrop-blur-xs lg:hidden"
            />
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 360, damping: 34 }}
              className="fixed inset-y-0 right-0 z-[80] flex w-[84vw] max-w-sm flex-col bg-crimson-dark text-cream shadow-2xl lg:hidden"
            >
              <div className="flex items-center justify-between border-b border-gold/25 px-5 py-4">
                <div className="flex items-center gap-3">
                  <BrandMark size="sm" />
                  <div>
                    <p className="font-display text-lg leading-none text-white">AL BAIK</p>
                    <p className="font-condensed text-[11px] font-bold tracking-[0.12em] text-gold uppercase">
                      by OHAD Group
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-9 w-9 items-center justify-center border border-white/20 text-cream hover:border-gold hover:text-gold"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav aria-label="Mobile links" className="flex-1 overflow-y-auto px-5 py-6">
                <ul className="space-y-1">
                  {navLinks.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="font-display flex items-center justify-between border-b border-white/10 py-3.5 text-2xl tracking-wide text-white transition-colors hover:text-gold"
                      >
                        <span>{link.label}</span>
                        <span className="text-gold/60">→</span>
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link
                      href="/menu"
                      onClick={() => setMobileMenuOpen(false)}
                      className="font-display flex items-center justify-between border-b border-white/10 py-3.5 text-2xl tracking-wide text-gold transition-colors hover:text-white"
                    >
                      <span>Full Digital Menu</span>
                      <span>→</span>
                    </Link>
                  </li>
                </ul>

                <div className="mt-8 space-y-3">
                  <a
                    href={buildWhatsAppUrl(whatsappMessages.placeOrderDirect())}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 bg-gold px-4 py-3.5 font-condensed text-base font-extrabold tracking-wider text-charcoal uppercase"
                  >
                    <MessageCircle className="h-5 w-5" />
                    Order on WhatsApp
                  </a>
                  <a
                    href={restaurant.telUrl}
                    className="flex w-full items-center justify-center gap-2 border border-gold/40 px-4 py-3 font-condensed text-sm font-bold tracking-wider text-cream uppercase"
                  >
                    <Phone className="h-4 w-4 text-gold" />
                    Call {restaurant.phoneDisplay}
                  </a>
                </div>
              </nav>

              <div className="border-t border-gold/20 bg-charcoal/50 px-5 py-4 text-xs text-cream/80">
                <p className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
                  <span>{restaurant.location}</span>
                </p>
                <a
                  href={restaurant.emailUrl}
                  className="mt-2 flex items-center gap-2 break-all text-cream/90 hover:text-gold"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0 text-gold" />
                  {restaurant.email}
                </a>
                <a
                  href={restaurant.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-2 font-semibold text-gold hover:underline"
                >
                  <Instagram className="h-3.5 w-3.5" />
                  {restaurant.instagramHandle}
                </a>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
