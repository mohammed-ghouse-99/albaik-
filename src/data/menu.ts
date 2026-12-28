import type { MenuCategory, MenuItem } from "@/types/menu";

/**
 * Editable restaurant menu catalogue for AL BAIK Hyderabad by OHAD Group.
 *
 * Pricing notes:
 * - All prices are stored as whole Indian Rupees (integer).
 * - Set `available: false` on an item or variant to hide it from ordering without deleting it.
 * - Items with `published: false` are intentionally excluded from live customer ordering
 *   until the owner confirms exact wording/meat descriptions/prices.
 * - Update prices here — no UI component changes are required.
 */

export const MENU_IMAGES = {
  heroFeast: "/food/hero-feast.jpg",
  broastedChicken: "/food/broasted-chicken.jpg",
  chickenMandi: "/food/chicken-mandi.jpg",
  signatureBurger: "/food/signature-burger.jpg",
  wrapsFries: "/food/wraps-fries.jpg",
  chickenPizza: "/food/chicken-pizza.jpg",
  frenchFries: "/food/french-fries.jpg",
  kababPlatter: "/food/kabab-platter.jpg",
  seafoodStarters: "/food/seafood-starters.jpg",
  curryBread: "/food/curry-bread.jpg",
  familyDining: "/food/family-dining.jpg",
} as const;

export const menuCategories: MenuCategory[] = [
  {
    id: "broasted-chicken",
    name: "Broasted Chicken",
    shortName: "Broasted",
    tagline: "Ask our team on WhatsApp for today's broasted chicken options & prices.",
    image: MENU_IMAGES.broastedChicken,
    imageAlt: "Golden crispy broasted fried chicken with garlic dip",
    published: true,
    enquiryOnly: true,
    enquiryLabel: "Enquire on WhatsApp",
    enquiryNote:
      "Standalone Broasted Chicken pricing is not listed on the supplied board. Message us on WhatsApp for current packs and prices.",
    verificationStatus: "pending_owner_confirmation",
    verificationNote: "Owner to supply standalone broasted chicken pack names and prices.",
  },
  {
    id: "burgers",
    name: "Burgers",
    shortName: "Burgers",
    tagline: "Single or Combo — combos include fries & a small cold drink as noted on the menu.",
    image: MENU_IMAGES.signatureBurger,
    imageAlt: "Crispy stacked signature chicken burger with melted cheese and fries",
    published: true,
    verificationStatus: "verified",
    verificationNote: "Confirm any combo exceptions with the owner.",
  },
  {
    id: "wraps",
    name: "Wraps",
    shortName: "Wraps",
    tagline: "Single or Combo — combos include fries & a small cold drink as noted on the menu.",
    image: MENU_IMAGES.wrapsFries,
    imageAlt: "Sliced crispy chicken tortilla wraps alongside loaded fries",
    published: true,
    verificationStatus: "verified",
  },
  {
    id: "pizza",
    name: "Pizza",
    shortName: "Pizza",
    tagline: "Freshly baked chicken pizzas. Confirm exact pizza size with our team.",
    image: MENU_IMAGES.chickenPizza,
    imageAlt: "Freshly baked chicken tikka pizza with melted mozzarella",
    published: true,
    verificationStatus: "verified",
    verificationNote: "Menu board appears to indicate 8-inch size. Confirm before displaying size.",
  },
  {
    id: "lite-bites",
    name: "Lite Bites",
    shortName: "Lite Bites",
    tagline: "Golden fries in Medium and Large portions.",
    image: MENU_IMAGES.frenchFries,
    imageAlt: "Crispy golden French fries and loaded cheese fries",
    published: true,
    verificationStatus: "verified",
  },
  {
    id: "chicken-mandi",
    name: "Chicken Mandi",
    shortName: "Chicken Mandi",
    tagline: "Classic and Juicy Arabian chicken mandi in 1, 2, or 4 piece servings.",
    image: MENU_IMAGES.chickenMandi,
    imageAlt: "Traditional platter of fragrant saffron Arabian chicken mandi",
    published: true,
    verificationStatus: "verified",
  },
  {
    id: "mutton-mandi",
    name: "Mutton (Beef) Mandi",
    shortName: "Mutton Mandi",
    tagline: "Enquire on WhatsApp while we confirm the exact meat description and availability.",
    image: MENU_IMAGES.chickenMandi,
    imageAlt: "Arabian mandi platter with aromatic basmati rice",
    published: true,
    enquiryOnly: true,
    enquiryLabel: "Confirm on WhatsApp",
    enquiryNote:
      "Menu wording is pending owner confirmation before online cart publication. Please enquire on WhatsApp for exact availability and pricing.",
    verificationStatus: "pending_owner_confirmation",
    verificationNote:
      "Original menu board lists 'Mutton (Beef) Mandi'. Owner must confirm exact meat description before publishing items to cart.",
  },
  {
    id: "fish-mandi",
    name: "Fish Mandi",
    shortName: "Fish Mandi",
    tagline: "Classic, Juicy, and Broasted fish mandi in 1 or 2 piece servings.",
    image: MENU_IMAGES.seafoodStarters,
    imageAlt: "Golden fried fish and Arabian mandi platter",
    published: true,
    verificationStatus: "verified",
  },
  {
    id: "starters",
    name: "Starters",
    shortName: "Starters",
    tagline: "Crispy fish starters, prawns fry, and Ohad Combo.",
    image: MENU_IMAGES.seafoodStarters,
    imageAlt: "Crispy seafood starter platter with fish fillets and prawns",
    published: true,
    verificationStatus: "verified",
  },
  {
    id: "kabab-starters",
    name: "Kabab Starters",
    shortName: "Kababs",
    tagline: "Grilled seekh kabab and tikka starters in Single and Full portions.",
    image: MENU_IMAGES.kababPlatter,
    imageAlt: "Charcoal-grilled chicken tikka and seekh kabab platter",
    published: true,
    verificationStatus: "verified",
    verificationNote:
      "Two additional kabab entries were obscured by glare in the supplied photo (Single ₹150; and Single ₹250 / Full ₹450). Kept unpublished pending owner verification.",
  },
  {
    id: "curry-items",
    name: "Curry Items",
    shortName: "Curries",
    tagline: "Butter Chicken, Mutton Masala, Mutton Chatpata, and Fish Masala.",
    image: MENU_IMAGES.curryBread,
    imageAlt: "Rich Indian curry served with warm paratha and roti",
    published: true,
    verificationStatus: "verified",
  },
  {
    id: "rotis-bread",
    name: "Rotis & Bread",
    shortName: "Rotis",
    tagline: "Fresh Paratha and Rumali Roti.",
    image: MENU_IMAGES.curryBread,
    imageAlt: "Warm flaky paratha and thin rumali roti",
    published: true,
    verificationStatus: "verified",
  },
  {
    id: "extra-items",
    name: "Extra Items",
    shortName: "Extras",
    tagline: "Add mayonnaise, mandi rice, or extra pieces to your meal.",
    image: MENU_IMAGES.chickenMandi,
    imageAlt: "Extra Arabian mandi rice and add-on pieces",
    published: true,
    verificationStatus: "verified",
  },
];

export const menuItems: MenuItem[] = [
  // =========================================================
  // BURGERS
  // =========================================================
  {
    id: "burger-albaik-signature",
    categoryId: "burgers",
    name: "AL-BAIK Signature Burger",
    image: MENU_IMAGES.signatureBurger,
    available: true,
    published: true,
    featured: true,
    badge: "Signature",
    verificationStatus: "verified",
    variants: [
      { id: "burger-albaik-signature-single", label: "Single", price: 159, available: true },
      {
        id: "burger-albaik-signature-combo",
        label: "Combo",
        price: 200,
        available: true,
        note: "Burger, fries & small cold drink",
      },
    ],
  },
  {
    id: "burger-chicken-zinger",
    categoryId: "burgers",
    name: "Chicken Zinger",
    image: MENU_IMAGES.signatureBurger,
    available: true,
    published: true,
    featured: true,
    verificationStatus: "verified",
    variants: [
      { id: "burger-chicken-zinger-single", label: "Single", price: 120, available: true },
      {
        id: "burger-chicken-zinger-combo",
        label: "Combo",
        price: 179,
        available: true,
        note: "Burger, fries & small cold drink",
      },
    ],
  },
  {
    id: "burger-double-mac",
    categoryId: "burgers",
    name: "Double Mac Burger",
    image: MENU_IMAGES.signatureBurger,
    available: true,
    published: true,
    featured: true,
    verificationStatus: "verified",
    variants: [
      { id: "burger-double-mac-single", label: "Single", price: 199, available: true },
      {
        id: "burger-double-mac-combo",
        label: "Combo",
        price: 249,
        available: true,
        note: "Burger, fries & small cold drink",
      },
    ],
  },
  {
    id: "burger-fish",
    categoryId: "burgers",
    name: "Fish Burger",
    image: MENU_IMAGES.signatureBurger,
    available: true,
    published: true,
    verificationStatus: "verified",
    variants: [
      { id: "burger-fish-single", label: "Single", price: 149, available: true },
      {
        id: "burger-fish-combo",
        label: "Combo",
        price: 199,
        available: true,
        note: "Burger, fries & small cold drink",
      },
    ],
  },
  {
    id: "burger-spicy",
    categoryId: "burgers",
    name: "Spicy Burger",
    image: MENU_IMAGES.signatureBurger,
    available: true,
    published: true,
    verificationStatus: "verified",
    variants: [
      { id: "burger-spicy-single", label: "Single", price: 140, available: true },
      {
        id: "burger-spicy-combo",
        label: "Combo",
        price: 190,
        available: true,
        note: "Burger, fries & small cold drink",
      },
    ],
  },
  {
    id: "burger-special-coleslaw",
    categoryId: "burgers",
    name: "AL-BAIK Special Coleslaw Burger",
    image: MENU_IMAGES.signatureBurger,
    available: true,
    published: true,
    verificationStatus: "verified",
    variants: [
      { id: "burger-special-coleslaw-single", label: "Single", price: 160, available: true },
      {
        id: "burger-special-coleslaw-combo",
        label: "Combo",
        price: 199,
        available: true,
        note: "Burger, fries & small cold drink",
      },
    ],
  },

  // =========================================================
  // WRAPS
  // =========================================================
  {
    id: "wrap-chicken",
    categoryId: "wraps",
    name: "Chicken Wrap",
    image: MENU_IMAGES.wrapsFries,
    available: true,
    published: true,
    verificationStatus: "verified",
    variants: [
      { id: "wrap-chicken-single", label: "Single", price: 130, available: true },
      {
        id: "wrap-chicken-combo",
        label: "Combo",
        price: 169,
        available: true,
        note: "Wrap, fries & small cold drink",
      },
    ],
  },
  {
    id: "wrap-mexican-chicken",
    categoryId: "wraps",
    name: "Mexican Chicken Wrap",
    image: MENU_IMAGES.wrapsFries,
    available: true,
    published: true,
    verificationStatus: "verified",
    variants: [
      { id: "wrap-mexican-chicken-single", label: "Single", price: 140, available: true },
      {
        id: "wrap-mexican-chicken-combo",
        label: "Combo",
        price: 179,
        available: true,
        note: "Wrap, fries & small cold drink",
      },
    ],
  },
  {
    id: "wrap-jumbo-double",
    categoryId: "wraps",
    name: "Jumbo Double Wrap",
    image: MENU_IMAGES.wrapsFries,
    available: true,
    published: true,
    featured: true,
    verificationStatus: "verified",
    variants: [
      { id: "wrap-jumbo-double-single", label: "Single", price: 189, available: true },
      {
        id: "wrap-jumbo-double-combo",
        label: "Combo",
        price: 220,
        available: true,
        note: "Wrap, fries & small cold drink",
      },
    ],
  },
  {
    id: "wrap-fish",
    categoryId: "wraps",
    name: "Fish Wrap",
    image: MENU_IMAGES.wrapsFries,
    available: true,
    published: true,
    verificationStatus: "verified",
    variants: [
      { id: "wrap-fish-single", label: "Single", price: 160, available: true },
      {
        id: "wrap-fish-combo",
        label: "Combo",
        price: 199,
        available: true,
        note: "Wrap, fries & small cold drink",
      },
    ],
  },

  // =========================================================
  // PIZZA (size pending owner confirmation)
  // =========================================================
  {
    id: "pizza-albaik-special",
    categoryId: "pizza",
    name: "AL-BAIK Special Pizza",
    image: MENU_IMAGES.chickenPizza,
    available: true,
    published: true,
    badge: "Special",
    verificationStatus: "verified",
    verificationNote: "Confirm pizza size (menu board appears to indicate 8-inch).",
    variants: [{ id: "pizza-albaik-special-regular", label: "Regular", price: 279, available: true }],
  },
  {
    id: "pizza-chicken-italian",
    categoryId: "pizza",
    name: "Chicken Italian Pizza",
    image: MENU_IMAGES.chickenPizza,
    available: true,
    published: true,
    verificationStatus: "verified",
    variants: [{ id: "pizza-chicken-italian-regular", label: "Regular", price: 249, available: true }],
  },
  {
    id: "pizza-chicken-tikka",
    categoryId: "pizza",
    name: "Chicken Tikka Pizza",
    image: MENU_IMAGES.chickenPizza,
    available: true,
    published: true,
    verificationStatus: "verified",
    variants: [{ id: "pizza-chicken-tikka-regular", label: "Regular", price: 229, available: true }],
  },
  {
    id: "pizza-chicken-margherita",
    categoryId: "pizza",
    name: "Chicken Margherita Pizza",
    image: MENU_IMAGES.chickenPizza,
    available: true,
    published: true,
    verificationStatus: "verified",
    variants: [{ id: "pizza-chicken-margherita-regular", label: "Regular", price: 229, available: true }],
  },
  {
    id: "pizza-chicken-peri-peri",
    categoryId: "pizza",
    name: "Chicken Peri Peri Pizza",
    image: MENU_IMAGES.chickenPizza,
    available: true,
    published: true,
    verificationStatus: "verified",
    variants: [{ id: "pizza-chicken-peri-peri-regular", label: "Regular", price: 229, available: true }],
  },
  {
    id: "pizza-chicken-bbq",
    categoryId: "pizza",
    name: "Chicken BBQ Pizza",
    image: MENU_IMAGES.chickenPizza,
    available: true,
    published: true,
    verificationStatus: "verified",
    variants: [{ id: "pizza-chicken-bbq-regular", label: "Regular", price: 229, available: true }],
  },

  // =========================================================
  // LITE BITES
  // =========================================================
  {
    id: "fries-french",
    categoryId: "lite-bites",
    name: "French Fries",
    image: MENU_IMAGES.frenchFries,
    available: true,
    published: true,
    verificationStatus: "verified",
    variants: [
      { id: "fries-french-medium", label: "Medium", price: 89, available: true },
      { id: "fries-french-large", label: "Large", price: 129, available: true },
    ],
  },
  {
    id: "fries-peri-peri",
    categoryId: "lite-bites",
    name: "Peri Peri Fries",
    image: MENU_IMAGES.frenchFries,
    available: true,
    published: true,
    verificationStatus: "verified",
    variants: [
      { id: "fries-peri-peri-medium", label: "Medium", price: 110, available: true },
      { id: "fries-peri-peri-large", label: "Large", price: 149, available: true },
    ],
  },
  {
    id: "fries-cheese",
    categoryId: "lite-bites",
    name: "Cheese Fries",
    image: MENU_IMAGES.frenchFries,
    available: true,
    published: true,
    verificationStatus: "verified",
    variants: [
      { id: "fries-cheese-medium", label: "Medium", price: 149, available: true },
      { id: "fries-cheese-large", label: "Large", price: 179, available: true },
    ],
  },
  {
    id: "fries-loaded",
    categoryId: "lite-bites",
    name: "Loaded Fries",
    image: MENU_IMAGES.frenchFries,
    available: true,
    published: true,
    featured: true,
    verificationStatus: "verified",
    variants: [
      { id: "fries-loaded-medium", label: "Medium", price: 149, available: true },
      { id: "fries-loaded-large", label: "Large", price: 189, available: true },
    ],
  },

  // =========================================================
  // CHICKEN MANDI
  // =========================================================
  {
    id: "mandi-chicken",
    categoryId: "chicken-mandi",
    name: "Chicken Mandi",
    image: MENU_IMAGES.chickenMandi,
    available: true,
    published: true,
    featured: true,
    verificationStatus: "verified",
    variants: [
      { id: "mandi-chicken-1pc", label: "1 Piece", price: 220, available: true },
      { id: "mandi-chicken-2pc", label: "2 Pieces", price: 400, available: true },
      { id: "mandi-chicken-4pc", label: "4 Pieces", price: 700, available: true },
    ],
  },
  {
    id: "mandi-chicken-juicy",
    categoryId: "chicken-mandi",
    name: "Chicken Juicy Mandi",
    image: MENU_IMAGES.chickenMandi,
    available: true,
    published: true,
    featured: true,
    badge: "Popular Choice",
    verificationStatus: "verified",
    variants: [
      { id: "mandi-chicken-juicy-1pc", label: "1 Piece", price: 250, available: true },
      { id: "mandi-chicken-juicy-2pc", label: "2 Pieces", price: 450, available: true },
      { id: "mandi-chicken-juicy-4pc", label: "4 Pieces", price: 800, available: true },
    ],
  },

  // =========================================================
  // MUTTON (BEEF) MANDI — UNPUBLISHED PENDING OWNER CONFIRMATION
  // Flip `published: true` once owner confirms exact meat wording.
  // =========================================================
  {
    id: "mandi-mutton-boiled",
    categoryId: "mutton-mandi",
    name: "Mutton Mandi Boiled",
    image: MENU_IMAGES.chickenMandi,
    available: false,
    published: false,
    verificationStatus: "pending_owner_confirmation",
    verificationNote: "Original board reads 'MUTTON (BEEF) MANDI'. Confirm exact meat description before publishing.",
    variants: [
      { id: "mandi-mutton-boiled-1pc", label: "1 Piece", price: 260, available: false },
      { id: "mandi-mutton-boiled-2pc", label: "2 Pieces", price: 500, available: false },
    ],
  },
  {
    id: "mandi-mutton-fry",
    categoryId: "mutton-mandi",
    name: "Mutton Fry Mandi",
    image: MENU_IMAGES.chickenMandi,
    available: false,
    published: false,
    verificationStatus: "pending_owner_confirmation",
    verificationNote: "Original board reads 'MUTTON (BEEF) MANDI'. Confirm exact meat description before publishing.",
    variants: [
      { id: "mandi-mutton-fry-1pc", label: "1 Piece", price: 280, available: false },
      { id: "mandi-mutton-fry-2pc", label: "2 Pieces", price: 540, available: false },
    ],
  },
  {
    id: "mandi-mutton-juicy",
    categoryId: "mutton-mandi",
    name: "Mutton Juicy Mandi",
    image: MENU_IMAGES.chickenMandi,
    available: false,
    published: false,
    verificationStatus: "pending_owner_confirmation",
    verificationNote: "Original board reads 'MUTTON (BEEF) MANDI'. Confirm exact meat description before publishing.",
    variants: [
      { id: "mandi-mutton-juicy-1pc", label: "1 Piece", price: 320, available: false },
      { id: "mandi-mutton-juicy-2pc", label: "2 Pieces", price: 600, available: false },
    ],
  },

  // =========================================================
  // FISH MANDI
  // =========================================================
  {
    id: "mandi-fish",
    categoryId: "fish-mandi",
    name: "Fish Mandi",
    image: MENU_IMAGES.seafoodStarters,
    available: true,
    published: true,
    verificationStatus: "verified",
    variants: [
      { id: "mandi-fish-1pc", label: "1 Piece", price: 320, available: true },
      { id: "mandi-fish-2pc", label: "2 Pieces", price: 520, available: true },
    ],
  },
  {
    id: "mandi-fish-juicy",
    categoryId: "fish-mandi",
    name: "Fish Juicy Mandi",
    image: MENU_IMAGES.seafoodStarters,
    available: true,
    published: true,
    verificationStatus: "verified",
    variants: [
      { id: "mandi-fish-juicy-1pc", label: "1 Piece", price: 350, available: true },
      { id: "mandi-fish-juicy-2pc", label: "2 Pieces", price: 600, available: true },
    ],
  },
  {
    id: "mandi-fish-broasted",
    categoryId: "fish-mandi",
    name: "Fish Broasted Mandi",
    image: MENU_IMAGES.seafoodStarters,
    available: true,
    published: true,
    verificationStatus: "verified",
    variants: [
      { id: "mandi-fish-broasted-1pc", label: "1 Piece", price: 350, available: true },
      { id: "mandi-fish-broasted-2pc", label: "2 Pieces", price: 600, available: true },
    ],
  },

  // =========================================================
  // STARTERS
  // =========================================================
  {
    id: "starter-pepper-fish",
    categoryId: "starters",
    name: "Pepper Fish",
    image: MENU_IMAGES.seafoodStarters,
    available: true,
    published: true,
    verificationStatus: "verified",
    variants: [
      { id: "starter-pepper-fish-single", label: "Single", price: 140, available: true },
      { id: "starter-pepper-fish-full", label: "Full", price: 260, available: true },
    ],
  },
  {
    id: "starter-broasted-fish",
    categoryId: "starters",
    name: "Broasted Fish",
    image: MENU_IMAGES.seafoodStarters,
    available: true,
    published: true,
    verificationStatus: "verified",
    variants: [
      { id: "starter-broasted-fish-single", label: "Single", price: 160, available: true },
      { id: "starter-broasted-fish-full", label: "Full", price: 300, available: true },
    ],
  },
  {
    id: "starter-prawns-fry",
    categoryId: "starters",
    name: "Prawns Fry",
    image: MENU_IMAGES.seafoodStarters,
    available: true,
    published: true,
    verificationStatus: "verified",
    variants: [
      { id: "starter-prawns-fry-single", label: "Single", price: 200, available: true },
      { id: "starter-prawns-fry-full", label: "Full", price: 380, available: true },
    ],
  },
  {
    id: "starter-ohad-combo",
    categoryId: "starters",
    name: "Ohad Combo",
    image: MENU_IMAGES.seafoodStarters,
    available: true,
    published: true,
    badge: "Combo",
    verificationStatus: "verified",
    variants: [{ id: "starter-ohad-combo-single", label: "Single", price: 350, available: true }],
  },
  {
    id: "starter-butter-malai-fish",
    categoryId: "starters",
    name: "Butter Malai Fish",
    image: MENU_IMAGES.seafoodStarters,
    available: true,
    published: true,
    verificationStatus: "verified",
    variants: [
      { id: "starter-butter-malai-fish-single", label: "Single", price: 320, available: true },
    ],
  },

  // =========================================================
  // KABAB STARTERS
  // =========================================================
  {
    id: "kabab-sheek",
    categoryId: "kabab-starters",
    name: "Sheek Kabab",
    image: MENU_IMAGES.kababPlatter,
    available: true,
    published: true,
    verificationStatus: "verified",
    variants: [
      { id: "kabab-sheek-single", label: "Single", price: 70, available: true },
      { id: "kabab-sheek-full", label: "Full", price: 120, available: true },
    ],
  },
  {
    id: "kabab-chicken-tikka",
    categoryId: "kabab-starters",
    name: "Chicken Tikka",
    image: MENU_IMAGES.kababPlatter,
    available: true,
    published: true,
    verificationStatus: "verified",
    variants: [
      { id: "kabab-chicken-tikka-single", label: "Single", price: 150, available: true },
      { id: "kabab-chicken-tikka-full", label: "Full", price: 300, available: true },
    ],
  },
  {
    id: "kabab-malai-chicken-tikka",
    categoryId: "kabab-starters",
    name: "Malai Chicken Tikka",
    image: MENU_IMAGES.kababPlatter,
    available: true,
    published: true,
    verificationStatus: "verified",
    variants: [
      { id: "kabab-malai-chicken-tikka-single", label: "Single", price: 170, available: true },
      { id: "kabab-malai-chicken-tikka-full", label: "Full", price: 330, available: true },
    ],
  },
  {
    id: "kabab-pahadi-chicken-tikka",
    categoryId: "kabab-starters",
    name: "Pahadi Chicken Tikka",
    image: MENU_IMAGES.kababPlatter,
    available: true,
    published: true,
    verificationStatus: "verified",
    variants: [
      { id: "kabab-pahadi-chicken-tikka-single", label: "Single", price: 180, available: true },
      { id: "kabab-pahadi-chicken-tikka-full", label: "Full", price: 350, available: true },
    ],
  },
  // Two obscured kabab starter items from menu photo — kept unpublished with no invented names
  {
    id: "kabab-unverified-1",
    categoryId: "kabab-starters",
    name: "Unverified Kabab Item (Photo Glare)",
    available: false,
    published: false,
    verificationStatus: "pending_owner_confirmation",
    verificationNote: "Obscured by reflection in photo. Listed single price: ₹150. Do not invent name.",
    variants: [{ id: "kabab-unverified-1-single", label: "Single", price: 150, available: false }],
  },
  {
    id: "kabab-unverified-2",
    categoryId: "kabab-starters",
    name: "Unverified Chicken Kabab Item (Photo Glare)",
    available: false,
    published: false,
    verificationStatus: "pending_owner_confirmation",
    verificationNote:
      "Obscured by reflection in photo. Appears to be a chicken item priced ₹250 Single / ₹450 Full.",
    variants: [
      { id: "kabab-unverified-2-single", label: "Single", price: 250, available: false },
      { id: "kabab-unverified-2-full", label: "Full", price: 450, available: false },
    ],
  },

  // =========================================================
  // CURRY ITEMS
  // =========================================================
  {
    id: "curry-butter-chicken",
    categoryId: "curry-items",
    name: "Butter Chicken",
    image: MENU_IMAGES.curryBread,
    available: true,
    published: true,
    verificationStatus: "verified",
    variants: [{ id: "curry-butter-chicken-regular", label: "Regular", price: 250, available: true }],
  },
  {
    id: "curry-mutton-masala",
    categoryId: "curry-items",
    name: "Mutton Masala",
    image: MENU_IMAGES.curryBread,
    available: true,
    published: true,
    verificationStatus: "verified",
    variants: [{ id: "curry-mutton-masala-regular", label: "Regular", price: 200, available: true }],
  },
  {
    id: "curry-mutton-chatpata",
    categoryId: "curry-items",
    name: "Mutton Chatpata",
    image: MENU_IMAGES.curryBread,
    available: true,
    published: true,
    verificationStatus: "verified",
    variants: [{ id: "curry-mutton-chatpata-regular", label: "Regular", price: 250, available: true }],
  },
  {
    id: "curry-fish-masala",
    categoryId: "curry-items",
    name: "Fish Masala",
    image: MENU_IMAGES.curryBread,
    available: true,
    published: true,
    verificationStatus: "verified",
    variants: [{ id: "curry-fish-masala-regular", label: "Regular", price: 200, available: true }],
  },

  // =========================================================
  // ROTIS & BREAD
  // =========================================================
  {
    id: "bread-paratha",
    categoryId: "rotis-bread",
    name: "Paratha",
    image: MENU_IMAGES.curryBread,
    available: true,
    published: true,
    verificationStatus: "verified",
    variants: [{ id: "bread-paratha-1pc", label: "1 Piece", price: 15, available: true }],
  },
  {
    id: "bread-rumali-roti",
    categoryId: "rotis-bread",
    name: "Rumali Roti",
    image: MENU_IMAGES.curryBread,
    available: true,
    published: true,
    verificationStatus: "verified",
    variants: [{ id: "bread-rumali-roti-1pc", label: "1 Piece", price: 20, available: true }],
  },

  // =========================================================
  // EXTRA ITEMS
  // =========================================================
  {
    id: "extra-mayonnaise",
    categoryId: "extra-items",
    name: "Mayonnaise",
    available: true,
    published: true,
    verificationStatus: "verified",
    variants: [{ id: "extra-mayonnaise-cup", label: "1 Portion", price: 20, available: true }],
  },
  {
    id: "extra-mandi-rice",
    categoryId: "extra-items",
    name: "Mandi Rice",
    image: MENU_IMAGES.chickenMandi,
    available: true,
    published: true,
    verificationStatus: "verified",
    variants: [{ id: "extra-mandi-rice-regular", label: "1 Portion", price: 120, available: true }],
  },
  {
    id: "extra-fish-mandi-piece",
    categoryId: "extra-items",
    name: "Fish Mandi Extra Piece",
    available: true,
    published: true,
    verificationStatus: "pending_owner_confirmation",
    verificationNote: "Exact wording partially obscured by glare in menu photo. Owner to verify.",
    variants: [{ id: "extra-fish-mandi-piece-1pc", label: "1 Piece", price: 160, available: true }],
  },
  {
    id: "extra-fish-juicy-mandi-piece",
    categoryId: "extra-items",
    name: "Fish Juicy Mandi Extra Piece",
    available: true,
    published: true,
    verificationStatus: "pending_owner_confirmation",
    verificationNote: "Exact wording partially obscured by glare in menu photo. Owner to verify.",
    variants: [
      { id: "extra-fish-juicy-mandi-piece-1pc", label: "1 Piece", price: 160, available: true },
    ],
  },
  {
    id: "extra-chicken-juicy-piece",
    categoryId: "extra-items",
    name: "Chicken Juicy Extra Piece",
    available: true,
    published: true,
    verificationStatus: "verified",
    variants: [{ id: "extra-chicken-juicy-piece-1pc", label: "1 Piece", price: 120, available: true }],
  },
  {
    id: "extra-chicken-faham-piece",
    categoryId: "extra-items",
    name: "Chicken Faham Extra Piece",
    available: true,
    published: true,
    verificationStatus: "verified",
    variants: [{ id: "extra-chicken-faham-piece-1pc", label: "1 Piece", price: 250, available: true }],
  },
  {
    id: "extra-boiled-mutton",
    categoryId: "extra-items",
    name: "Extra Boiled Mutton",
    available: true,
    published: true,
    verificationStatus: "verified",
    variants: [{ id: "extra-boiled-mutton-1pc", label: "1 Portion", price: 140, available: true }],
  },
  {
    id: "extra-fried-mutton",
    categoryId: "extra-items",
    name: "Extra Fried Mutton",
    available: true,
    published: true,
    verificationStatus: "verified",
    variants: [{ id: "extra-fried-mutton-1pc", label: "1 Portion", price: 160, available: true }],
  },
  {
    id: "extra-juicy-mutton",
    categoryId: "extra-items",
    name: "Extra Juicy Mutton",
    available: true,
    published: true,
    verificationStatus: "verified",
    variants: [{ id: "extra-juicy-mutton-1pc", label: "1 Portion", price: 190, available: true }],
  },
];

export function getPublishedCategories(): MenuCategory[] {
  return menuCategories.filter((cat) => cat.published);
}

export function getPublishedMenuItems(): MenuItem[] {
  return menuItems
    .filter((item) => item.published && item.available)
    .map((item) => ({
      ...item,
      variants: item.variants.filter((v) => v.available),
    }))
    .filter((item) => item.variants.length > 0);
}

export function getItemsByCategory(categoryId: MenuCategory["id"]): MenuItem[] {
  return getPublishedMenuItems().filter((item) => item.categoryId === categoryId);
}

export function getStartingPrice(item: MenuItem): number {
  const availableVariants = item.variants.filter((v) => v.available);
  if (availableVariants.length === 0) return 0;
  return Math.min(...availableVariants.map((v) => v.price));
}

export function findMenuItemAndVariant(productId: string, variantId: string) {
  const item = menuItems.find((m) => m.id === productId);
  if (!item) return null;
  const variant = item.variants.find((v) => v.id === variantId);
  if (!variant) return null;
  return { item, variant };
}

export const ownerVerificationPending = {
  items: menuItems.filter((item) => item.verificationStatus === "pending_owner_confirmation"),
  categories: menuCategories.filter((cat) => cat.verificationStatus === "pending_owner_confirmation"),
  checklistNotes: [
    "Confirm standalone Broasted Chicken pack names and prices.",
    "Confirm exact meat description for 'Mutton (Beef) Mandi' (6 price entries saved unpublished in menu.ts).",
    "Confirm pizza size (menu board appears to indicate 8-inch).",
    "Identify the 2 kabab starter items obscured by reflection (Single ₹150; Single ₹250 / Full ₹450).",
    "Verify exact wording of 'Fish Mandi Extra Piece' (₹160) and 'Fish Juicy Mandi Extra Piece' (₹160).",
    "Confirm any burger or wrap combo exceptions (fries + small cold drink).",
    "Supply official Swiggy & Zomato listing URLs.",
    "Supply official opening hours, delivery coverage, and seating capacity (if publishing).",
    "Replace illustrative food photography with final owner-approved restaurant photos.",
    "Confirm production domain for canonical SEO URLs.",
  ],
} as const;
