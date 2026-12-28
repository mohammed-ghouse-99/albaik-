"use client";

import { useState } from "react";
import Image from "next/image";
import { Check, Minus, Plus, ShoppingBag, UtensilsCrossed } from "lucide-react";
import { getStartingPrice } from "@/data/menu";
import { formatPrice, clampQuantity } from "@/lib/pricing";
import { useCartStore } from "@/store/cart-store";
import { cn } from "@/lib/utils";
import type { MenuItem } from "@/types/menu";

interface MenuItemCardProps {
  item: MenuItem;
}

export function MenuItemCard({ item }: MenuItemCardProps) {
  const availableVariants = item.variants.filter((v) => v.available);
  const [selectedVariantId, setSelectedVariantId] = useState(availableVariants[0]?.id ?? "");
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  const addItem = useCartStore((s) => s.addItem);

  const activeVariant =
    availableVariants.find((v) => v.id === selectedVariantId) ?? availableVariants[0];

  if (!activeVariant) return null;

  const hasMultipleVariants = availableVariants.length > 1;
  const startingPrice = getStartingPrice(item);

  const handleAdd = () => {
    addItem({
      productId: item.id,
      variantId: activeVariant.id,
      name: item.name,
      variantLabel: activeVariant.label,
      categoryId: item.categoryId,
      unitPrice: activeVariant.price,
      quantity,
      image: item.image,
    });
    setJustAdded(true);
    setQuantity(1);
    setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <article className="group flex h-full flex-col overflow-hidden border border-beige-dark bg-white shadow-xs transition-all duration-200 hover:border-crimson/70 hover:shadow-md">
      {/* Dish-Specific Food Visual or Branded Placeholder (never reuses unrelated dish photos) */}
      {item.image ? (
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-charcoal">
          <Image
            src={item.image}
            alt={item.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {item.badge && (
            <span className="font-condensed absolute top-2.5 left-2.5 bg-gold px-2.5 py-0.5 text-[11px] font-extrabold tracking-wider text-charcoal uppercase shadow-sm">
              {item.badge}
            </span>
          )}
        </div>
      ) : (
        <div className="pattern-arabian-light relative flex aspect-[16/7] w-full items-center justify-between border-b border-beige-dark bg-beige/70 px-4">
          <div className="flex items-center gap-2.5 text-deep-red/75">
            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-crimson/25 bg-white">
              <UtensilsCrossed className="h-4 w-4 text-crimson" />
            </div>
            <span className="font-condensed text-xs font-bold tracking-wider uppercase">
              Freshly Prepared · Moin Bagh
            </span>
          </div>
          {item.badge && (
            <span className="font-condensed bg-gold px-2.5 py-0.5 text-[11px] font-extrabold tracking-wider text-charcoal uppercase shadow-xs">
              {item.badge}
            </span>
          )}
        </div>
      )}

      {/* Body */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="text-base font-extrabold leading-snug text-charcoal sm:text-lg">
              {item.name}
            </h3>
            {hasMultipleVariants && (
              <p className="mt-0.5 text-xs font-medium text-charcoal/60">
                Starts at {formatPrice(startingPrice)}
              </p>
            )}
          </div>
          <p className="font-display shrink-0 text-2xl leading-none text-crimson tabular-nums sm:text-[1.75rem]">
            {formatPrice(activeVariant.price)}
          </p>
        </div>

        {/* Variant Selection */}
        {hasMultipleVariants && (
          <div
            role="radiogroup"
            aria-label={`Select option for ${item.name}`}
            className="mt-4 flex flex-wrap gap-2"
          >
            {availableVariants.map((variant) => {
              const selected = variant.id === activeVariant.id;
              return (
                <button
                  key={variant.id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => setSelectedVariantId(variant.id)}
                  className={cn(
                    "font-condensed flex-1 min-w-[92px] border px-2.5 py-1.5 text-left text-xs font-bold tracking-wide uppercase transition-colors",
                    selected
                      ? "border-crimson bg-crimson text-white"
                      : "border-beige-dark bg-cream/70 text-charcoal hover:border-crimson"
                  )}
                >
                  <span className="block leading-tight">{variant.label}</span>
                  <span
                    className={cn(
                      "block text-sm font-extrabold tabular-nums",
                      selected ? "text-gold" : "text-deep-red"
                    )}
                  >
                    {formatPrice(variant.price)}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* Single variant label note — reserves consistent height across row */}
        <p className="mt-2.5 min-h-[1rem] text-[11px] font-medium text-charcoal/65">
          {activeVariant.note ?? ""}
        </p>

        {/* Quantity + Add to Cart */}
        <div className="mt-auto flex items-center gap-2.5 pt-5">
          <div className="inline-flex h-10 items-center border border-beige-dark bg-cream">
            <button
              type="button"
              onClick={() => setQuantity((q) => clampQuantity(q - 1, 1, 50))}
              aria-label={`Decrease quantity for ${item.name}`}
              className="inline-flex h-full w-8 items-center justify-center text-charcoal transition-colors hover:bg-beige"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <span className="min-w-7 text-center text-sm font-extrabold tabular-nums">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((q) => clampQuantity(q + 1, 1, 50))}
              aria-label={`Increase quantity for ${item.name}`}
              className="inline-flex h-full w-8 items-center justify-center text-charcoal transition-colors hover:bg-beige"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className={cn(
              "flex h-10 flex-1 items-center justify-center gap-2 px-3 font-condensed text-sm font-extrabold tracking-wider uppercase transition-all",
              justAdded
                ? "bg-whatsapp text-white"
                : "bg-charcoal text-white hover:bg-crimson"
            )}
          >
            {justAdded ? (
              <>
                <Check className="h-4 w-4" />
                Added!
              </>
            ) : (
              <>
                <ShoppingBag className="h-4 w-4 text-gold" />
                Add · {formatPrice(activeVariant.price * quantity)}
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
