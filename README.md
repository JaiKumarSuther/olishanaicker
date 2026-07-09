# Olisha Naicker — Wisdom Nuggets

A premium, editorial landing page for **Olisha Naicker** — workplace strategist
and career coach behind the *Wisdom Nuggets* brand. Conversion-focused: every
section leads toward watching the videos or enquiring about coaching.

Built with Next.js 16, React 19, Tailwind CSS v4 and Motion.

## Quick start

```bash
npm install
npm run dev     # http://localhost:3000
```

Production: `npm run build && npm run start`. Node 18.18+.

## Design system

- **Palette** — sampled from the brand logo: emerald `#184e33`, gold `#d6a33a`,
  on warm cream. Tokens in `app/globals.css` (Tailwind v4 `@theme`).
- **Type** — Fraunces (an expressive display serif, used italic throughout for
  the coaching-brand warmth) + Karla for body. Loaded via `next/font`.
- **Signature visual** — the hero's Monday card (`components/visual/MondayCard.tsx`):
  a desk-calendar page where the old feeling ("uninspired") is struck through in
  gold marker and rewritten ("unstoppable"), cycling through her exact brand
  transformations. Floating nugget quote-chips orbit it.
- The four-point **spark** from the logo is reused as the brand's bullet mark
  throughout. Editorial grain, gold glint sweeps on cards, drop-cap story.
- All motion respects `prefers-reduced-motion`.

## Logo assets (`public/`)

- `logo.png` / `logo-white.png` — full lockup (light / dark)
- `mark.png` / `mark-white.png` — the nugget + spark alone (navbar, cards)
- `icon-512.png`, `apple-icon.png`, `app/icon.png` — emerald-tile app icons
- The original circular logo doubles as her YouTube/Instagram avatar.

## Structure

```
app/            layout, page, globals.css, icon
components/
  site/         Navbar (scroll progress), Footer, Logo
  sections/     Hero, Pains, Shift, Work, Nuggets, About,
                Testimonials, FinalCTA
  visual/       MondayCard (signature hero animation)
  ui/           Reveal, Spark, SectionLabel, NuggetBand (marquee)
lib/            content.ts (all copy/data), fonts.ts, cn.ts
```

## Content notes

- All copy lives in `lib/content.ts`.
- Real links wired throughout: YouTube (@OlishaNaicker) and Instagram
  (@olishanaicker). No public email was found, so every CTA routes to those
  two channels — update if a booking link or email becomes available.
- Services/offer copy is written as plausible placeholders reflecting her
  actual offerings (weekly videos, coaching, daily Instagram nuggets) —
  confirm specifics with the client.
- Testimonials are clearly marked sample stories — replace with real ones.
