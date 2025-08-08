# SKLM — Engineering Log and Living Documentation (agents.md)

Project Version: v0.4.0

Last Updated: August 9, 2025

Current Phase: v0.5.0 Manual checkout started (scaffolded API + pages).

This file is the single source of truth for scope, decisions, versions, and how to work on this project. Keep it updated on every change (see Maintenance Checklist below).

## Quick links

- App (dev): http://localhost:3000 (or 3001 if 3000 is busy)
- Medusa base URL: http://localhost:9000 (configurable via NEXT_PUBLIC_MEDUSA_URL)

---

## 1) Project overview

SKLM is a custom ecommerce/informational site using a headless architecture: Next.js frontend, Medusa backend, and Supabase for data in future phases. We’re migrating away from Shopify to own the UX and roadmap, starting with a product browsing experience, then cart and a manual checkout flow.

### Goals

- Own the storefront UX and performance
- Keep backend pluggable (Medusa for catalog/cart, flexible payments later)
- Ship incrementally with clear versions and changelog

### Non-goals (for now)

- Online payments (to be added post v0.5.0)
- Complex CMS (use minimal content until needed)

---

## 2) Architecture snapshot

- Frontend: Next.js App Router, React 19, Tailwind v4
- Backend: Medusa.js (storefront API)
- Data: Supabase (planned), Medusa DB (products/regions)
- Hosting: Vercel (frontend), TBD for Medusa
- Styling: Tailwind CSS v4
- Lint/Types: ESLint 9 + next/core-web-vitals, TypeScript strict

---

## 3) Setup and run

1.  Requirements
    - Node 18+
2.  Install
    - npm install
3.  Environment
    - Create .env.local with:
      - NEXT_PUBLIC_MEDUSA_URL=http://localhost:9000
4.  Develop
    - npm run dev → http://localhost:3000 (or 3001)
5.  Build/Start
    - npm run build
    - npm run start

---

## 4) Scripts (package.json)

- dev: next dev --turbopack
- build: next build
- start: next start
- lint: next lint

---

## 5) Directory structure (key paths)

- src/app
  - layout.tsx — global layout, wraps with ToastProvider, CartProvider, Header, Footer
  - page.tsx — homepage
  - products/page.tsx — product listing
  - cart/page.tsx — cart UI and summary
  - checkout/page.tsx — manual checkout form (name/email/phone/address, notes)
  - checkout/success/page.tsx — confirmation screen with order id
  - api/checkout/manual/route.ts — server route: tries Medusa draft order, falls back to local id
- src/components
  - Header.tsx, Footer.tsx, ProductCard.tsx, LoadingSpinner.tsx
- src/contexts
  - CartContext.tsx, ToastContext.tsx
- src/lib
  - medusa.ts
- public
  - placeholder-product.jpg

---

## 6) Implemented features (v0.4.0)

- Cart: Add/Remove/Update/Clear with localStorage persistence
- Header cart badge + tooltip subtotal
- Toasts: success/error/info for add/remove/update cart actions
- Currency: enforce single-currency carts; adopt currency from first item
- Guard rails: handle missing variants/prices when adding
- Products page: Fetch from Medusa if available; falls back to mock data
- UX: Loading skeletons, responsive grid

---

## 7) In-flight and next (v0.5.0 Manual checkout)

- Implement manual checkout flow
  - Client form submission to /api/checkout/manual
  - If MEDUSA_ADMIN_TOKEN + MEDUSA_REGION_ID exist, create draft order
  - Else fallback returns local id and success state
  - On success: clear cart and show confirmation page
- Add minimal validation and UX indicators
- Document env: MEDUSA_URL (optional), MEDUSA_ADMIN_TOKEN (optional), MEDUSA_REGION_ID (optional)

---

## 8) How to work on this project (doc rules)

When you change code, update this file in the same PR:

- Bump Project Version (semver) if behavior changes or features land
- Update Last Updated date
- Add a short bullet in the Changelog for the version
- If adding deps/env/commands, update Sections 3–4
- If adding files/areas, update Section 5

Minimal semver guidance:

- MAJOR: breaking changes
- MINOR: new feature or visible behavior change (e.g., v0.2.0 → v0.3.0)
- PATCH: fixes/chore/docs-only changes

PR checklist (copy into PR description):

- [ ] agents.md updated (version, date, sections touched)
- [ ] Tested locally (build/dev) or added minimal test
- [ ] New env vars documented

---

## 9) Changelog

- v0.4.0 (2025-08-09)
  - Cart UX: add/remove/update/clear; header badge + tooltip; toasts
  - Currency consistency: adopt first item currency; block mismatches
  - Guard: prevent adding items without variants or prices
- v0.3.0 (2025-08-09)
  - Medusa integration for product listing with health check and mock fallback
  - ProductCard + LoadingSkeleton
  - CartContext scaffold (provider wired in layout)
  - Docs consolidated into agents.md as living documentation
- v0.2.0 (2025-08-05)
  - Header, Footer, Home, basic pages; branding and layout
- v0.1.0 (2025-08-05)
  - Project scaffold (Next.js, Tailwind, TS, ESLint)

---

## 10) Notes & decisions

- Tailwind v4 + PostCSS; React 19; Next.js 15 App Router
- Headless: Next.js + Medusa now, Supabase planned next
- Payments: deferred; manual checkout first (v0.5.0)

---

## 11) Appendix — API helpers (medusa.ts)

- getProducts({ limit, offset, region_id }) → { products, count, offset, limit }
- getProduct(id)
- getProductByHandle(handle)
- getRegions()
- healthCheck() → boolean

Expected env:

- NEXT_PUBLIC_MEDUSA_URL (default http://localhost:9000)

Error handling: throws on non-OK; products page catches and falls back to mock.
