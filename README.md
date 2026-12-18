# HerFit landing page

Next.js (App Router) · TypeScript · Tailwind CSS v4

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Structure
- `src/app` – layout (Inter font, metadata, viewport) and the page that composes sections
- `src/components` – Navbar, Hero, PhoneMockup, Pillars, AppPreview, HowItWorks, FinalCta, Footer, plus Button, SectionHeading, icons
- `src/data/content.ts` – all copy and list data, edit text here
- `src/app/globals.css` – brand colour tokens (light and dark) mapped to Tailwind via `@theme`
- `public/images` – assets exported from the Figma design
