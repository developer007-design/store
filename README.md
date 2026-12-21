# Playful General Store — Cloudflare Pages (Static Export)

A mobile-first storefront built with Next.js, React, TypeScript, Tailwind CSS, Motion and Zustand. It calls your existing public Worker API; it does not contain backend code.

## Important: deploy this project to Cloudflare Pages

This project is configured as a **static Next.js export** in `next.config.ts`:

```ts
const nextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
};
```

That means the production website is generated into the `out/` folder. Deploy that folder using **Cloudflare Pages**.

**Do not deploy this repository as a Worker using `npx wrangler deploy`.** That command can auto-detect Next.js and configure the OpenNext Workers adapter. OpenNext expects a server/Worker build, while this project intentionally creates a static export. Mixing the two deployment methods can produce an error such as:

```text
ENOENT: no such file or directory,
.next/standalone/.next/server/pages-manifest.json
```

The source project does not need a `wrangler.jsonc`, an OpenNext adapter, or a Worker deploy command for the Pages deployment described below.

## 1. Configure the public storefront settings

Open `lib/config.ts` and replace the placeholder values:

- `API_BASE`: your existing public Worker base URL, without a trailing slash.
- `STORE_URL`: your final storefront URL.
- `TURNSTILE_SITE_KEY`: only the public site key, and only if your backend uses Turnstile.

Never put secret keys in this frontend project. Add the final storefront origin to the backend's allowed origins if your Worker enforces origin checks.

## 2. Deploy through Cloudflare Pages

In the Cloudflare dashboard:

1. Open **Workers & Pages** and choose **Create application**.
2. Choose the option to continue to **Cloudflare Pages**.
3. Select **Import an existing Git repository** and choose this repository.
4. Select the **Next.js (Static HTML Export)** framework preset.
5. Use these build settings:

| Setting | Value |
|---|---|
| Production branch | `main` (or your actual production branch) |
| Framework preset | `Next.js (Static HTML Export)` |
| Build command | `npx next build` |
| Build output directory | `out` |

`npm run build` is also valid because this repository's `build` script runs `next build`.

**Root directory:** leave it as `/` when `package.json` is at the top level of the GitHub repository. If you upload the ZIP with its enclosing `store_project_work` folder intact, set the root directory to `/store_project_work` instead.

Cloudflare Pages handles publishing the generated `out/` folder. Do not add a separate `npx wrangler deploy` deploy command for this setup.

## 3. Verify the build locally (optional)

```bash
npm install
npm run build
```

A successful static build creates:

```text
out/
  index.html
  404.html
  _next/
```

If the build completes but the Cloudflare log then mentions `.next/standalone/.../pages-manifest.json`, check that the project was created as a **Pages** project and not a **Worker** project.

## Local development

```bash
npm install
npm run dev
```

## Important production note

This is a frontend starter, not a replacement for your Worker. The checkout is an integration foundation and must not be treated as production-ready until the required safeguards are implemented and tested against your Worker. In particular, confirm the backend's order validation, idempotency/retry handling, Turnstile lifecycle (if enabled), catalogue pagination/filtering, live event polling, analytics consent, and order-guard behavior before accepting real customer orders.
