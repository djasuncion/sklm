# agents.md

## Project Version: v0.1.0

**Last Updated**: August 5, 2025  
**Current Phase**: Basic Layout & Medusa Integration

## Version History

- **v0.1.0** (Aug 5, 2025): Initial project setup with Next.js scaffold
- **v0.2.0** (Planned): Complete basic layout structure (Header, Footer, Main)
- **v0.3.0** (Planned): Medusa backend integration and product listing
- **v0.4.0** (Planned): Cart functionality without payments
- **v0.5.0** (Planned): Manual checkout flow

## Project Overview

We're building a custom ecommerce/informational website for SKLM using a headless architecture. The goal is to move away from Shopify and build our own fully customizable frontend with room to expand into ecommerce (payments, cart, etc.) in the future.

## Tech Stack

- **Frontend**: Next.js (App Router) + Tailwind CSS
- **Backend**: Medusa.js (self-hosted)
- **Database**: Supabase (PostgreSQL + Auth + Storage)
- **Hosting**:
  - Frontend: Vercel
  - Backend: Render / Railway / Fly.io (TBD)
- **Payment**: None for now, but should be extensible to GCash, manual messaging, or Stripe in the future

## Copilot Agent Instructions

This file contains incremental instructions for GitHub Copilot Agent to build out the project.

---

## 🚀 DEVELOPMENT ROADMAP

### ✅ TASK 1 – Scaffold the Next.js Frontend (v0.1.0 - COMPLETED)

**Status**: ✅ Basic Next.js setup completed  
**Version**: v0.1.0  
**Completed**:

- ✅ Next.js project with app/ directory structure
- ✅ Tailwind CSS v4 with PostCSS integration
- ✅ TypeScript configuration
- ✅ ESLint setup

**Next Steps for v0.2.0**:

- 🔲 Create Header component with navigation
- 🔲 Create Footer component with links
- 🔲 Update layout.tsx with proper Header/Footer structure
- 🔲 Update metadata for SKLM branding
- 🔲 Add global Tailwind base styles

---

### 🟡 TASK 2 – Complete Basic Layout Structure (v0.2.0 - IN PROGRESS)

**Status**: 🟡 In Progress  
**Version**: v0.2.0  
**Instructions**:

- Create components/Header.tsx with navigation menu
- Create components/Footer.tsx with company links
- Update src/app/layout.tsx to include Header and Footer
- Update page.tsx to show SKLM homepage content
- Update metadata (title, description) for SKLM
- Add custom CSS variables for SKLM branding colors

---

### 🔲 TASK 3 – Connect to Medusa Backend (v0.3.0 - PLANNED)

**Status**: 🔲 Planned  
**Version**: v0.3.0  
**Instructions**:

- Add API functions to fetch product list from a Medusa instance (assume it's running at `http://localhost:9000` for now)
- Endpoint to use: `GET /store/products`
- Create a helper file: `lib/medusa.ts`
- Create a ProductCard component
- Create a page at `/products` that lists products using this component

---

### 🔲 TASK 4 – Cart Functionality (v0.4.0 - PLANNED)

**Status**: 🔲 Planned  
**Version**: v0.4.0  
**Instructions**:

- Set up local cart state (React Context or Zustand)
- Add "Add to Cart" button on ProductCard
- Create a `/cart` page that shows added items, quantities, and a manual checkout button
- Checkout flow should POST to Medusa but skip payments for now

---

### 🔲 TASK 5 – Manual Checkout Flow (v0.5.0 - PLANNED)

**Status**: 🔲 Planned  
**Version**: v0.5.0  
**Instructions**:

- Create a checkout page/form that collects name, email, phone number, delivery method
- On submit: store in Medusa as a draft order and display a confirmation message
- Prepare for future integration with GCash, Stripe, or custom messaging workflows

---

## 📝 NOTES & DECISIONS

### Development Notes

- Using Tailwind CSS v4 (latest) with PostCSS integration
- TypeScript strict mode enabled
- ESLint with Next.js config for code quality
- Planning to use React 19 features (Server Components, etc.)

### Architecture Decisions

- Headless architecture: Next.js frontend + Medusa.js backend
- Database: Supabase for PostgreSQL + Auth + Storage
- Deployment: Vercel (frontend) + TBD (backend)
- Future payment integrations: GCash, Stripe, manual messaging

### Version Control Strategy

- Version numbers follow semantic versioning (MAJOR.MINOR.PATCH)
- Each major task completion increments the MINOR version
- Bug fixes and small improvements increment the PATCH version
- Breaking changes will increment the MAJOR version

---

More tasks will be added here as the project progresses.
