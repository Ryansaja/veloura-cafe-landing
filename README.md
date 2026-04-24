# Veloura House — Luxury Cafe Landing Page

A production-ready Next.js App Router landing page for a modern high-end cafe brand in Jakarta.

## Highlights

- Full responsive cafe landing page with polished hero, menu, gallery, testimonials, map, and reservation sections.
- Warm luxury visual direction with custom Tailwind cafe palette.
- Framer Motion scroll animations.
- Dark/light mode using next-themes.
- SEO metadata, Open Graph, Twitter card, and viewport theme colors.
- `next/image` remote optimization for Unsplash and avatar imagery.

## Stack

- Next.js 16 + TypeScript
- React 18
- Tailwind CSS
- Framer Motion
- lucide-react
- shadcn/ui-style primitives: Button, Card, Input, Label, Textarea
- ESLint 9 flat config

## Folder Structure

```text
app/
  globals.css
  layout.tsx
  page.tsx
components/
  sections/
    hero.tsx
    about.tsx
    menu-highlights.tsx
    gallery.tsx
    experience.tsx
    testimonials.tsx
    location-hours.tsx
    reservation-form.tsx
    footer.tsx
  ui/
    button.tsx
    card.tsx
    input.tsx
    label.tsx
    section-heading.tsx
    textarea.tsx
  theme-provider.tsx
  theme-toggle.tsx
lib/
  animations.ts
  cafe-data.ts
  utils.ts
```

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Quality Checks

```bash
npm run lint
npm run typecheck
npm run build
npm audit --audit-level=moderate
```

## Performance Notes

- Hero image uses priority loading.
- Below-fold imagery is lazy-loaded.
- Fonts use `next/font` with display swap.
- Large static content is data-driven from `lib/cafe-data.ts`.
- `optimizePackageImports` enabled for lucide-react and framer-motion.
