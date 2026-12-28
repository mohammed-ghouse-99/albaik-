import { beforeEach, describe, expect, it } from "vitest";
import { useCartStore } from "@/store/cart-store";
import { calculateCartSubtotal } from "@/lib/pricing";

describe("cart store integration", () => {
  beforeEach(() => {
    useCartStore.setState({
      items: [],
      customer: {
        name: "",
        orderType: "Takeaway",
        deliveryAddress: "",
        specialInstructions: "",
      },
      isOpen: false,
    });
  });

  it("adds items, keeps distinct variants separate, and merges matching variants", () => {
    const store = useCartStore.getState();

    store.addItem({
      productId: "burger-chicken-zinger",
      variantId: "burger-chicken-zinger-single",
      name: "Chicken Zinger",
      variantLabel: "Single",
      categoryId: "burgers",
      unitPrice: 120,
      quantity: 1,
    });

    store.addItem({
      productId: "burger-chicken-zinger",
      variantId: "burger-chicken-zinger-combo",
      name: "Chicken Zinger",
      variantLabel: "Combo",
      categoryId: "burgers",
      unitPrice: 179,
      quantity: 2,
    });

    store.addItem({
      productId: "burger-chicken-zinger",
      variantId: "burger-chicken-zinger-single",
      name: "Chicken Zinger",
      variantLabel: "Single",
      categoryId: "burgers",
      unitPrice: 120,
      quantity: 1,
    });

    const items = useCartStore.getState().items;
    expect(items).toHaveLength(2);
    expect(items[0].quantity).toBe(2);
    expect(items[1].quantity).toBe(2);
    expect(calculateCartSubtotal(items)).toBe(2 * 120 + 2 * 179);
  });

  it("increments, decrements, removes at zero, and clears cart", () => {
    const store = useCartStore.getState();

    store.addItem({
      productId: "fries-french",
      variantId: "fries-french-medium",
      name: "French Fries",
      variantLabel: "Medium",
      categoryId: "lite-bites",
      unitPrice: 89,
      quantity: 1,
    });

    store.incrementItem("fries-french-medium");
    expect(useCartStore.getState().items[0].quantity).toBe(2);

    store.decrementItem("fries-french-medium");
    expect(useCartStore.getState().items[0].quantity).toBe(1);

    store.decrementItem("fries-french-medium");
    expect(useCartStore.getState().items).toHaveLength(0);

    store.addItem({
      productId: "bread-paratha",
      variantId: "bread-paratha-1pc",
      name: "Paratha",
      variantLabel: "1 Piece",
      categoryId: "rotis-bread",
      unitPrice: 15,
      quantity: 3,
    });
    store.clearCart();
    expect(useCartStore.getState().items).toHaveLength(0);
  });

  it("reconciles cart against menu catalogue (drops unpublished items and syncs prices)", () => {
    useCartStore.setState({
      items: [
        {
          productId: "burger-chicken-zinger",
          variantId: "burger-chicken-zinger-combo",
          name: "Stale Name",
          variantLabel: "Combo",
          categoryId: "burgers",
          unitPrice: 999,
          quantity: 1,
        },
        {
          productId: "mandi-mutton-boiled",
          variantId: "mandi-mutton-boiled-1pc",
          name: "Mutton Mandi Boiled",
          variantLabel: "1 Piece",
          categoryId: "mutton-mandi",
          unitPrice: 260,
          quantity: 1,
        },
      ],
    });

    useCartStore.getState().reconcileWithMenu();

    const items = useCartStore.getState().items;
    expect(items).toHaveLength(1);
    expect(items[0].name).toBe("Chicken Zinger");
    expect(items[0].unitPrice).toBe(179);
  });
});
