/**
 * Central dish-specific image mapping for AL BAIK Hyderabad by OHAD Group.
 *
 * Every entry maps to a verified, dish-specific asset in `public/images/menu/`.
 * Never reuse an unrelated dish photo just because it belongs to the same category.
 * Dishes without a verified dish-specific asset return `undefined` until supplied.
 */
export const menuImages = {
  // Burgers
  albaikSignatureBurger: "/images/menu/albaik-signature-burger.jpg",
  chickenZinger: "/images/menu/chicken-zinger.jpg",
  doubleMacBurger: "/images/menu/double-mac-burger.jpg",
  fishBurger: "/images/menu/fish-burger.jpg",
  coleslawBurger: "/images/menu/coleslaw-burger.jpg",

  // Wraps
  chickenWrap: "/images/menu/chicken-wrap.jpg",
  mexicanChickenWrap: "/images/menu/mexican-chicken-wrap.jpg",

  // Pizza
  chickenTikkaPizza: "/images/menu/chicken-tikka-pizza.jpg",

  // Lite Bites
  frenchFries: "/images/menu/french-fries.jpg",
  loadedFries: "/images/menu/loaded-fries.jpg",

  // Chicken Mandi
  chickenMandi: "/images/menu/chicken-mandi.jpg",

  // Starters
  pepperFish: "/images/menu/pepper-fish.jpg",
  broastedFish: "/images/menu/broasted-fish.jpg",
  prawnsFry: "/images/menu/prawns-fry.jpg",

  // Kabab Starters
  sheekKabab: "/images/menu/sheek-kabab.jpg",
  chickenTikka: "/images/menu/chicken-tikka.jpg",
  malaiChickenTikka: "/images/menu/malai-chicken-tikka.jpg",
  pahadiChickenTikka: "/images/menu/pahadi-chicken-tikka.jpg",

  // Rotis & Bread
  paratha: "/images/menu/paratha.jpg",

  // Extra Items
  mayonnaise: "/images/menu/mayonnaise.jpg",
} as const;
