# Solenne — Wellness Collective (Direct Selling Demo)

A premium network marketing / direct selling company website customised from a React + Vite + Tailwind template. The original template's design system, layout, typography, animations, spacing, components, and responsive behaviour are preserved while branding, content, navigation, imagery, and dashboards are tailored to **Solenne**, a botanical wellness collective.

## Highlights

- Company homepage: hero, clean standards, partner platform, why Solenne, collections, how it works, starter kits, stories, FAQ, CTA, footer
- Product catalogue with category filters, search, demo bag, and demo checkout
- Customer dashboard: orders, next refill toggle, rewards
- Distributor dashboard: overview, referral links and team overview, unilevel sales commission ledger, distributor verification, demo withdrawal requests
- Admin dashboard: operations overview, distributor verification queue, demo withdrawal requests
- Interactive demo flows across portals: admin approval of verification unlocks distributor withdrawals; new withdrawal requests appear in the admin queue and can be approved, rejected, or marked paid (demo)
- Product-first compensation messaging: commissions are tied to product sales volume only — no recruitment-based commissions
- Local-only lightweight router with hash anchor support, Framer Motion reveals, SEO metadata, responsive mobile-first layouts

## Routes

| Route | Description |
| --- | --- |
| `/` | Company homepage |
| `/products` | Product catalogue with filters, search, and demo bag |
| `/signin` | Demo sign-in with workspace shortcuts |
| `/signup` | Demo sign-up (customer or distributor) |
| `/dashboard` | Customer dashboard |
| `/distributor` | Distributor overview (volume, referral link, verification status) |
| `/distributor/referrals` | Referral links and unilevel team overview |
| `/distributor/commissions` | Unilevel sales commission ledger |
| `/distributor/verification` | Distributor verification status and packet form |
| `/distributor/withdrawals` | Demo withdrawal requests |
| `/admin` | Admin dashboard overview |
| `/admin/verification` | Distributor verification queue |
| `/admin/withdrawals` | Demo withdrawal requests queue |
| any other path | Not found |

## Mock data and demo behaviour

Everything in this project is front-end mock data. No authentication provider, payment processor, email service, or payout rail is connected.

- `src/data/content.js` — homepage copy, navigation, starter kits, FAQs, reviews
- `src/data/catalog.js` — product catalogue (prices in USD, Product Volume in PV)
- `src/data/portal.js` — customer, distributor, and admin mock data
- `src/state/DemoStore.jsx` — session-only state for verification approvals and withdrawal requests (resets on page reload)

Suggested demo flow:

1. Open `/distributor/withdrawals` — requests are locked while verification is "In review".
2. Open `/admin/verification` and approve **Jordan Ellis**. This unlocks withdrawal requests for the distributor in the same browser session.
3. Return to `/distributor/withdrawals`, submit a demo request (minimum $50, capped at the available balance). The balance decreases.
4. Open `/admin/withdrawals` to approve, reject, or mark the request as paid (demo). Rejecting a distributor request returns the amount to the demo balance.

No commission is generated for enrolling a distributor. Every ledger line item references a customer product order and its Product Volume.

## Tech stack

- React 18 + Vite 5
- Tailwind CSS 3 (design tokens in `tailwind.config.cjs`)
- Framer Motion
- Lucide Icons + React Icons

## Getting started

```bash
npm install
npm run dev      # start the Vite dev server
npm run build    # production build
npm run preview  # preview the production build
```

## Project structure

- `src/components/sections` — homepage sections (navbar, hero, trust, platform, features, collections, how it works, starter kits, stories, FAQ, CTA, footer)
- `src/components/layouts` — site, auth, and portal dashboard layouts
- `src/components/ui` — shared UI primitives (Button, Badge, Panel, StatCard, StatusBadge, CopyField, Logo, FadeIn, …)
- `src/pages` — homepage, catalogue, auth, customer, distributor, and admin pages
- `src/router` — lightweight history router with anchor scrolling
- `src/data` — content, catalogue, and portal mock data
- `src/state` — demo store for mock cross-portal flows
- `src/lib` — currency, number, and date formatters
- `public/images` — generated brand photography and product images
- `public/images/products` — individual product images

## Branding notes

- Brand: **Solenne Wellness Collective**
- Logo: inline sun mark in `src/components/ui/Logo.jsx`, favicon in `public/favicon.svg`, app icon in `public/icon-1024.png`
- Palette: reused the template's blue (`brand`), teal (`accent`), amber (`highlight`), and slate (`base`) tokens
- Fonts: Manrope (body) and Sora (display)

This is a demonstration project. Replace placeholder contact details (`hello@solenne.example`, 555 phone number) and connect a real backend before production use.
