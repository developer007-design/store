# Playful General Store — Cloudflare Pages

A mobile-first, playful static storefront starter built with Next.js, React, TypeScript, Tailwind CSS, Motion and Zustand. It calls your existing public Worker API; it does not contain backend code.

## Before deploying
1. Open `lib/config.ts`.
2. Replace `API_BASE` with your existing Worker base URL (no trailing slash).
3. Set `STORE_URL` to the final storefront URL.
4. Add your final storefront origin to the backend's allowed origins if required.
5. Set `TURNSTILE_SITE_KEY` only if your backend has Turnstile enabled. This is the public site key, never a secret key.

## Local development
```bash
npm install
npm run dev
```

## Static production build
```bash
npm run build
```
The static site is generated in `out/`.

## Cloudflare Pages settings
- Framework preset: Next.js (Static HTML Export) if offered, otherwise configure as static.
- Build command: `npm run build`
- Build output directory: `out`
- Root directory: `/`

Connect the GitHub repository and enable automatic production deployments.

## Important
This is a frontend starter, not a replacement for your Worker. The guide's full requirements include advanced device fingerprinting, Turnstile lifecycle, idempotency retry handling, complete catalogue pagination/filtering, live event polling, analytics consent and strict order-guard UX. Review and complete those production-critical flows before accepting real customer orders. The checkout in this starter is a visual/integration foundation and must not be treated as production-ready until those safeguards are implemented and tested against your Worker.
