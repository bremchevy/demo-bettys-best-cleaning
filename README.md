# Betty's Best Cleaning Services — Concept Preview

A one-page concept site for Betty's Best Cleaning Services (Comox Valley, BC) with an instant price calculator and a booking request form.

> Concept preview created by Brem Chevy (Zynra Studio). Demo only — no real enquiries are collected.

## Stack

React 18, Vite 5, Tailwind CSS 3, Framer Motion, lucide-react. Client-side only, no backend.

## Run

```bash
npm install
npm run dev      # local dev server
npm run build    # production build to dist/
npm run preview  # serve the production build
```

## Pricing logic

Defined in `src/lib/pricing.js`:

- $120 base (1 bed / 1 bath regular clean), +$25 per extra bedroom, +$20 per extra bathroom
- Deep clean ×1.5, Move-in/out ×1.6
- Extras: oven +$25, fridge +$20, interior windows +$30, laundry +$15
- Frequency discount on the subtotal: weekly −15%, bi-weekly −10%, monthly −5%

Animations respect `prefers-reduced-motion`.
