# Yathra Psychotherapy

Marketing site for Yathra Psychotherapy — a virtual practice serving Ontario, run by Vaveena Somaskantharajah, Registered Psychotherapist (Qualifying), CRPO.

Production: https://yathrapsychotherapy.ca
Booking: https://yathrapsychotherapy.janeapp.com

## Stack

- **Next.js 16** (App Router, TypeScript, Turbopack)
- **Tailwind CSS v4** — theme tokens defined in `app/globals.css` via `@theme`
- **Fonts** — Fraunces (display) + Inter (body), self-hosted via `next/font`
- **Deploy** — Vercel
- **SEO** — built-in `app/sitemap.ts` + `app/robots.ts`, JSON-LD schema components for `MedicalBusiness` and `Person`

## Development

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm run lint
```

## Project structure

```
app/
  layout.tsx        # root layout, header/footer, JSON-LD, fonts
  page.tsx          # homepage (hero, "What Yathra means", final CTA)
  globals.css       # Tailwind v4 + theme tokens
  sitemap.ts        # /sitemap.xml
  robots.ts         # /robots.txt
components/
  site-header.tsx
  site-footer.tsx
  tree-mark.tsx     # placeholder logo mark
  seo/
    medical-business-schema.tsx
    person-schema.tsx
lib/
  seo.ts            # SITE constants + buildMetadata helper
design-reference/   # design screenshots (not deployed)
```

## Theme tokens

Defined in `app/globals.css`:

| Token         | Hex       | Usage                                    |
| ------------- | --------- | ---------------------------------------- |
| `sage`        | `#4A6650` | primary brand                            |
| `cream`       | `#F7F2EA` | page background                          |
| `terracotta`  | `#C97B5A` | accent, CTAs, eyebrow rules              |
| `charcoal`    | `#2D2A26` | body text                                |
| `taupe`       | `#A89B8C` | muted text, dividers                     |
| `ink`         | `#1F2E25` | dark hero/CTA card surface (deeper sage) |
