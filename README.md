# SKYboutique

## Project Description

SKYboutique is a responsive React fashion storefront inspired by a modern boutique. It uses the DummyJSON products API for a curated fashion catalogue and includes search, category filtering, product details, an interactive shopping bag, and optional favourites.

**Student name:** Administrator

## Setup and Run

### Requirements

- Node.js 18 or newer
- npm

### Installation and development

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

### Production build

```bash
npm run build
npm run preview
```

## Required Features Implemented

- Product catalogue loaded from an external API
- Responsive, visually consistent boutique interface
- Text search by product name or category
- Category checkbox filters with clear-all controls
- Product detail modal with description, rating, category, and price
- Shopping bag with add, remove, and increase/decrease quantity actions
- Dynamic cart item count and subtotal
- Loading, empty-result, and API fallback states

## Optional Enhancements

- Persistent shopping bag using browser `localStorage`
- Interactive favourites persisted with `localStorage`
- Filter sidebar visibility toggle
- Responsive layouts for desktop, tablet, and mobile
- Lazy-loaded product images and graceful image fallbacks

## Vercel Deployment

**Public URL:** Pending final Vercel deployment

To deploy with Vercel:

```bash
npm install -g vercel
vercel login
vercel
```

Use `vercel --prod` for the production deployment, then replace “Pending final Vercel deployment” above with the public URL.

## Collaboration Disclosure

No external collaborators contributed to this project. The project was designed and implemented independently.

## AI Disclosure

GitHub Copilot was used as a coding assistant for implementation, code cleanup, debugging, and documentation review. All generated changes were reviewed and the final application was tested by the student.
