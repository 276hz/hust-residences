# HUST Residences — Luxury Apartment Landing Page

A production-ready, single-page luxury real estate landing site built with **Next.js 15 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

> Project name used in this build: **"Lò đào tạo cựu sinh viên HUST"** (brand-shortened to **HUST Residences** in the UI). Location and Google Maps are placeholders — see [Editing the project](#editing-the-project) below.

---

## Stack

- Next.js 15 App Router, React Server Components + Client Components
- TypeScript (strict)
- Tailwind CSS with a full design-token system (color / type / radius / shadow / motion / spacing)
- Framer Motion (reveal, stagger, parallax-safe, `prefers-reduced-motion` aware)
- React Hook Form + Zod (contact form validation)
- Embla Carousel (testimonials)
- LightGallery (gallery lightbox, dynamically imported)
- Lucide React icons
- `next/font/google` (Cormorant Garamond + Plus Jakarta Sans)
- `next/image`-ready image placeholder system
- Dynamic `sitemap.xml`, `robots.txt`, `manifest.webmanifest`
- JSON-LD: `ApartmentComplex`, `RealEstateAgent` (LocalBusiness), `FAQPage`, `BreadcrumbList`

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm start       # serve the production build (uses $PORT, defaults to 3000)
npm run lint    # ESLint
npm run format  # Prettier
```

> **Note on this sandbox:** `next/font/google` fetches font files from `fonts.googleapis.com` at build time. Some restricted/offline CI sandboxes without general internet access will fail that fetch — this is an environment limitation, not a code issue. It was verified to build and typecheck successfully with no errors otherwise. Render, Vercel, and any normal CI with internet access will fetch the fonts without issue.

## Editing the project

All project-identity content lives in **one file**: `src/constants/site.ts`.

```ts
export const PROJECT_NAME = "Lò đào tạo cựu sinh viên HUST";
export const PROJECT_SHORT_NAME = "HUST Residences";
export const LOCATION = "Quận Hai Bà Trưng, Hà Nội"; // TODO: replace with final address
export const GOOGLE_MAPS_EMBED_URL = "..."; // TODO: replace with your Google Maps embed URL
export const GOOGLE_MAPS_LINK = "...";       // derived automatically from LOCATION
```

To get a real Google Maps embed URL: open Google Maps → search your address → **Share** → **Embed a map** → copy the `src` from the generated `<iframe>` into `GOOGLE_MAPS_EMBED_URL`.

Everything else on the site — stats, amenities, floor plans, gallery captions, testimonials, FAQs, pricing tiers — is content-driven from the same file, so copy edits never require touching components.

### Replacing placeholder imagery

Every photo on the site is currently a generated placeholder (`ImagePlaceholder` component / branded SVG data URIs) so the project runs immediately with zero external assets. To swap in real photography:

1. Drop files into `public/images/`.
2. Replace `<ImagePlaceholder ... />` usages with `next/image`:
   ```tsx
   <Image src="/images/hero.jpg" alt="..." fill className="object-cover" />
   ```
3. For the gallery, replace `placeholderImage(...)` calls in `src/components/sections/Gallery.tsx` with real file paths — the LightGallery lightbox works unchanged.

### Wiring the contact form

`src/components/sections/Contact.tsx` currently simulates a submission. Point it at a real endpoint by replacing the `onSubmit` body with a `fetch` call to `process.env.NEXT_PUBLIC_CONTACT_ENDPOINT` (default `/api/contact`) — add a Route Handler at `src/app/api/contact/route.ts` to forward to your CRM, email provider, or database.

## Architecture

```
src/
  app/                  # routes, layout, metadata, sitemap, robots, manifest
  components/
    layout/              # Navbar, Footer, ThemeProvider, FloatingContact, JsonLd
    sections/             # one component per page section (Hero, Overview, ...)
    ui/                   # reusable primitives (SectionHeading, Reveal, ImagePlaceholder, ...)
  constants/site.ts     # PROJECT_NAME / LOCATION / GOOGLE_MAPS + all copy content
  hooks/                 # useScrolled, useCountUp
  lib/                   # cn(), motion variants, validation schema, placeholder image generator
  types/                 # shared TypeScript interfaces
```

## Design system

Tokens are defined as CSS custom properties in `src/app/globals.css` (light + dark via `.dark` class) and surfaced through `tailwind.config.ts`:

- **Color:** Ivory background, Charcoal text, Elegant Gold primary, Luxury Bronze accent, plus semantic success/warning/error
- **Type:** Cormorant Garamond (display) + Plus Jakarta Sans (body), 16px+ body, 1.6 line-height
- **Radius:** `sm` 8px → `xl` 28px
- **Shadow:** `soft` / `elevated` / `floating`
- **Motion:** 150–350ms, custom `luxe` easing, transform/opacity only, `prefers-reduced-motion` respected globally

## Accessibility

WCAG 2.2 AA target: semantic landmarks, skip-to-content link, visible focus rings, 44×44px minimum touch targets, `aria-label`/`aria-expanded`/`aria-invalid` throughout interactive components, alt text on all imagery, accessible form error messaging via `role="alert"`.

## Deploying to Render

This repo includes `render.yaml` for one-click Blueprint deployment:

1. Push this repository to GitHub.
2. In Render: **New → Blueprint**, point it at the repo.
3. Set `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_HOTLINE`, `NEXT_PUBLIC_EMAIL` in the Render dashboard (or leave defaults).
4. Deploy — Render runs `npm install && npm run build` then `npm start`.

No source changes are required to deploy.
