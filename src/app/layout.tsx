import type { Metadata, Viewport } from "next";
import { restaurant, restaurantOfferings } from "@/config/restaurant";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import "./globals.css";

const GOOGLE_FONTS_URL =
  "https://fonts.googleapis.com/css2?family=Anton&family=Barlow+Condensed:wght@600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap";

const pageTitle = `${restaurant.name} | Broasted Chicken, Mandi & Burgers`;
const pageDescription =
  "Explore delicious broasted chicken, Arabian mandi, burgers, wraps, kebabs and exciting combos at AL BAIK Hyderabad by OHAD Group in Moin Bagh. Browse our menu and order directly on WhatsApp.";

export const metadata: Metadata = {
  title: {
    default: pageTitle,
    template: `%s | ${restaurant.shortName}`,
  },
  description: pageDescription,
  keywords: [
    "AL BAIK Hyderabad by OHAD",
    "AL BAIK Moin Bagh",
    "Arabian mandi in Moin Bagh",
    "Broasted chicken in Hyderabad",
    "Burgers in Moin Bagh",
    "Family dining in Moin Bagh",
    "Mandi restaurant in Edi Bazaar",
    ...restaurantOfferings,
  ],
  metadataBase: restaurant.siteUrl ? new URL(restaurant.siteUrl) : undefined,
  alternates: restaurant.siteUrl ? { canonical: "/" } : undefined,
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    type: "website",
    locale: "en_IN",
    siteName: restaurant.name,
    images: [
      {
        url: "/food/hero-feast.jpg",
        width: 1200,
        height: 675,
        alt: "Crispy broasted chicken, burgers, fries and Arabian mandi at AL BAIK Hyderabad by OHAD Group",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: ["/food/hero-feast.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#7F1D1D",
  width: "device-width",
  initialScale: 1,
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: restaurant.name,
  parentOrganization: {
    "@type": "Organization",
    name: "OHAD Group",
  },
  telephone: restaurant.phone,
  email: restaurant.email,
  priceRange: "₹₹",
  servesCuisine: ["Arabian", "Mandi", "Fast Food", "Broasted Chicken", "Indian"],
  address: {
    "@type": "PostalAddress",
    streetAddress: "Moin Bagh, Edi Bazaar",
    addressLocality: "Hyderabad",
    addressRegion: "Telangana",
    postalCode: "500023",
    addressCountry: "IN",
  },
  hasMap: restaurant.mapsUrl,
  sameAs: [restaurant.instagramUrl],
  ...(restaurant.siteUrl ? { url: restaurant.siteUrl } : {}),
  image: "/branding/albaik-logo.jpg",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={GOOGLE_FONTS_URL} />
      </head>
      <body className="min-h-screen bg-cream font-sans text-charcoal antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-gold focus:px-4 focus:py-2 focus:font-bold focus:text-charcoal"
        >
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main-content" className="min-h-screen">
          {children}
        </main>
        <SiteFooter />
        <CartDrawer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
