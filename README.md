# Accommodation Ops Tools

A free, single-page **Accommodation Occupancy & Revenue Calculator** for HMO
landlords, student housing operators, co-living spaces, and hostel managers.
Built with Next.js (App Router), TypeScript, and Tailwind CSS. Deploys cleanly
on Vercel.

Powered by [PulseHub](https://yourpulse.io).

## Features

- Real-time occupancy & revenue calculator (client component) with sliders and
  number inputs, a currency toggle (`$ £ € Rs ₱`), **Reset Defaults**, and
  **Copy Summary**.
- Dashboard cards: Gross Potential Rent, Actual Collected Revenue, Vacancy &
  Arrears Loss, Net Operating Profit, and an Annual Revenue Projection.
- SEO guide section, conversion banner, and footer resource links.
- Full metadata, OpenGraph tags, and `WebApplication` JSON-LD schema.
- Clean B2B SaaS design with pure Tailwind CSS and Lucide icons — no UI library.

## Getting started

```bash
npm install
npm run dev     # http://localhost:3000
```

## Scripts

| Command         | Description                          |
| --------------- | ------------------------------------ |
| `npm run dev`   | Start the dev server                 |
| `npm run build` | Production build (zero TS/ESLint errors) |
| `npm run start` | Serve the production build           |
| `npm run lint`  | Run ESLint                           |

## Deploy

Push to a Git repository and import it into [Vercel](https://vercel.com). No
configuration or environment variables are required.
