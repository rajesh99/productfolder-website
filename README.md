# ProductFolder

Astro 5 + Tailwind CSS 4 site deployed to Cloudflare Workers, using the same
stack and theme as the MultiNudge website (Inter, indigo palette).

## Pages

- `/` — home: hero, features, call to action (`src/pages/index.astro`)
- `/roadmap` — live features and build-order roadmap; edit the data in `src/config/roadmap.ts`

Site name, tagline, sign-up URL and contact email live in `src/config/site.ts`.
Set the production domain in `astro.config.mjs` (`site`) and `public/robots.txt`.

## Commands

| Command           | Action                                  |
| ----------------- | --------------------------------------- |
| `npm install`     | Install dependencies                    |
| `npm run dev`     | Start the dev server at localhost:4321  |
| `npm run build`   | Build for Cloudflare into `./dist/`     |
| `npm run preview` | Preview the build locally               |
