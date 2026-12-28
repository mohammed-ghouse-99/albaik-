# Owner Verification Checklist — AL BAIK Hyderabad by OHAD Group

Before announcing the website publicly, please confirm these pending items with the restaurant owner. All unconfirmed items are intentionally kept **configurable** or **unpublished** in code.

## Menu & Pricing Items to Confirm

- [ ] **Broasted Chicken standalone prices:** Pack names and prices were not visible on the supplied menu boards. Currently shown as a WhatsApp enquiry category.
- [ ] **Mutton (Beef) Mandi meat description:** Original board reads `MUTTON (BEEF) MANDI`. All 6 entries are pre-entered in `src/data/menu.ts` with `published: false` and `available: false`:
  - Mutton Mandi Boiled — 1 Pc `₹260` / 2 Pcs `₹500`
  - Mutton Fry Mandi — 1 Pc `₹280` / 2 Pcs `₹540`
  - Mutton Juicy Mandi — 1 Pc `₹320` / 2 Pcs `₹600`
  - Flip `published: true` and `available: true` once exact wording is confirmed.
- [ ] **Pizza size:** Menu board appears to indicate `8-inch`. Confirm before displaying in `src/config/restaurant.ts` (`pizzaSizeNote`).
- [ ] **Two obscured Kabab Starter entries (photo glare):** Kept unpublished with placeholder IDs (`kabab-unverified-1`, `kabab-unverified-2`) and no invented names:
  - Entry 1: Single `₹150`
  - Entry 2: Appears to be a chicken item priced Single `₹250` / Full `₹450`
- [ ] **Extra Fish item wording (photo glare):** Confirm exact board wording for `Fish Mandi Extra Piece` (`₹160`) and `Fish Juicy Mandi Extra Piece` (`₹160`).
- [ ] **Burger & Wrap combo exceptions:** Confirm that every listed Burger and Wrap combo includes fries + a small cold drink.

## Business & Platform Details to Confirm

- [ ] **Official Swiggy listing URL** → update `swiggyUrl` in `src/config/restaurant.ts`.
- [ ] **Official Zomato listing URL** → update `zomatoUrl` in `src/config/restaurant.ts`.
- [ ] **Opening hours** → update `openingHours` in `src/config/restaurant.ts`.
- [ ] **Delivery coverage & charges** (if publishing on site).
- [ ] **Production domain** → set `NEXT_PUBLIC_SITE_URL` environment variable on Vercel for canonical SEO URLs & `sitemap.xml`.
- [ ] **Active offers / discounts** → add verified promotions to `src/data/offers.ts`.
- [ ] **Final photography:** 20 published menu items have unique dish-specific images in `public/images/menu/` (via `src/data/menu-images.ts`). Supply or generate dedicated dish-specific photos for the remaining items (never reuse unrelated dish photos):
  - **Burgers:** `Spicy Burger`
  - **Wraps:** `Jumbo Double Wrap`, `Fish Wrap`
  - **Pizza:** `AL-BAIK Special Pizza`, `Chicken Italian Pizza`, `Chicken Margherita Pizza`, `Chicken Peri Peri Pizza`, `Chicken BBQ Pizza`
  - **Lite Bites:** `Peri Peri Fries`, `Cheese Fries`
  - **Chicken Mandi:** `Chicken Juicy Mandi`
  - **Fish Mandi:** `Fish Mandi`, `Fish Juicy Mandi`, `Fish Broasted Mandi`
  - **Starters:** `Ohad Combo` (confirm exact combo items first), `Butter Malai Fish`
  - **Curry Items:** `Butter Chicken`, `Mutton Masala`, `Mutton Chatpata`, `Fish Masala`
  - **Rotis & Bread:** `Rumali Roti`
  - **Extra Items:** `Mandi Rice`, `Fish Mandi Extra Piece`, `Fish Juicy Mandi Extra Piece`, `Chicken Juicy Extra Piece`, `Chicken Faham Extra Piece`, `Extra Boiled Mutton`, `Extra Fried Mutton`, `Extra Juicy Mutton`
