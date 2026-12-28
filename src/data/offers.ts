import type { OfferItem } from "@/types/menu";

/**
 * Optional structured offers configuration.
 * Do NOT add fabricated discounts, promotional prices, or expiry dates.
 * Only set `active: true` for verified, genuine offers supplied by the restaurant owner.
 */
export const offers: OfferItem[] = [];

export function getActiveOffers(): OfferItem[] {
  return offers.filter((offer) => offer.active);
}
