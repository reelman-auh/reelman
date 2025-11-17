# ReelMan Uniform Stitching — Abu Dhabi

This is the ReelMan Uniform Stitching company's website, running on Next.js. It wraps the existing static site (`public/index.html`) and serves it at `/`, with an additional health check page.

## Getting Started
1. Install dependencies: `npm install`
2. Start the dev server: `npm run dev`
3. Open `http://localhost:3000`

## Routes
- `/` — Static site served from `public/index.html`
- `/health` — Simple Next.js-rendered health page

## Scripts
- `npm run dev` — Start development server
- `npm run build` — Create production build
- `npm start` — Run production server

## Deployment
Build and run:
```bash
npm run build && npm start
```

Suitable for deployment on Node hosts or platforms like Vercel.

## Tech
- Next.js 14
- React 18
- Static assets in `public/`
