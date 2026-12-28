export type MenuCategoryId =
  | "broasted-chicken"
  | "burgers"
  | "wraps"
  | "pizza"
  | "lite-bites"
  | "chicken-mandi"
  | "mutton-mandi"
  | "fish-mandi"
  | "starters"
  | "kabab-starters"
  | "curry-items"
  | "rotis-bread"
  | "extra-items";

export type VerificationStatus = "verified" | "pending_owner_confirmation";

export interface MenuVariant {
  /** Globally unique variant identifier used in cart persistence and analytics */
  id: string;
  label: string;
  /** Whole Indian Rupees (integer) */
  price: number;
  available: boolean;
  /** Optional verified note (e.g., combo contents noted on menu board) */
  note?: string;
}

export interface MenuItem {
  id: string;
  categoryId: MenuCategoryId;
  name: string;
  image?: string;
  available: boolean;
  published: boolean;
  verificationStatus: VerificationStatus;
  verificationNote?: string;
  featured?: boolean;
  badge?: string;
  variants: MenuVariant[];
}

export interface MenuCategory {
  id: MenuCategoryId;
  name: string;
  shortName: string;
  tagline: string;
  image: string;
  imageAlt: string;
  published: boolean;
  enquiryOnly?: boolean;
  enquiryLabel?: string;
  enquiryNote?: string;
  verificationStatus: VerificationStatus;
  verificationNote?: string;
}

export interface OfferItem {
  id: string;
  title: string;
  subtitle: string;
  details?: string;
  ctaLabel: string;
  whatsappMessage: string;
  active: boolean;
}

export interface CartItem {
  productId: string;
  variantId: string;
  name: string;
  variantLabel: string;
  categoryId: MenuCategoryId;
  unitPrice: number;
  quantity: number;
  image?: string;
}

export type OrderType = "Takeaway" | "Delivery" | "Dine-in Enquiry";

export interface CustomerDetails {
  name: string;
  orderType: OrderType;
  deliveryAddress: string;
  specialInstructions: string;
}

export interface FamilyDiningEnquiry {
  name: string;
  guests: string;
  preferredDate: string;
  preferredTime: string;
  notes: string;
}
