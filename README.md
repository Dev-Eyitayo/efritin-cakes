# Efritin Cakes & Event World

Website for **Efritin Cakes & Event World** (built with Vite, React, TypeScript, Tailwind CSS v4, and optional Sanity CMS).

## Local Development
```bash
npm install
npm run dev
```

## Enabling the CMS (Sanity Studio)
Without Sanity environment variables, the site renders cleanly using the built-in content and WebP assets in `src/data/brand.ts` and `public/images/`.

To let Adetola update **Site Text & Hero** (`siteSettings`) and upload/reorder **Gallery Photos** (`galleryItem`) from her phone:

1. **Create a free Sanity project** at [sanity.io/manage](https://www.sanity.io/manage) (dataset: `production`).
2. **Add CORS origins** in Sanity (`Settings → API → CORS Origins`):
   - `https://efritin-cakes.vercel.app`
   - `http://localhost:5173`
3. **Seed initial content & deploy Sanity Studio**:
   ```bash
   cd studio
   npm install
   SANITY_STUDIO_PROJECT_ID=your_id SANITY_WRITE_TOKEN=your_token npm run seed
   SANITY_STUDIO_PROJECT_ID=your_id npx sanity deploy
   ```
   When `sanity deploy` asks for a hostname, pick `efritin-cakes` (so Studio lives at `https://efritin-cakes.sanity.studio`, and `/manage` on Vercel redirects straight to it).
4. **Add Environment Variables on Vercel** (see `.env.example`):
   - `VITE_SANITY_PROJECT_ID=your_id`
   - `VITE_SANITY_DATASET=production`
5. **Invite Adetola** (`Efritincakes@gmail.com`) as an **Editor** in Sanity so she can sign in with Google at `https://efritin-cakes.vercel.app/manage`.
