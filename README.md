# betoavila.com

Personal portfolio — Astro + React islands, GSAP/ScrollTrigger scroll animation, Lenis smooth scroll, Tailwind v4.

## Develop

```bash
npm install
npm run dev
```

## Content

- Edit copy directly in [src/components/About.astro](src/components/About.astro), [src/components/Hero.tsx](src/components/Hero.tsx), [src/components/Contact.astro](src/components/Contact.astro).
- Add/edit projects in [src/data/projects.ts](src/data/projects.ts). Drop matching images in `public/images/`.
- Replace the hero video at `public/videos/hero-reel.mp4` (scrubbed via scroll in [Hero.tsx](src/components/Hero.tsx)).

## Deploy (GitHub Pages)

Pushing to `main` triggers [.github/workflows/deploy.yml](.github/workflows/deploy.yml), which builds with Astro and deploys to GitHub Pages.

One-time repo setup on GitHub:

1. Push this repo to `github.com/betoavilax/betoavila`.
2. In the repo, go to **Settings → Pages** and set **Source** to "GitHub Actions".
3. Under **Settings → Pages → Custom domain**, enter `www.betoavila.com` and save (this matches the `public/CNAME` file already in the repo). Enable **Enforce HTTPS** once DNS propagates.

## Point betoavila.com here (move off Webflow)

At your DNS provider (wherever betoavila.com's nameservers/DNS records live — check your registrar if unsure, since Webflow may currently manage DNS):

| Type  | Host/Name | Value                  |
| ----- | --------- | ---------------------- |
| CNAME | www       | betoavilax.github.io   |
| A     | @ (apex)  | 185.199.108.153        |
| A     | @ (apex)  | 185.199.109.153        |
| A     | @ (apex)  | 185.199.110.153        |
| A     | @ (apex)  | 185.199.111.153        |

- The four `A` records let `betoavila.com` (no www) resolve to GitHub Pages too; GitHub will redirect apex → `www.betoavila.com` automatically once the custom domain is verified.
- Remove/replace any existing Webflow-specific DNS records (their CNAME/A records) so they don't conflict.
- DNS changes can take up to 24-48 hours to propagate.
- If your domain is registered through Webflow itself (not just hosted there), you may need to move DNS management to a provider like Cloudflare or your registrar's DNS panel first.

## Stack notes

- **Astro** renders static HTML by default; **React** is used only for the interactive bits (`Hero.tsx`, `SmoothScroll.tsx`) as islands (`client:load`), so most of the site ships zero JS.
- **GSAP ScrollTrigger** pins the hero and scrubs the headline/video against scroll position.
- **Lenis** smooths scroll momentum and feeds it into ScrollTrigger's update loop.
- **Tailwind v4** is wired via the Vite plugin; design tokens (colors, fonts) live in `@theme` inside [src/styles/global.css](src/styles/global.css).
