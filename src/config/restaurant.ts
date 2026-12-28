export const restaurant = {
  name: "AL BAIK Hyderabad by OHAD Group",
  shortName: "AL BAIK by OHAD",
  tagline: "Your Cravings. Our Kitchen.",
  phone: "+919000227770",
  phoneDisplay: "+91 9000227770",
  phoneLocal: "9000227770",
  email: "albaikohad@gmail.com",
  emailUrl: "mailto:albaikohad@gmail.com",
  whatsappNumber: "919000227770",
  whatsappUrl: "https://wa.me/919000227770",
  telUrl: "tel:+919000227770",
  locationShort: "Moin Bagh, Hyderabad",
  location: "Moin Bagh, Hyderabad, Telangana 500023",
  nearbyLandmark: "Hindustan Petroleum, Moin Bagh, Hasnabad, Edi Bazaar",
  mapsUrl: "https://maps.app.goo.gl/LxeLAwnZJnQgGEdv5?g_st=aw",
  instagramUrl: "https://www.instagram.com/albaik_by_ohad/",
  instagramHandle: "@albaik_by_ohad",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || null,
  swiggyUrl: null as string | null,
  zomatoUrl: null as string | null,
  openingHours: null as string | null,
  pizzaSizeNote: null as string | null,
  disclaimer:
    "Final pricing, availability, applicable charges and delivery arrangements will be confirmed by our restaurant team on WhatsApp.",
  logoPath: "/branding/albaik-logo.jpg",
} as const;

export const restaurantOfferings = [
  "Crispy Broasted Chicken",
  "Arabian Mandi",
  "Signature Burgers",
  "Chicken Wraps",
  "Pizza",
  "Kebabs",
  "Seafood",
  "Loaded Fries",
  "Exciting Food Combos",
  "Family Dining",
] as const;

export type RestaurantConfig = typeof restaurant;
