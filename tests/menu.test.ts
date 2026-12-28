import { describe, expect, it } from "vitest";
import {
  findMenuItemAndVariant,
  getPublishedMenuItems,
  menuCategories,
  menuItems,
} from "@/data/menu";

describe("menu catalogue integrity", () => {
  it("has globally unique item IDs and variant IDs", () => {
    const itemIds = new Set<string>();
    const variantIds = new Set<string>();

    for (const item of menuItems) {
      expect(itemIds.has(item.id)).toBe(false);
      itemIds.add(item.id);
      for (const v of item.variants) {
        expect(variantIds.has(v.id)).toBe(false);
        variantIds.add(v.id);
        expect(Number.isInteger(v.price)).toBe(true);
        expect(v.price).toBeGreaterThan(0);
      }
    }
  });

  it("matches verified supplied prices from the menu board", () => {
    expect(findMenuItemAndVariant("burger-albaik-signature", "burger-albaik-signature-single")?.variant.price).toBe(159);
    expect(findMenuItemAndVariant("burger-albaik-signature", "burger-albaik-signature-combo")?.variant.price).toBe(200);
    expect(findMenuItemAndVariant("burger-chicken-zinger", "burger-chicken-zinger-single")?.variant.price).toBe(120);
    expect(findMenuItemAndVariant("burger-chicken-zinger", "burger-chicken-zinger-combo")?.variant.price).toBe(179);
    expect(findMenuItemAndVariant("wrap-jumbo-double", "wrap-jumbo-double-single")?.variant.price).toBe(189);
    expect(findMenuItemAndVariant("wrap-jumbo-double", "wrap-jumbo-double-combo")?.variant.price).toBe(220);
    expect(findMenuItemAndVariant("pizza-albaik-special", "pizza-albaik-special-regular")?.variant.price).toBe(279);
    expect(findMenuItemAndVariant("fries-loaded", "fries-loaded-large")?.variant.price).toBe(189);
    expect(findMenuItemAndVariant("mandi-chicken-juicy", "mandi-chicken-juicy-4pc")?.variant.price).toBe(800);
    expect(findMenuItemAndVariant("mandi-fish-broasted", "mandi-fish-broasted-2pc")?.variant.price).toBe(600);
    expect(findMenuItemAndVariant("starter-ohad-combo", "starter-ohad-combo-single")?.variant.price).toBe(350);
    expect(findMenuItemAndVariant("kabab-pahadi-chicken-tikka", "kabab-pahadi-chicken-tikka-full")?.variant.price).toBe(350);
    expect(findMenuItemAndVariant("bread-paratha", "bread-paratha-1pc")?.variant.price).toBe(15);
    expect(findMenuItemAndVariant("bread-rumali-roti", "bread-rumali-roti-1pc")?.variant.price).toBe(20);
    expect(findMenuItemAndVariant("extra-juicy-mutton", "extra-juicy-mutton-1pc")?.variant.price).toBe(190);
  });

  it("keeps unverified mutton (beef) mandi and photo-glare kababs unpublished", () => {
    const published = getPublishedMenuItems();
    expect(published.some((i) => i.categoryId === "mutton-mandi")).toBe(false);
    expect(published.some((i) => i.id === "kabab-unverified-1")).toBe(false);
    expect(published.some((i) => i.id === "kabab-unverified-2")).toBe(false);
  });

  it("includes all 13 requested categories in the explorer", () => {
    expect(menuCategories.length).toBe(13);
  });

  it("never reuses the same dish image across different published menu items", () => {
    const publishedWithImages = getPublishedMenuItems().filter((i) => Boolean(i.image));
    const seen = new Set<string>();
    for (const item of publishedWithImages) {
      expect(seen.has(item.image!)).toBe(false);
      seen.add(item.image!);
    }
  });
});
