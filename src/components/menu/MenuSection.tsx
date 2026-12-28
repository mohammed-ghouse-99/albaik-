"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { MessageCircle, Search, ShoppingBag, UtensilsCrossed, X } from "lucide-react";
import { getPublishedCategories, getPublishedMenuItems, getStartingPrice } from "@/data/menu";
import { calculateCartCount, calculateCartSubtotal, formatPrice } from "@/lib/pricing";
import { buildWhatsAppUrl, whatsappMessages } from "@/lib/whatsapp";
import { useCartStore } from "@/store/cart-store";
import { cn } from "@/lib/utils";
import { MenuItemCard } from "@/components/menu/MenuItemCard";
import type { MenuCategory, MenuCategoryId, MenuItem } from "@/types/menu";

interface MenuSectionProps {
  activeCategory: MenuCategoryId | "all";
  onCategoryChange: (categoryId: MenuCategoryId | "all") => void;
  headingLevel?: "h1" | "h2";
}

function getCategoryWhatsAppHref(category: MenuCategory): string {
  if (category.id === "broasted-chicken") {
    return buildWhatsAppUrl(whatsappMessages.broastedEnquiry());
  }
  if (category.id === "mutton-mandi") {
    return buildWhatsAppUrl(whatsappMessages.muttonMandiEnquiry());
  }
  return buildWhatsAppUrl(whatsappMessages.categoryEnquiry(category.name));
}

export function MenuSection({
  activeCategory,
  onCategoryChange,
  headingLevel = "h2",
}: MenuSectionProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  const categories = useMemo(() => getPublishedCategories(), []);
  const allItems = useMemo(() => getPublishedMenuItems(), []);

  const cartItems = useCartStore((s) => s.items);
  const hasHydrated = useCartStore((s) => s.hasHydrated);
  const openCart = useCartStore((s) => s.openCart);

  const cartCount = hasHydrated ? calculateCartCount(cartItems) : 0;
  const cartSubtotal = hasHydrated ? calculateCartSubtotal(cartItems) : 0;

  const normalizedQuery = searchQuery.trim().toLowerCase();

  // Global search suggestions (like a search engine) across all categories
  const searchSuggestions = useMemo(() => {
    if (!normalizedQuery) return [];
    const scored: { item: MenuItem; categoryName: string; score: number }[] = [];

    for (const item of allItems) {
      const catName = categories.find((c) => c.id === item.categoryId)?.name ?? "";
      const nameLower = item.name.toLowerCase();
      const catLower = catName.toLowerCase();
      const variantText = item.variants.map((v) => v.label.toLowerCase()).join(" ");

      let score = 0;
      if (nameLower.startsWith(normalizedQuery)) score = 3;
      else if (nameLower.includes(normalizedQuery)) score = 2;
      else if (catLower.includes(normalizedQuery) || variantText.includes(normalizedQuery)) score = 1;

      if (score > 0) {
        scored.push({ item, categoryName: catName, score });
      }
    }

    return scored.sort((a, b) => b.score - a.score).slice(0, 8);
  }, [allItems, categories, normalizedQuery]);

  const showDropdown = searchFocused && normalizedQuery.length > 0;

  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, []);

  const handleSelectSuggestion = (item: MenuItem) => {
    setSearchQuery(item.name);
    setSearchFocused(false);
    setHighlightedIndex(-1);
    if (activeCategory !== "all" && activeCategory !== item.categoryId) {
      onCategoryChange(item.categoryId);
    }
  };

  const filteredItems = useMemo(() => {
    return allItems.filter((item) => {
      const matchesCategory = activeCategory === "all" || item.categoryId === activeCategory;
      if (!matchesCategory) return false;
      if (!normalizedQuery) return true;
      const category = categories.find((c) => c.id === item.categoryId);
      const haystack = `${item.name} ${category?.name ?? ""} ${item.variants
        .map((v) => v.label)
        .join(" ")}`.toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [allItems, activeCategory, normalizedQuery, categories]);

  const visibleCategories = useMemo(() => {
    if (activeCategory === "all") {
      return categories.filter((cat) => {
        if (normalizedQuery) {
          return filteredItems.some((item) => item.categoryId === cat.id);
        }
        return true;
      });
    }
    return categories.filter((cat) => cat.id === activeCategory);
  }, [categories, activeCategory, normalizedQuery, filteredItems]);

  const Heading = headingLevel;

  return (
    <section id="menu" className="bg-cream py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Menu Heading */}
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-condensed text-sm font-extrabold tracking-[0.2em] text-crimson uppercase">
              Digital Menu · INR (₹)
            </p>
            <Heading className="font-display mt-1 text-5xl leading-[0.95] text-charcoal uppercase sm:text-6xl lg:text-7xl">
              EXPLORE <span className="text-crimson">OUR MENU</span>
            </Heading>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-charcoal/75 sm:text-base">
              Pick your favourites, choose Single or Combo, adjust quantity, and send your order
              straight to our WhatsApp team — no account needed.
            </p>
          </div>

          {/* Live Search Engine Input with Autocomplete Dropdown */}
          <div ref={searchContainerRef} className="relative z-40 w-full max-w-md">
            <label htmlFor="menu-search" className="sr-only">
              Search menu items
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-crimson" />
              <input
                id="menu-search"
                type="text"
                role="combobox"
                aria-expanded={showDropdown}
                aria-controls="menu-search-suggestions"
                aria-autocomplete="list"
                autoComplete="off"
                value={searchQuery}
                onFocus={() => setSearchFocused(true)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSearchFocused(true);
                  setHighlightedIndex(-1);
                }}
                onKeyDown={(e) => {
                  if (!showDropdown) return;
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    setHighlightedIndex((prev) =>
                      prev < searchSuggestions.length - 1 ? prev + 1 : 0
                    );
                  } else if (e.key === "ArrowUp") {
                    e.preventDefault();
                    setHighlightedIndex((prev) =>
                      prev > 0 ? prev - 1 : searchSuggestions.length - 1
                    );
                  } else if (e.key === "Enter" && highlightedIndex >= 0) {
                    e.preventDefault();
                    const picked = searchSuggestions[highlightedIndex];
                    if (picked) handleSelectSuggestion(picked.item);
                  } else if (e.key === "Escape") {
                    setSearchFocused(false);
                  }
                }}
                placeholder="Search burgers, mandi, tikka, fries..."
                className="w-full border-2 border-beige-dark bg-white py-3 pr-10 pl-10 text-sm font-medium text-charcoal shadow-xs placeholder:text-charcoal/45 focus:border-crimson focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setHighlightedIndex(-1);
                  }}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-3 -translate-y-1/2 text-charcoal/50 hover:text-crimson"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {showDropdown && (
              <div
                id="menu-search-suggestions"
                role="listbox"
                className="absolute right-0 left-0 mt-1.5 max-h-80 overflow-y-auto border-2 border-crimson/30 bg-white shadow-2xl"
              >
                {searchSuggestions.length === 0 ? (
                  <div className="px-4 py-4 text-sm text-charcoal/70">
                    No dishes found for &ldquo;{searchQuery}&rdquo;.
                  </div>
                ) : (
                  <ul className="divide-y divide-beige-dark">
                    {searchSuggestions.map(({ item, categoryName }, idx) => {
                      const active = idx === highlightedIndex;
                      return (
                        <li key={item.id}>
                          <button
                            type="button"
                            role="option"
                            aria-selected={active}
                            onClick={() => handleSelectSuggestion(item)}
                            className={cn(
                              "flex w-full items-center gap-3 px-3.5 py-2.5 text-left transition-colors",
                              active ? "bg-beige" : "hover:bg-cream"
                            )}
                          >
                            <div className="relative h-10 w-12 shrink-0 overflow-hidden bg-beige">
                              {item.image ? (
                                <Image
                                  src={item.image}
                                  alt={item.name}
                                  fill
                                  sizes="48px"
                                  className="object-cover"
                                />
                              ) : (
                                <div className="flex h-full w-full items-center justify-center text-crimson">
                                  <UtensilsCrossed className="h-4 w-4" />
                                </div>
                              )}
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="truncate text-sm font-bold text-charcoal">{item.name}</p>
                              <p className="truncate text-[11px] font-semibold text-crimson uppercase">
                                {categoryName}
                              </p>
                            </div>
                            <span className="font-display shrink-0 text-lg text-charcoal tabular-nums">
                              {formatPrice(getStartingPrice(item))}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Sticky Category Filter Bar */}
      <div className="sticky top-[74px] z-30 mt-8 border-y border-beige-dark bg-cream/95 shadow-xs backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center gap-2 px-4 py-3 sm:px-6 lg:px-8">
          <div
            role="tablist"
            aria-label="Menu categories"
            className="no-scrollbar flex flex-1 items-center gap-1.5 overflow-x-auto pb-0.5 lg:flex-wrap lg:overflow-visible"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === "all"}
              onClick={() => onCategoryChange("all")}
              className={cn(
                "font-condensed shrink-0 border px-4 py-2 text-sm font-extrabold tracking-wider uppercase transition-colors",
                activeCategory === "all"
                  ? "border-crimson bg-crimson text-white shadow-xs"
                  : "border-beige-dark bg-white text-charcoal hover:border-crimson hover:text-crimson"
              )}
            >
              All Items
            </button>
            {categories.map((cat) => {
              const selected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => onCategoryChange(cat.id)}
                  className={cn(
                    "font-condensed shrink-0 border px-4 py-2 text-sm font-extrabold tracking-wider uppercase transition-colors",
                    selected
                      ? "border-crimson bg-crimson text-white shadow-xs"
                      : "border-beige-dark bg-white text-charcoal hover:border-crimson hover:text-crimson"
                  )}
                >
                  {cat.shortName}
                </button>
              );
            })}
          </div>

          {cartCount > 0 && (
            <button
              type="button"
              onClick={openCart}
              className="hidden shrink-0 items-center gap-2 bg-charcoal px-4 py-2 font-condensed text-sm font-extrabold tracking-wider text-gold uppercase transition-colors hover:bg-deep-red md:inline-flex"
            >
              <ShoppingBag className="h-4 w-4" />
              {cartCount} · {formatPrice(cartSubtotal)}
            </button>
          )}
        </div>
      </div>

      {/* Category Groups */}
      <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        {visibleCategories.length === 0 ? (
          <div className="border-2 border-dashed border-beige-dark bg-white px-6 py-16 text-center">
            <h3 className="font-display text-3xl text-charcoal uppercase">NO MATCHING ITEMS</h3>
            <p className="mt-2 text-sm text-charcoal/70">
              We couldn&apos;t find any menu item matching &ldquo;{searchQuery}&rdquo;. Try another
              search term or browse all categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                onCategoryChange("all");
              }}
              className="mt-6 bg-crimson px-6 py-3 font-condensed text-sm font-extrabold tracking-wider text-white uppercase hover:bg-deep-red"
            >
              Show All Menu Items
            </button>
          </div>
        ) : (
          <div className="space-y-14">
            {visibleCategories.map((category) => {
              const itemsInCategory = filteredItems.filter(
                (item) => item.categoryId === category.id
              );

              if (category.enquiryOnly && itemsInCategory.length === 0) {
                if (normalizedQuery) return null;
                return (
                  <div key={category.id} id={`cat-${category.id}`}>
                    <div className="mb-5 flex flex-wrap items-end justify-between gap-2 border-b-2 border-crimson pb-2.5">
                      <div>
                        <h3 className="font-display text-3xl text-charcoal uppercase sm:text-4xl">
                          {category.name}
                        </h3>
                        <p className="mt-1 text-sm text-charcoal/70">{category.tagline}</p>
                      </div>
                      <span className="font-condensed bg-gold px-2.5 py-1 text-xs font-extrabold tracking-wider text-charcoal uppercase">
                        WhatsApp Enquiry
                      </span>
                    </div>

                    <div className="flex flex-col items-start justify-between gap-5 border border-gold/50 bg-white p-6 shadow-xs sm:flex-row sm:items-center sm:p-8">
                      <div className="max-w-xl">
                        <p className="font-condensed text-xs font-extrabold tracking-[0.16em] text-crimson uppercase">
                          Pricing Confirmed Directly
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-charcoal/80 sm:text-base">
                          {category.enquiryNote}
                        </p>
                      </div>
                      <a
                        href={getCategoryWhatsAppHref(category)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex shrink-0 items-center gap-2 bg-whatsapp px-6 py-3.5 font-condensed text-sm font-extrabold tracking-wider text-white uppercase shadow-md transition-colors hover:bg-whatsapp-hover"
                      >
                        <MessageCircle className="h-4 w-4" />
                        {category.enquiryLabel || "Enquire on WhatsApp"}
                      </a>
                    </div>
                  </div>
                );
              }

              if (itemsInCategory.length === 0) return null;

              return (
                <div key={category.id} id={`cat-${category.id}`}>
                  <div className="mb-6 flex flex-wrap items-end justify-between gap-2 border-b-2 border-crimson pb-2.5">
                    <div>
                      <h3 className="font-display text-3xl text-charcoal uppercase sm:text-4xl">
                        {category.name}
                      </h3>
                      <p className="mt-1 text-sm text-charcoal/70">{category.tagline}</p>
                    </div>
                    <span className="font-condensed text-xs font-extrabold tracking-wider text-charcoal/60 uppercase">
                      {itemsInCategory.length} {itemsInCategory.length === 1 ? "Item" : "Items"}
                    </span>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {itemsInCategory.map((item) => (
                      <MenuItemCard key={item.id} item={item} />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Persistent Bottom Cart Bar when items are in cart */}
      {cartCount > 0 && (
        <div className="fixed inset-x-0 bottom-4 z-30 mx-auto max-w-md px-4 pr-20 sm:pr-4 md:hidden">
          <button
            type="button"
            onClick={openCart}
            className="flex w-full items-center justify-between border-2 border-gold bg-crimson px-4 py-3 text-white shadow-2xl"
          >
            <span className="flex items-center gap-2 font-condensed text-sm font-extrabold tracking-wider uppercase">
              <ShoppingBag className="h-4 w-4 text-gold" />
              {cartCount} {cartCount === 1 ? "Item" : "Items"}
            </span>
            <span className="font-display text-xl tracking-wide text-gold">
              View Cart · {formatPrice(cartSubtotal)}
            </span>
          </button>
        </div>
      )}
    </section>
  );
}
