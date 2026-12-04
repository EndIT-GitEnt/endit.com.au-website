# End iT website

This repository serves the public End iT website, including product, support, privacy, and terms pages for Pocket Key Manager and Mini Rent Ledger. It uses TanStack Start, React, TypeScript, and Tailwind CSS. Vite and Nitro build the site for Cloudflare Workers.

## Where to work

- Follow the [file-based routing conventions](src/routes/README.md). The shared site shell is `src/routes/__root.tsx`. Make route changes in `src/routes/` and let TanStack regenerate `src/routeTree.gen.ts`.
- Keep app-specific content under `src/routes/apps/<slug>/`. Use `AppOverviewPage`, `AppSupportPage`, and `AppLegalPage` in `src/components/` for the shared presentation.
- Use the shared `page-gutters`, `section-space`, `reading-space`, and `card-grid` utilities in [the stylesheet](src/styles.css) for fluid layouts. Keep prose widths capped for readability and check changed layouts at phone, tablet, and desktop widths.
- Keep app artwork under `public/assets/app/` and End iT branding under `public/assets/brand/`. Match filename casing exactly. See the [Mini Rent Ledger branding guide](docs/mini-rent-ledger-branding.md) for current artwork and link conventions.

## Product pages and public copy

- Use Pocket Key Manager’s existing presentation as the baseline for shared app layouts. When changing a shared component, check both app pages at mobile and desktop widths.
- Verify feature, backup, and privacy claims against the owning app’s documentation and implementation. Confirm platform availability and store links against the release channels. Keep related overview, support, privacy, and terms copy consistent, and update the displayed revision date when publishing approved legal copy.
- For affected routes, check navigation, page titles, canonical URLs, and sharing metadata. For media changes, check image alt text, keyboard access and focus in the screenshot gallery, and that video embeds load after the user starts playback.

## Develop and verify

Use the Bun version declared in `package.json`. GitHub Actions runs with Node.js 24.

```sh
bun install --frozen-lockfile
bun run dev
```

For site code changes, run `bun run lint`, `bun run typecheck`, and `bun run build`. For changes that affect rendered routes, public assets, or the Worker, validate the build locally with `bun run wrangler deploy --dry-run --outdir .output/worker-bundle` and `bash scripts/smoke-worker.sh` after building.

The [PR validation workflow](.github/workflows/validate.yml) runs these checks. The [deploy workflow](.github/workflows/deploy.yml) publishes to Cloudflare Workers on pushes to `main` or when manually dispatched.
