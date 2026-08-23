# Don Chuy Mexican Grill West Monroe

A polished multi-page website for Don Chuy Mexican Grill in West Monroe,
Louisiana. The site features restaurant-first branding, original popular-dish
photography, white queso callouts, a full DoorDash-referenced menu, hours,
location details, call links, directions, and online ordering calls-to-action.

## Content Sources

- DoorDash store page for menu categories, ordering, and featured item
  references.
- Public restaurant listings for address, phone, hours, and local context.

Menu prices and availability can change by delivery address. The site points
guests to DoorDash for the live ordering experience.

## Quick Start

```bash
npm install
npm run dev
npm run build
npm test
```

## Deploy on Vercel

Import `SanDAce07/don-chuy-site` in Vercel and use the detected Next.js
settings:

- Framework preset: Next.js
- Install command: `npm install`
- Build command: `npm run build`
- Development command: `npm run dev`

Optional environment variable:

- `NEXT_PUBLIC_SITE_URL`: canonical production URL, for example
  `https://www.example.com`. Vercel preview URLs work without it.

## Project Shape

- `app/page.tsx`: homepage content and customer navigation choices
- `app/favorites/page.tsx`: popular dish photos and menu highlights
- `app/menu/page.tsx`: full DoorDash-referenced menu
- `app/visit/page.tsx`: address, phone, directions, and hours
- `app/restaurant-data.ts`: shared restaurant, menu, and contact content
- `app/components.tsx`: shared page sections
- `app/globals.css`: responsive visual system and layout
- `public/og.png`: generated social preview and homepage visual
- `public/dishes/`: generated popular-dish photography
- `.openai/hosting.json`: Sites hosting metadata
- `vercel.json`: Vercel project build settings
